import { cache } from 'react'
import { getSupabase } from './supabase'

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
  const look = obj(r.look)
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
