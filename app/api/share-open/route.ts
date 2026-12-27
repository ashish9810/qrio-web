import { after } from 'next/server'
import { Events } from '@/lib/analytics'
import { trackServer } from '@/lib/analytics-server'
import { PREVIEW_BOTS } from '@/lib/device'
import { shareCode } from '@/lib/share'
import { getSupabase } from '@/lib/supabase'

/**
 * One opened share link, sent by components/ShareOpened.tsx. Saved to our own
 * events (Supabase log_events) and to Mixpanel after the answer is sent.
 * Always answers 204: the page never waits for it or shows an error.
 */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 })
  if (PREVIEW_BOTS.test(request.headers.get('user-agent') ?? '')) return done

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const code = shareCode(body?.s)
  const kind = body?.kind
  const slug = body?.slug
  if (!code || (kind !== 'book' && kind !== 'case' && kind !== 'news')) return done
  if (typeof slug !== 'string' || !/^[a-z0-9-]{1,160}$/.test(slug)) return done

  const part = Number.isInteger(body?.part) && Number(body?.part) > 0 && Number(body?.part) < 100 ? Number(body?.part) : null
  const platform = body?.device === 'android' || body?.device === 'ios' ? body.device : 'other'
  const webId = typeof body?.web_id === 'string' && /^[a-f0-9]{8,32}$/.test(body.web_id) ? body.web_id : ''
  const country = request.headers.get('x-vercel-ip-country') ?? ''
  const props = { share_code: code, content_type: kind, slug, part, place: 'web', platform }

  after(() =>
    Promise.allSettled([
      (async () => {
        await getSupabase()
          .rpc('log_events', {
            p: {
              device: `web_${webId || crypto.randomUUID()}`,
              build: 0,
              country,
              user_type: 'web',
              events: [{ id: crypto.randomUUID(), e: Events.shareLinkOpened, p: props }],
            },
          })
          .abortSignal(AbortSignal.timeout(5000))
      })(),
      // "platform" is always "web" for website events in Mixpanel, so the device goes in its own field.
      trackServer(Events.shareLinkOpened, {
        ...props,
        platform: 'web',
        part: part ?? undefined,
        device: platform,
        country: country || undefined,
        web_id: webId || undefined,
      }),
    ]),
  )
  return done
}
