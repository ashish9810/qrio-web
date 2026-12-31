import { cache } from 'react'
import { getSupabase } from './supabase'
import bookPom from './learn-looks/book_psychology-of-money.json'
import caseNetflix from './learn-looks/case_netflix.json'

/**
 * The app ships the look (colours, cover, photos, one-line ideas) of its first
 * titles inside itself (qrio/assets/reader); the server has none for them yet.
 * The same looks are kept here so the web pages match the app. Copy a new one
 * from the app when a title's look lives only in the app.
 */
const BUNDLED_LOOKS: Record<string, unknown> = {
  'book:psychology-of-money': bookPom,
  'case:netflix': caseNetflix,
}

/**
 * Shared key ideas (/learn/<kind>/<slug>[/<n>]): the public outline of a book
 * summary or case study, read from Supabase with the server-side anon client.
 * `look` (colours, photos, the one-line ideas) may be missing, whole or in
 * part, so every field has a fallback.
 *
 * A failed call throws instead of saying "not found", so a short outage keeps
 * the last good page rather than caching a 404 for a shared link.
 */

export type LearnKind = 'book' | 'case'

export type LearnUnit = {
  n: number
  title: string
  /** The idea in one line; the title when there is no short line. */
  line: string
  context: string | null
  photo: string | null
  credit: string | null
  color: string
}

export type LearnItem = {
  kind: LearnKind
  slug: string
  title: string
  author: string | null
  about: string
  minutes: number | null
  cover: string | null
  credit: string | null
  accent: string
  deep: string
  tint: string
  units: LearnUnit[]
}

type Raw = Record<string, unknown>

const obj = (v: unknown): Raw => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : {})
const arr = (v: unknown): Raw[] => (Array.isArray(v) ? v.map(obj) : [])
/** Plain text: no **bold** or ==mark== signs, null when empty. */
const text = (v: unknown) =>
  (typeof v === 'string' && v.replace(/\*\*|==/g, '').replace(/\s+/g, ' ').trim()) || null
const color = (v: unknown, fallback: string) =>
  typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : fallback

/** A photo is a full https address, or the name of a file in public/learn. */
function photo(v: unknown): string | null {
  if (typeof v !== 'string') return null
  if (/^https:\/\/\S+$/.test(v)) return v
  return /^[a-z0-9_-]+$/i.test(v) ? `/learn/${v}.webp` : null
}

function normalise(kind: LearnKind, r: Raw): LearnItem {
  const look = obj(r.look ?? BUNDLED_LOOKS[`${kind}:${String(r.slug)}`])
  const accent = color(look.accent, '#3B3BD6')
  const deep = color(look.deep, '#14142B')
  const looks = new Map(arr(look.units).map((u) => [Number(u.n), u]))
  const units = arr(kind === 'book' ? r.ideas : r.chapters).flatMap((u): LearnUnit[] => {
    const n = Number(u.n)
    if (!Number.isInteger(n) || n < 1 || n > 99) return []
    const l = looks.get(n) ?? {}
    const title = text(l.title) ?? text(u.title) ?? `Key idea ${n}`
    return [
      {
        n,
        title,
        line: text(l.short) ?? title,
        context: text(l.context) ?? text(l.sub) ?? text(u.subtitle),
        photo: photo(l.photo),
        credit: text(l.credit),
        color: color(l.color, deep),
      },
    ]
  })
  return {
    kind,
    slug: String(r.slug),
    title: text(r.title) ?? 'Qrio',
    author: kind === 'book' ? text(r.author) : null,
    about: text(look.about) ?? text(kind === 'book' ? r.hook : r.dek) ?? '',
    minutes: Number(kind === 'book' ? r.minutes : r.read_minutes) || null,
    cover: photo(look.cover) ?? photo(kind === 'book' ? r.real_cover_url : r.cover_url),
    credit: text(look.credit),
    accent,
    deep,
    tint: color(look.tint, '#ECECFB'),
    units,
  }
}

const getAll = cache(async (kind: LearnKind): Promise<LearnItem[]> => {
  const { data, error } = await getSupabase().rpc(kind === 'book' ? 'get_books' : 'get_case_studies')
  if (error) throw new Error(`Could not load ${kind} list: ${error.message}`)
  return arr(data)
    .filter((r) => typeof r.slug === 'string' && r.draft !== true)
    .map((r) => normalise(kind, r))
})

