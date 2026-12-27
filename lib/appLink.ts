import { playStoreUrl, SITE_URL } from './content'
import { pageShareTags, shareUtm } from './share'

type Utm = { source?: string | null; campaign?: string | null }

/**
 * Where a "Get the app" button points. On Android it is our own /get page,
 * which opens Qrio when it is already installed and otherwise goes to Google
 * Play with the same tags (a link straight to Play can never open the app).
 * Everywhere else it is the Play link itself. `medium` is where the button
 * sits (hero, blog, sticky and so on) and still reaches the install referrer.
 * On a shared page the share code and route are added (lib/share.ts), and the
 * share is credited instead of the visitor's own tags. Call only in the browser.
 */
export function getAppUrl(medium: string, utm?: Utm, webId?: string, android = false) {
  const share = pageShareTags()
  const shared = share?.s ? shareUtm(share.to) : null
  if (!android) return playStoreUrl(medium, shared ?? utm, webId, undefined, undefined, share)
  const q = new URLSearchParams({
    utm_source: shared?.source || utm?.source || 'website',
    utm_campaign: shared?.campaign || utm?.campaign || 'organic',
    from: medium,
  })
  if (shared?.medium) q.set('utm_medium', shared.medium)
  if (webId) q.set('web_id', webId)
  if (share?.s) q.set('s', share.s)
  if (share?.to) q.set('to', share.to)
  return `/get?${q}`
}

export const isAndroid = () => /Android/i.test(navigator.userAgent)

/**
 * What the "send to my phone" QR code opens: /phone, which sends Android
 * straight to Google Play and offers iPhones the WhatsApp community. Short
 * keys keep the code low density and easy to scan. The visitor's utm_source,
 * campaign and analytics id ride along, so a QR install still credits the
 * source that sent them (utm_medium becomes site_qr, utm_term site_<spot>).
 * On a shared page k and t carry the share code and the route.
 */
export function phoneUrl(location: string, utm?: Utm, webId?: string) {
  const share = pageShareTags()
  const tags = share?.s ? shareUtm(share.to) : utm
  const q = new URLSearchParams({ s: tags?.source || 'website' })
  if (tags?.campaign) q.set('c', tags.campaign)
  q.set('f', location)
  if (webId) q.set('w', webId)
  if (share?.s) q.set('k', share.s)
  if (share?.to) q.set('t', share.to)
  return `${SITE_URL}/phone?${q}`
}
