/* eslint-disable @next/next/no-img-element -- photos are already small webp files, served as is */
import CtaButton from './CtaButton'
import ShareOpened from './ShareOpened'
import LearnFreeRead from './LearnFreeRead'
import type { FreeRead, LearnItem } from '@/lib/learn'

/**
 * The main page of a book summary or case study: a hero with the cover, the
 * free first part in full, the install card, and every idea or chapter listed
 * with the ones only the app has marked. Install only: no plans or prices.
 */

function Lock() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-[14px] w-[14px] shrink-0 fill-current">
      <path d="M5 7V5a3 3 0 1 1 6 0v2h.5A1.5 1.5 0 0 1 13 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 13.5v-5A1.5 1.5 0 0 1 4.5 7H5Zm1.5 0h3V5a1.5 1.5 0 1 0-3 0v2Z" />
    </svg>
  )
}

export default function LearnLanding({ item, read }: { item: LearnItem; read: FreeRead | null }) {
  const isBook = item.kind === 'book'
  const count = item.units.length
  const parts = isBook ? 'key ideas' : 'chapters'
  const label = isBook ? 'Book summary' : 'Case study'
  const meta = [item.author && `By ${item.author}`, `${count} ${parts}`, item.minutes && `${item.minutes} min read`].filter(Boolean)

  return (
    <article>
      <ShareOpened />
      {/* Hero, on the title's own tint */}
      <header style={{ background: item.tint }}>
        <div
          className={`mx-auto grid max-w-[1040px] items-center gap-8 px-5 pt-8 pb-10 md:gap-14 md:px-8 md:py-16 ${isBook ? 'md:grid-cols-[minmax(0,300px)_1fr]' : 'md:grid-cols-[1fr_minmax(0,460px)]'}`}
        >
          <figure className={isBook ? 'justify-self-center' : 'md:order-2'}>
            {item.cover ? (
              <img
                src={item.cover}
                alt={isBook ? `Cover of ${item.title}` : item.title}
                fetchPriority="high"
                className={
                  isBook
                    ? 'h-[300px] w-auto rounded-[6px] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)] md:h-[440px]'
                    : 'aspect-[4/3] w-full rounded-2xl object-cover shadow-[0_24px_48px_-16px_rgba(0,0,0,0.35)]'
                }
              />
            ) : (
              <div
                aria-hidden
                className="flex aspect-[3/4] h-[300px] flex-col justify-between rounded-2xl p-6 text-white md:h-[400px]"
                style={{ background: item.deep }}
              >
                <span className="font-serif text-[64px] leading-none font-medium">{count}</span>
                <span className="text-[15px] font-medium text-white/85">{parts}</span>
              </div>
            )}
            {item.credit && !isBook && <figcaption className="mt-2 text-[12px] text-ink/50">Photo: {item.credit}</figcaption>}
          </figure>

          <div className={isBook ? '' : 'md:order-1'}>
            <p className="text-[13px] font-semibold tracking-[0.08em] uppercase" style={{ color: item.accent }}>
              {label}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(34px,5.4vw,56px)] leading-[1.05] font-medium tracking-[-0.02em] text-ink">
              {item.title}
            </h1>
            <p className="mt-3 text-[15px] text-ink/60">{meta.join(' \u00b7 ')}</p>
            {item.about && <p className="mt-5 max-w-[540px] text-[19px] leading-[1.55] text-ink/80">{item.about}</p>}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <CtaButton location="learn" label="Get the Qrio app" to={`${item.kind}:${item.slug}`} />
              {read && (
                <a href="#read" className="text-[15px] font-medium underline decoration-1 underline-offset-4" style={{ color: item.deep }}>
                  Read {isBook ? 'idea' : 'chapter'} 1 free here
                </a>
              )}
            </div>
            <p className="mt-3 text-[12.5px] text-ink/50">Free download on Android</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[680px] px-5 pb-16 md:px-0">
        {read && <LearnFreeRead item={item} read={read} />}

        <section className="mt-14">
          <h2 className="font-serif text-[28px] leading-[1.2] font-medium">
            All {count} {parts}
          </h2>
          <ol className="mt-5 overflow-hidden rounded-2xl border border-line bg-card">
            {item.units.map((u) => {
              const free = read && u.n === 1
              return (
                <li key={u.n} className="flex items-start gap-4 border-b border-line px-5 py-4 last:border-b-0">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-serif text-[15px] font-medium"
                    style={{ background: item.tint, color: item.deep }}
                  >
                    {u.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16.5px] leading-[1.35] font-medium text-ink">{u.title}</span>
                    {u.line !== u.title && <span className="mt-1 block text-[14.5px] leading-[1.45] text-ink/60">{u.line}</span>}
                  </span>
                  {free ? (
                    <a href="#read" className="mt-1 shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold" style={{ background: item.tint, color: item.deep }}>
                      Free
                    </a>
                  ) : (
                    <span className="mt-1.5 text-ink/35" title="In the app">
                      <Lock />
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
          <div className="mt-6 text-center">
            <CtaButton location="learn" label={`Read all ${count} in the Qrio app`} to={`${item.kind}:${item.slug}`} />
          </div>
        </section>
      </div>
    </article>
  )
}
