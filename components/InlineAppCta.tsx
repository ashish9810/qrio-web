import CtaButton from './CtaButton'
import type { CtaLocation } from '@/lib/analytics'

/** A small "get the app" card placed inside a post, after the reader is hooked
 *  (most visitors from Google never reach the end-of-post call to action). */
export default function InlineAppCta({ location }: { location: CtaLocation }) {
  return (
    <aside className="my-9 flex flex-col items-start gap-4 rounded-2xl border border-line bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="m-0 text-[15px] leading-snug text-ink">
        <strong>Prefer it in a minute?</strong> Qrio explains business, startups and the world in short videos. Free on Android.
      </p>
      <div className="shrink-0 whitespace-nowrap">
        <CtaButton location={location} small label="Get Qrio free" />
      </div>
    </aside>
  )
}

/** Splits markdown before its second "## " heading (or after the 3rd paragraph),
 *  so the inline card sits about a third of the way in. Short texts are not split. */
export function splitForCta(md: string): [string, string] | null {
  const heads = [...md.matchAll(/^## /gm)].map((m) => m.index ?? 0)
  if (heads.length >= 2) return [md.slice(0, heads[1]), md.slice(heads[1])]
  const paras = md.split(/\n{2,}/)
  if (paras.length >= 6) return [paras.slice(0, 3).join('\n\n'), paras.slice(3).join('\n\n')]
  return null
}
