/* eslint-disable @next/next/no-img-element -- photos are already small webp files, served as is */
import type { Metadata } from 'next'
import CtaButton from './CtaButton'
import ShareOpened from './ShareOpened'
import LearnFreeRead from './LearnFreeRead'
import { SITE_NAME, SITE_URL } from '@/lib/content'
import type { FreeRead, LearnItem, LearnUnit } from '@/lib/learn'

/** The shared key idea page (with a unit) and the book or case study page (without). */

const KIND_NAME = { book: 'Book summary', case: 'Case study' }

const by = (item: LearnItem) => (item.author ? ` by ${item.author}` : '')

export function learnMetadata(item: LearnItem, unit?: LearnUnit): Metadata {
  const path = `/learn/${item.kind}/${item.slug}${unit ? `/${unit.n}` : ''}`
  // Main page titles say what a searcher types: "<book> summary", "<company> case study".
  const title = unit
    ? unit.line
    : item.kind === 'book'
      ? `${item.title} summary: ${item.units.length} key ideas${by(item)}`
      : `${item.title} case study: ${item.units.length} chapters`
  const description = unit
    ? [unit.context, `Key idea ${unit.n} of ${item.units.length} from ${item.title}${by(item)}.`].filter(Boolean).join(' ')
    : item.about || `${KIND_NAME[item.kind]} on Qrio.`
  const image = `${SITE_URL}/og/learn/${item.kind}/${item.slug}/${unit ? unit.n : 'cover'}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, type: 'image/jpeg', alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default function LearnShare({ item, unit, read }: { item: LearnItem; unit?: LearnUnit; read?: FreeRead | null }) {
  const isBook = item.kind === 'book'
  const count = item.units.length
  const parts = isBook ? 'ideas' : 'chapters'
  const others = item.units.filter((u) => u.n !== unit?.n)
  const photo = unit ? unit.photo : item.cover
  const credit = unit ? unit.credit : item.credit
  const headline = unit ? unit.line : item.title
  const intro = unit ? unit.context : item.about
  // A book cover is tall, so it is shown whole on the book's own tint.
  const wholeCover = !unit && isBook

  return (
    <article className="mx-auto max-w-[720px] px-5 pt-6 pb-14 md:py-16">
      <ShareOpened />
      <figure>
        {photo ? (
          <div
            className={`overflow-hidden rounded-2xl ${wholeCover ? 'flex h-[300px] items-center justify-center p-6 md:h-[380px]' : 'aspect-[4/3] md:aspect-[16/10]'}`}
            style={{ background: item.tint }}
          >
            <img
              src={photo}
              alt={headline}
              fetchPriority="high"
              className={wholeCover ? 'h-full w-auto rounded-md object-contain shadow-[0_12px_32px_rgba(0,0,0,0.25)]' : 'h-full w-full object-cover'}
            />
          </div>
        ) : (
          <div
            aria-hidden
            className="flex aspect-[16/9] flex-col justify-between rounded-2xl p-6 text-white"
            style={{ background: unit ? unit.color : item.deep }}
          >
            <span className="font-serif text-[72px] leading-none font-medium">{unit ? unit.n : count}</span>
            <span className="text-[15px] font-medium text-white/85">{unit ? item.title : `key ${parts}`}</span>
          </div>
        )}
        {photo && credit && <figcaption className="mt-2 text-[12px] leading-snug text-muted">Photo: {credit}</figcaption>}
      </figure>

      <p className="eyebrow mt-6" style={{ color: item.accent }}>
        {unit ? `Key idea ${unit.n} of ${count}` : KIND_NAME[item.kind]}
      </p>
      <h1 className="mt-2 font-serif text-[clamp(28px,5vw,42px)] leading-[1.15] font-medium tracking-[-0.02em] [overflow-wrap:anywhere]">
        {headline}
      </h1>
      {!unit && (
        <p className="mt-2 text-[15px] text-muted">
          {[item.author && `By ${item.author}`, `${count} ${parts}`, item.minutes && `${item.minutes} min read`].filter(Boolean).join(' \u00b7 ')}
        </p>
      )}
      {intro && <p className="mt-4 text-[18px] leading-[1.55] text-ink/75">{intro}</p>}
      {unit && (
        <p className="mt-4 text-[15px] text-muted">
          From{' '}
          <strong className="font-medium text-ink">{item.title}</strong>
          {by(item)}
        </p>
      )}

      <div className="mt-7 grid text-center md:justify-start">
        <CtaButton
          location="learn"
          label={read ? `Get the Qrio app` : `Read all ${count} ${parts} on Qrio`}
          to={`${item.kind}:${item.slug}${unit ? `:${unit.n}` : ''}`}
        />
        <p className="mt-3 text-[12.5px] text-muted">{read ? `Or read ${isBook ? 'key idea' : 'chapter'} 1 free below` : 'On Android'}</p>
      </div>

      {read && <LearnFreeRead item={item} read={read} />}

      {others.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-[24px] leading-[1.2] font-medium">
            {unit ? `The other ${parts}` : `All ${count} ${parts}`}
          </h2>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {others.map((u) => (
              <li key={u.n} className="flex gap-4 py-3.5 text-[16px] leading-[1.45]">
                <span aria-hidden className="w-6 shrink-0 font-serif font-medium" style={{ color: item.accent }}>
                  {u.n}
                </span>
                <span>{u.title}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  )
}
