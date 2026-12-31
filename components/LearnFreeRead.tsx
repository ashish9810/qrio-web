import { Fragment, type ReactNode } from 'react'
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

  return (
    <section className="mt-12 border-t border-line pt-10">
      <p className="eyebrow" style={{ color: item.accent }}>
        {part} 1 of {item.units.length} · read it here
      </p>
      <h2 className="mt-2 font-serif text-[30px] leading-[1.2] font-medium">{read.first.title}</h2>
      {read.first.headline && <p className="mt-3 text-[19px] leading-[1.5] font-medium text-ink">{read.first.headline}</p>}
      <Pages pages={read.first.pages} accent={item.accent} />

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

      <div className="mt-4 rounded-2xl px-6 py-7 text-center text-white" style={{ background: item.deep }}>
        <p className="font-serif text-[24px] leading-[1.25] font-medium">
          {left > 0 ? `${left} more ${parts} are waiting in the app` : 'Keep reading in the app'}
        </p>
        <p className="mx-auto mt-2 max-w-[440px] text-[15.5px] leading-[1.5] text-white/80">
          {isBook
            ? `Read the rest of ${item.title} on Qrio, one short idea at a time, with your place saved.`
            : `Read how the rest of the ${item.title} story played out on Qrio, with your place saved.`}
        </p>
        <div className="mt-5 grid justify-center">
          <CtaButton location="learn_locked" label="Continue in the Qrio app" to={`${item.kind}:${item.slug}:2`} />
        </div>
        <p className="mt-3 text-[12.5px] text-white/70">Free download on Android</p>
      </div>
    </section>
  )
}
