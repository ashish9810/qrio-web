/**
 * Links shared from the app: /learn/<kind>/<slug>/<n>, /news/<slug> and /get,
 * each with ?s=<share code>. The code and the route ("to") travel through the
 * Play install referrer, so the app knows after install which share brought
 * the person and which screen to open.
 */

export type ShareKind = 'book' | 'case' | 'news'
export type ShareTags = { s?: string; to?: string }

const CODE = /^[A-Za-z0-9]{8}$/
const ROUTE = /^(book|case|news):[a-z0-9-]{1,120}(:\d{1,2})?$/

export const shareCode = (v: unknown) => (typeof v === 'string' && CODE.test(v) ? v : undefined)
export const shareRoute = (v: unknown) => (typeof v === 'string' && ROUTE.test(v) ? v : undefined)

export const routeKind = (to?: string) => to?.split(':')[0] as ShareKind | undefined

/** utm tags of a share, for its install links. */
export function shareUtm(to?: string) {
  const kind = routeKind(to)
  return { source: 'share', medium: kind ?? null, campaign: kind ? (kind === 'news' ? 'news' : 'learn') : null }
}

/** The page's own path for a book or case route: "book:abc:3" -> /learn/book/abc/3. */
export function learnPath(to?: string) {
  const kind = routeKind(to)
  return to && (kind === 'book' || kind === 'case') ? `/learn/${to.replaceAll(':', '/')}` : null
}

/** What the current page's address says is shared. Call only in the browser. */
export function pageShare(): { s?: string; to?: string; kind: ShareKind; slug: string; part: number | null } | null {
  const m = window.location.pathname.match(/^\/(?:learn\/(book|case)|(news))\/([a-z0-9-]+)(?:\/(\d{1,2}))?\/?$/)
  if (!m) return null
  const kind = (m[1] ?? m[2]) as ShareKind
  const part = m[1] && m[4] ? Number(m[4]) : null
  return {
    s: shareCode(new URLSearchParams(window.location.search).get('s')),
    to: shareRoute(`${kind}:${m[3]}${part ? `:${part}` : ''}`),
    kind,
    slug: m[3],
    part,
  }
}

/**
 * Tags for the install links on the current page: always the route on a
 * /learn page, and the share code too when the page was opened with one.
 * News pages opened without a code keep their links as they were.
 */
export function pageShareTags(): ShareTags | null {
  const p = pageShare()
  if (!p || (p.kind === 'news' && !p.s)) return null
  return { s: p.s, to: p.to }
}