/** One book or case study, or null when there is no such page. */
export async function getLearnItem(kind: string, slug: string): Promise<LearnItem | null> {
  if ((kind !== 'book' && kind !== 'case') || !/^[a-z0-9-]{1,120}$/.test(slug)) return null
  return (await getAll(kind)).find((i) => i.slug === slug) ?? null
}

/** The idea an address names ("3"), or null when it does not exist. */
export function getUnit(item: LearnItem, n: string): LearnUnit | null {
  return /^[1-9]\d?$/.test(n) ? (item.units.find((u) => u.n === Number(n)) ?? null) : null
}

/** Every page without a number, for the sitemap. Never throws. */
export async function getLearnPaths(): Promise<string[]> {
  const lists = await Promise.allSettled([getAll('book'), getAll('case')])
  return lists.flatMap((l) => (l.status === 'fulfilled' ? l.value.map((i) => `/learn/${i.kind}/${i.slug}`) : []))
}

/** One block of reader text: a paragraph, a small heading or a pull quote. */
export type ReadBlock = { type: 'p' | 'h' | 'pull'; text: string }
/** A picture card from the reader that works as text: a big number, or numbered steps. */
export type ReadPic =
  | { type: 'big'; v: string; cap: string | null }
  | { type: 'steps'; title: string | null; items: [string, string][] }
export type ReadPage = { blocks: ReadBlock[]; pic: ReadPic | null }
export type FreeRead = {
  /** The free first idea or chapter in full. */
  first: { n: number; title: string; headline: string | null; takeaway: string | null; pages: ReadPage[] }
  /** The start of the second one, cut short (the app shows the rest). */
  next: { n: number; title: string; pages: ReadPage[] } | null
}

const keepMarks = (v: unknown) => (typeof v === 'string' && v.replace(/==/g, '').replace(/\s+/g, ' ').trim()) || null

function readPages(v: unknown): ReadPage[] {
  return arr(v).map((p) => {
    const blocks = arr(p.blocks).flatMap((b): ReadBlock[] => {
      const t = keepMarks(b.text)
      const type = b.type === 'h' || b.type === 'pull' ? b.type : 'p'
      return t ? [{ type, text: t }] : []
    })
    const raw = obj(p.pic)
    let pic: ReadPic | null = null
    if (raw.type === 'big' && text(raw.v)) pic = { type: 'big', v: text(raw.v)!, cap: text(raw.cap) }
    if (raw.type === 'steps' && Array.isArray(raw.items)) {
      const items = (raw.items as unknown[]).flatMap((i): [string, string][] =>
        Array.isArray(i) && text(i[1]) ? [[String(i[0] ?? ''), text(i[1])!]] : [],
      )
      if (items.length) pic = { type: 'steps', title: text(raw.title), items }
    }
    return { blocks, pic }
  })
}

/**
 * The free first part (the same one the app gives away) plus a short start of
 * the second, from the public reader functions. Null when it cannot be read,
 * so the page falls back to the outline.
 */
export const getFreeRead = cache(async (item: LearnItem): Promise<FreeRead | null> => {
  const fn = item.kind === 'book' ? 'get_book_unit' : 'get_case_unit'
  const arg = item.kind === 'book' ? 'p_unit' : 'p_chapter'
  const sb = getSupabase()
  const [a, b] = await Promise.all([
    sb.rpc(fn, { p_slug: item.slug, [arg]: 1 }),
    sb.rpc(fn, { p_slug: item.slug, [arg]: 2 }),
  ])
  const one = obj(a.data)
  if (a.error || one.access !== 'free') return null
  const pages = readPages(one.pages)
  if (!pages.length) return null
  const two = obj(b.data)
  const nextPages = readPages(two.pages).slice(0, 1)
  return {
    first: { n: 1, title: text(one.title) ?? item.units[0]?.title ?? '', headline: text(obj(one.point).headline), takeaway: keepMarks(obj(one.point).text), pages },
    next: !b.error && text(two.title) ? { n: 2, title: text(two.title)!, pages: nextPages } : null,
  }
})
