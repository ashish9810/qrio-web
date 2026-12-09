import { getStories } from '@/lib/archive'
import { getAllPosts } from '@/lib/blog'
import { activeTopics, getReels } from '@/lib/watch'
import { APP_LIVE, BLOG, CONTACT_EMAIL, FAQ, PLAY_STORE_URL, SEO, SITE_URL } from '@/lib/content'

/**
 * llms.txt: a plain-language summary of the site for AI assistants and
 * crawlers. See https://llmstxt.org. Regenerated from the same content as the
 * pages, so it never drifts out of date.
 */
export function GET() {
  const posts = getAllPosts().filter((p) => p.status === 'published')

  const lines = [
    '# Qrio',
    '',
    `> ${SEO.description}`,
    '',
    'Qrio is a free Android app of reels that make you smarter: one-minute videos on business, startups, tech, marketing, geopolitics, history and science from hand-picked creators. It is a doomscrolling alternative: the same swipe, with every video worth your time. Features include a feed that learns your interests, a daily streak (one video a day keeps it) and a Mind Hub that maps what you have learned. Audience: students and young professionals, mainly in India.',
    '',
    '## Key facts',
    '',
    '- Platform: Android (iPhone is planned)',
    '- Price: free',
    '- Topics: business, startups, tech and AI, marketing, geopolitics, history, science, psychology',
    `- Status: ${APP_LIVE ? 'available on Google Play' : 'early access, launching on Google Play in November 2026'}`,
    '',
    '## Pages',
    '',
    `- [Home](${SITE_URL}): what Qrio is, how it works, topics, creator applications and FAQ`,
    `- [Stories](${SITE_URL}/explainers): ${getStories().length} sourced write-ups on business, startups, the Indian economy, tech and geopolitics`,
    ...(getReels().length > 0
      ? [`- [Watch](${SITE_URL}/watch): ${getReels().length} one-minute reels with transcripts, on ${activeTopics().map((t) => t.label.toLowerCase()).join(', ')}`]
      : []),
    `- [News](${SITE_URL}/news): trending geopolitics, startups and business news, explained in a few minutes`,
    `- [What is Qrio (facts and press kit)](${SITE_URL}/press)`,
    `- [Get the app on Google Play](${PLAY_STORE_URL})`,
    `- [Delete your account and data](${SITE_URL}/delete-account)`,
    ...(posts.length > 0 ? [`- [${BLOG.title}](${SITE_URL}/blog): ${BLOG.description}`] : []),
    '',
    ...(posts.length > 0
      ? ['## Blog posts', '', ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`), '']
      : []),
    '## FAQ',
    '',
    ...FAQ.items.flatMap((item) => [`**${item.q}** ${item.a}`, '']),
    '## Contact',
    '',
    `- ${CONTACT_EMAIL}`,
    '',
  ]

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
