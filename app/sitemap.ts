import type { MetadataRoute } from 'next'
import { getActiveCategories, getStories } from '@/lib/archive'
import { getAllPosts } from '@/lib/blog'
import { AUTHOR, SITE_URL } from '@/lib/content'
import { activeTopics, getReels, reelsIn } from '@/lib/watch'
import { getNewsFeed } from '@/lib/news'
import { getLearnPaths } from '@/lib/learn'

// News stories come from the database, so the sitemap refreshes every hour.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const posts = getAllPosts().filter((p) => p.status === 'published')
  const stories = getStories()
  const reels = getReels()
  const [news, learn] = await Promise.all([getNewsFeed(14), getLearnPaths()])

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/pro`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 },
    // The blog only exists in the sitemap once the first post is published.
    ...(posts.length > 0
      ? [
          { url: `${SITE_URL}/blog`, lastModified: posts[0].updated, changeFrequency: 'daily' as const, priority: 0.8 },
          ...posts.map((p) => ({
            url: `${SITE_URL}/blog/${p.slug}`,
            lastModified: p.updated,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
          })),
        ]
      : []),
    // Archived stories keep their original URLs so existing rankings carry over.
    { url: `${SITE_URL}/explainers`, lastModified: stories[0]?.date, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...getActiveCategories().map((c) => ({
      url: `${SITE_URL}/explainers/topic/${c.slug}`,
      lastModified: stories.find((s) => s.category.slug === c.slug)?.date,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    ...stories.map((s) => ({
      url: `${SITE_URL}/explainers/${s.slug}`,
      lastModified: s.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    // Watch pages: one per reel, plus a page per topic.
    ...(reels.length > 0
      ? [
          { url: `${SITE_URL}/watch`, lastModified: reels[0].published, changeFrequency: 'weekly' as const, priority: 0.8 },
          ...activeTopics().map((t) => ({
            url: `${SITE_URL}/watch/topic/${t.slug}`,
            lastModified: reelsIn(t)[0]?.published,
            changeFrequency: 'weekly' as const,
            priority: 0.6,
          })),
          ...reels.map((r) => ({
            url: `${SITE_URL}/watch/${r.slug}`,
            lastModified: r.published,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
          })),
        ]
      : []),
    // Qrio News: the index plus each story from the last 14 days.
    { url: `${SITE_URL}/news`, lastModified: news[0]?.published_at ?? now, changeFrequency: 'hourly' as const, priority: 0.8 },
    ...news.map((n) => ({
      url: `${SITE_URL}/news/${n.slug}`,
      lastModified: n.published_at,
      changeFrequency: 'daily' as const,
      priority: 0.7,
    })),
    // Book summaries and case studies (not each single idea).
    ...learn.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${SITE_URL}/press`, changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${SITE_URL}${AUTHOR.path}`, changeFrequency: 'monthly' as const, priority: 0.4 },
    {
      url: `${SITE_URL}/delete-account`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
