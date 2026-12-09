import { cache } from 'react'
import { getSupabase } from './supabase'

/**
 * Qrio News pages (/news and /news/<slug>): the same stories the app's News
 * tab shows, read live from Supabase with the server-side anon client. The
 * database decides access: an anonymous reader gets the full body only for
 * the day's free story (access 'free'); every other story comes back
 * 'locked' with just its first few paragraphs. Pages revalidate every few
 * minutes because the free story changes at midnight IST.
 *
 * Errors never break a page: a failed call returns null (story) or [] (feed).
 */

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'q'; text: string }
  | { type: 'insight'; text: string }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'timeline'; items: { date: string; text: string }[] }
  | { type: 'list'; items: string[] }

export type NewsArticle = {
  id: string
  slug: string
  published_at: string
  category: string | null
  headline: string
  dek: string | null
  photo_url: string | null
  photo_credit: string | null
  summary: string | null
  read_minutes: number | null
  access: 'free' | 'pro' | 'locked'
  body: NewsBlock[]
  free_today_id: string | null
}

export type NewsFeedItem = {
  id: string
  slug: string
  published_at: string
  category: string | null
  headline: string
  dek: string | null
  photo_url: string | null
  photo_credit: string | null
  read_minutes: number | null
  is_free: boolean | null
}

const SLUG = /^[a-z0-9-]{1,160}$/

/** One story by slug. Cached per request, so metadata and page share one call. */
export const getNewsArticle = cache(async (slug: string): Promise<NewsArticle | null> => {
  if (!SLUG.test(slug)) return null
  try {
    const { data, error } = await getSupabase().rpc('get_news_article_by_slug', { p_slug: slug })
    if (error || !data) return null
    const article = data as NewsArticle
    return { ...article, body: Array.isArray(article.body) ? article.body : [] }
  } catch {
    return null
  }
})

/** Stories from the last `days` days, newest first. */
export const getNewsFeed = cache(async (days = 14): Promise<NewsFeedItem[]> => {
  try {
    const { data, error } = await getSupabase().rpc('get_news_feed', { p_days: days })
    if (error || !Array.isArray(data)) return []
    return data as NewsFeedItem[]
  } catch {
    return []
  }
})

/** Summary lines, without empty lines or leading bullet marks. */
export function summaryLines(summary: string | null): string[] {
  return (summary ?? '')
    .split('\n')
    .map((l) => l.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean)
}

/** "just now", "12 min ago", "3h ago", "2 days ago", then a date. */
export function timeAgo(iso: string, now = Date.now()): string {
  const t = new Date(iso).getTime()
  if (Number.isNaN(t)) return ''
  const min = Math.max(0, Math.round((now - t) / 60000))
  if (min < 1) return 'just now'
  if (min < 60) return `${min} min ago`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h}h ago`
  const d = Math.floor(h / 24)
  if (d < 7) return d === 1 ? 'yesterday' : `${d} days ago`
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })
}

/** UTM tags for every install button on a news page. */
export function newsUtm(slug?: string) {
  return { source: 'news_web', campaign: slug || 'news_index' }
}
