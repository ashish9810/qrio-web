/* eslint-disable @next/next/no-img-element -- photos are already small webp files, served as is */
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import CtaButton from './CtaButton'
import type { FreeRead, LearnItem, ReadPage } from '@/lib/learn'

/**
 * The free first idea or chapter in full on the web page, the start of the
 * next one fading out, and one card that sends the reader to the app.
 * The web page promotes the install only: no plans or prices here.
 */

/** **bold** in reader text becomes <strong>. */
function rich(t: string): ReactNode {
  return t.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

function Pages({ pages, accent }: { pages: ReadPage[]; accent: string }) {
  return (
    <>
      {pages.map((p, i) => (
        <div key={i}>
          {p.blocks.map((b, j) =>
            b.type === 'h' ? (
              <h3 key={j} className="mt-8 font-serif text-[22px] leading-[1.25] font-medium">
                {rich(b.text)}
              </h3>
            ) : b.type === 'pull' ? (
              <blockquote
                key={j}
                className="my-6 border-l-4 pl-4 font-serif text-[21px] leading-[1.4] text-ink"
                style={{ borderColor: accent }}
              >
                {rich(b.text)}
              </blockquote>
            ) : (
              <p key={j} className="mt-4 text-[18px] leading-[1.65] text-ink/85">
                {rich(b.text)}
              </p>
            ),
          )}
          {p.pic?.type === 'big' && (
            <figure className="my-6 rounded-2xl px-5 py-5" style={{ background: `${accent}14` }}>
              <div className="font-serif text-[34px] leading-none font-medium" style={{ color: accent }}>
                {p.pic.v}
              </div>
              {p.pic.cap && <figcaption className="mt-2 text-[14.5px] leading-snug text-ink/70">{p.pic.cap}</figcaption>}
            </figure>
          )}
          {p.pic?.type === 'steps' && (
            <figure className="my-6 rounded-2xl px-5 py-5" style={{ background: `${accent}14` }}>
              {p.pic.title && <figcaption className="text-[13px] font-semibold tracking-wide uppercase text-ink/60">{p.pic.title}</figcaption>}
              <ol className="mt-3 grid gap-2">
                {p.pic.items.map(([n, t]) => (
                  <li key={n + t} className="flex gap-3 text-[16px]">
                    <span className="w-5 shrink-0 font-serif font-medium" style={{ color: accent }}>{n}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </figure>
          )}
        </div>
      ))}
    </>
  )
}

export default function LearnFreeRead({ item, read }: { item: LearnItem; read: FreeRead }) {
  const isBook = item.kind === 'book'
  const part = isBook ? 'Key idea' : 'Chapter'
  const parts = isBook ? 'ideas' : 'chapters'
  const left = Math.max(item.units.length - 1, 0)

  const u1 = item.units.find((u) => u.n === 1)

  return (
    <section id="read" className="scroll-mt-20 pt-12 md:pt-16">
      <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] uppercase" style={{ color: item.accent }}>
        {part} 1 of {item.units.length}
        <span className="rounded-full px-2 py-0.5 text-[11px] tracking-normal normal-case" style={{ background: item.tint, color: item.deep }}>
          Free to read
        </span>
      </p>
      <h2 className="mt-3 font-serif text-[clamp(30px,4.4vw,40px)] leading-[1.12] font-medium tracking-[-0.015em]">{read.first.title}</h2>
      {read.first.headline && <p className="mt-3 text-[20px] leading-[1.45] text-ink/70">{read.first.headline}</p>}
      {u1?.photo && (
        <figure className="mt-7">
          {/* Whole photo on the title's tint: old engravings are tall, company photos wide. */}
          <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl" style={{ background: item.tint }}>
            <img src={u1.photo} alt="" loading="lazy" className="h-full w-full object-contain" />
          </div>
          {u1.credit && <figcaption className="mt-2 text-[12px] text-ink/45">Photo: {u1.credit}</figcaption>}
        </figure>
      )}
      <Pages pages={read.first.pages} accent={item.accent} />
      {read.first.takeaway && (
        <aside className="mt-8 rounded-2xl px-6 py-5" style={{ background: item.tint }}>
          <p className="text-[12px] font-semibold tracking-[0.08em] uppercase" style={{ color: item.deep }}>
            The takeaway
          </p>
          <p className="mt-2 font-serif text-[22px] leading-[1.35] text-ink">{rich(read.first.takeaway)}</p>
        </aside>
      )}

      {read.next && (
        <div className="relative mt-12 max-h-[260px] overflow-hidden" aria-hidden>
          <p className="eyebrow" style={{ color: item.accent }}>
            {part} 2 of {item.units.length}
          </p>
          <h2 className="mt-2 font-serif text-[26px] leading-[1.2] font-medium">{read.next.title}</h2>
          <Pages pages={read.next.pages} accent={item.accent} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
        </div>
      )}

      <div className="mt-2 rounded-3xl px-6 py-9 text-center text-white shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)] md:px-10" style={{ background: item.deep }}>
        <p className="font-serif text-[clamp(24px,3.6vw,30px)] leading-[1.2] font-medium">
          {left > 0 ? `${left} more ${parts} are waiting in the app` : 'Keep reading in the app'}
        </p>
        <p className="mx-auto mt-2 max-w-[440px] text-[15.5px] leading-[1.5] text-white/80">
          {isBook
            ? `Read the rest of ${item.title} on Qrio, one short idea at a time, with your place saved.`
            : `Read how the rest of the ${item.title} story played out on Qrio, with your place saved.`}
        </p>
        {/* A white button in the title's colour: the site blue clashes with every card colour. */}
        <div
          className="mt-6 grid justify-center [&_.btn]:bg-white! [&_.btn]:text-[var(--deep)]! [&_.btn]:shadow-none! [&_.btn:hover]:bg-white/90!"
          style={{ '--deep': item.deep } as CSSProperties}
        >
          <CtaButton location="learn_locked" label="Continue in the Qrio app" to={`${item.kind}:${item.slug}:2`} />
        </div>
        <p className="mt-3 text-[12.5px] text-white/70">Free download on Android</p>
      </div>
    </section>
  )
}
