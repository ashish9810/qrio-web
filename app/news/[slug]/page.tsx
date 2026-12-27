/* eslint-disable @next/next/no-img-element -- story photos live on media.qrioapp.in, served as is */
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CtaButton from '@/components/CtaButton'
import ShareOpened from '@/components/ShareOpened'
import NewsBody, { Rich } from '@/components/NewsBody'
import { getNewsArticle, getNewsFeed, newsUtm, summaryLines, timeAgo, type NewsBlock } from '@/lib/news'
import { SITE_NAME, SITE_URL } from '@/lib/content'

// The free story changes every IST day, so pages refresh every five minutes.
export const revalidate = 300

// Rendered on first visit and then cached (no story is known at build time).
export async function generateStaticParams() {
  return []
}

type PageProps = { params: Promise<{ slug: string }> }

const DEFAULT_OG = `${SITE_URL}/opengraph-image`
const noStop = (s: string) => s.trim().replace(/\.$/, '')

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const a = await getNewsArticle(slug)
  if (!a) return {}
  const url = `${SITE_URL}/news/${a.slug}`
  const title = noStop(a.headline)
  const description = a.dek || summaryLines(a.summary)[0] || 'Trending news, explained on Qrio.'
  const image = a.photo_url || DEFAULT_OG
  return {
    title,
    description,
    alternates: { canonical: `/news/${a.slug}` },
    openGraph: {
      type: 'article',
      url,
      siteName: SITE_NAME,
      title,
      description,
      publishedTime: a.published_at,
      section: a.category ?? undefined,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

function InShort({ lines }: { lines: string[] }) {
  if (lines.length === 0) return null
  return (
    <section aria-label="In short" className="mt-7 rounded-2xl border border-line bg-card px-5 py-5">
      <h2 className="text-[11.5px] font-bold tracking-[0.12em] text-muted uppercase">In short</h2>
      <ul className="mt-3 space-y-2.5">
        {lines.map((l, i) => (
          <li key={i} className="relative pl-5 text-[16px] leading-[1.55]">
            <span aria-hidden className="absolute top-[9px] left-0 h-1.5 w-1.5 rounded-full bg-accent" />
            {l}
          </li>
        ))}
      </ul>
    </section>
  )
}

function LockedPreview({ blocks, slug }: { blocks: NewsBlock[]; slug: string }) {
  const paras = blocks.filter((b): b is Extract<NewsBlock, { type: 'p' }> => b.type === 'p')
  const clear = paras.slice(0, 2)
  const faded = paras.slice(2, 4)
  return (
    <>
      <NewsBody blocks={clear} />
      <div className="relative mt-[1.15em]">
        {faded.length > 0 && (
          <div
            aria-hidden
            className="prose-qrio pointer-events-none blur-[5px] select-none"
            style={{
              maskImage: 'linear-gradient(to bottom, black 0%, transparent 95%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 95%)',
            }}
          >
            {faded.map((p, i) => (
              <p key={i} className={i > 0 ? 'mt-[1.15em]' : undefined}>
                <Rich text={p.text} />
              </p>
            ))}
          </div>
        )}
        {/* The card overlaps the bottom of the blurred text and stays in the flow (not sticky). */}
        <div className={`relative z-10 flex justify-center ${faded.length > 0 ? '-mt-32' : ''}`}>
          <div className="w-full max-w-[440px] rounded-3xl border border-line bg-card px-6 py-7 text-center shadow-[0_12px_40px_rgba(20,20,43,0.12)]">
            <h2 className="font-serif text-[24px] leading-[1.2] font-medium">Read the full story on Qrio</h2>
            <p className="mx-auto mt-3 mb-6 max-w-[360px] text-[15px] leading-relaxed text-muted">
              Trending geopolitics, startups and business news, explained. No noise. One place for content worth your time.
            </p>
            <CtaButton location="news" label="Read the full story on Qrio" utm={newsUtm(slug)} />
            <p className="mt-3 text-[12.5px] text-muted">Free on Android</p>
          </div>
        </div>
      </div>
    </>
  )
}

function EndCta({ slug }: { slug: string }) {
  return (
    <aside className="mt-12 rounded-3xl bg-deep px-6 py-8 text-center text-white md:p-10">
      <h2 className="font-serif text-[24px] leading-[1.2] font-medium md:text-[28px]">Get the day&apos;s trending story first, explained</h2>
      <p className="mx-auto mt-3 mb-6 max-w-[420px] text-[15px] text-[#b9b9cf]">Free on Android.</p>
      <CtaButton location="news" label="Get Qrio" utm={newsUtm(slug)} />
    </aside>
  )
}

export default async function NewsStoryPage({ params }: PageProps) {
  const { slug } = await params
  const a = await getNewsArticle(slug)
  if (!a) notFound()

  const url = `${SITE_URL}/news/${a.slug}`
  const headline = noStop(a.headline)
  const free = a.access === 'free'
  const more = (await getNewsFeed(14)).filter((s) => s.slug !== a.slug).slice(0, 3)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline,
      description: a.dek ?? undefined,
      image: [a.photo_url || DEFAULT_OG],
      datePublished: a.published_at,
      dateModified: a.published_at,
      inLanguage: 'en',
      articleSection: a.category ?? undefined,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      url,
      isAccessibleForFree: free,
      ...(free ? {} : { hasPart: { '@type': 'WebPageElement', isAccessibleForFree: false, cssSelector: '.news-locked' } }),
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/apple-touch-icon.png` } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'News', item: `${SITE_URL}/news` },
        { '@type': 'ListItem', position: 3, name: headline, item: url },
      ],
    },
  ]

  const meta = [a.category, timeAgo(a.published_at), a.read_minutes ? `${a.read_minutes} min read` : null].filter(Boolean)

  return (
    <article className="mx-auto max-w-[720px] px-5 py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <ShareOpened />
      <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
        <Link href="/" className="hover:text-ink">Home</Link> /{' '}
        <Link href="/news" className="hover:text-ink">News</Link>
      </nav>

      <p className="mt-5 text-[13px] text-muted">
        {a.category && <span className="eyebrow">{a.category}</span>}
        {meta.slice(a.category ? 1 : 0).map((m) => (
          <span key={m as string}>
            {' '}
            &middot; <time dateTime={a.published_at}>{m}</time>
          </span>
        ))}
      </p>
      <h1 className="mt-2.5 font-serif text-[clamp(28px,5vw,42px)] leading-[1.15] font-medium tracking-[-0.02em]">{headline}</h1>
      {a.dek && <p className="mt-4 text-[18px] leading-[1.55] text-ink/75">{a.dek}</p>}

      {a.photo_url && (
        <figure className="mt-7">
          <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-accent-soft">
            <img src={a.photo_url} alt={headline} className="h-full w-full object-cover" fetchPriority="high" />
          </div>
          {a.photo_credit && <figcaption className="mt-2 text-[12px] leading-snug text-muted">{a.photo_credit}</figcaption>}
        </figure>
      )}

      <InShort lines={summaryLines(a.summary)} />

      <div className={`mt-8 ${free ? '' : 'news-locked'}`}>
        {free ? <NewsBody blocks={a.body} /> : <LockedPreview blocks={a.body} slug={a.slug} />}
      </div>

      {free && <EndCta slug={a.slug} />}

      {more.length > 0 && (
        <section className="mt-14">
          <h2 className="font-serif text-[26px] leading-[1.15] font-medium">More stories</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {more.map((s) => (
              <li key={s.slug}>
                <Link href={`/news/${s.slug}`} className="group flex gap-4 py-4">
                  <div className="h-[68px] w-[96px] shrink-0 overflow-hidden rounded-xl bg-accent-soft">
                    {s.photo_url && <img src={s.photo_url} alt={noStop(s.headline)} loading="lazy" className="h-full w-full object-cover" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-semibold tracking-wide text-accent uppercase">
                      {s.category}
                      <span className="font-normal text-muted normal-case"> &middot; {timeAgo(s.published_at)}</span>
                    </p>
                    <h3 className="mt-1 line-clamp-3 font-serif text-[17px] leading-[1.3] font-medium group-hover:text-accent">{noStop(s.headline)}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px]">
            <Link href="/news" className="font-medium text-accent hover:underline">All stories</Link>
          </p>
        </section>
      )}
    </article>
  )
}
