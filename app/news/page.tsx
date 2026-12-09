/* eslint-disable @next/next/no-img-element -- story photos live on media.qrioapp.in, served as is */
import type { Metadata } from 'next'
import Link from 'next/link'
import CtaButton from '@/components/CtaButton'
import { getNewsFeed, newsUtm, timeAgo } from '@/lib/news'
import { SITE_NAME, SITE_URL } from '@/lib/content'

export const revalidate = 300

const TITLE = 'Qrio News'
const DESCRIPTION = 'Trending geopolitics, startups and business news, explained in a few minutes. No noise.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE}: trending stories, explained` },
  description: DESCRIPTION,
  alternates: { canonical: '/news' },
  openGraph: { type: 'website', url: `${SITE_URL}/news`, siteName: SITE_NAME, title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/opengraph-image`] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/opengraph-image`] },
}

export default async function NewsIndexPage() {
  const stories = await getNewsFeed(14)

  return (
    <div className="mx-auto max-w-[720px] px-5 py-10 md:py-16">
      <p className="eyebrow">News</p>
      <h1 className="mt-2.5 font-serif text-[clamp(32px,5vw,44px)] leading-[1.15] font-medium tracking-[-0.02em]">Qrio News</h1>
      <p className="mt-3 text-[17px] text-muted">{DESCRIPTION}</p>

      {stories.length === 0 ? (
        <p className="mt-10 text-muted">New stories are on their way. Check back soon</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {stories.map((s, i) => {
            const headline = s.headline.trim().replace(/\.$/, '')
            return (
              <li key={s.slug}>
                <Link href={`/news/${s.slug}`} className="group flex gap-4 py-4">
                  <div className="h-[76px] w-[108px] shrink-0 overflow-hidden rounded-xl bg-accent-soft md:h-[96px] md:w-[150px]">
                    {s.photo_url && (
                      <img src={s.photo_url} alt={headline} loading={i < 4 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-semibold tracking-wide text-accent uppercase">
                      {s.category}
                      <span className="font-normal text-muted normal-case"> &middot; {timeAgo(s.published_at)}</span>
                    </p>
                    <h2 className="mt-1 line-clamp-3 font-serif text-[17.5px] leading-[1.3] font-medium group-hover:text-accent md:text-[20px]">{headline}</h2>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}

      <aside className="mt-12 rounded-3xl bg-deep px-6 py-8 text-center text-white md:p-10">
        <h2 className="font-serif text-[24px] leading-[1.2] font-medium md:text-[28px]">Get the day&apos;s trending story first, explained</h2>
        <p className="mx-auto mt-3 mb-6 max-w-[420px] text-[15px] text-[#b9b9cf]">Free on Android.</p>
        <CtaButton location="news" label="Get Qrio" utm={newsUtm()} />
      </aside>
    </div>
  )
}
