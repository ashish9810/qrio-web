import { Fragment, type ReactNode } from 'react'
import type { NewsBlock } from '@/lib/news'

/** Text with **double stars** as bold. Everything else is plain text. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

function Block({ block }: { block: NewsBlock }): ReactNode {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <Rich text={block.text} />
        </p>
      )
    case 'q':
      return <h2 className="!text-[25px] md:!text-[28px]">{block.text.replace(/[.]$/, '')}</h2>
    case 'stats':
      return (
        <div className="grid grid-cols-3 gap-2.5 md:gap-4">
          {block.items.slice(0, 3).map((s, i) => (
            <div key={i} className="rounded-2xl border border-line bg-card px-3 py-4 md:px-5 md:py-5">
              <div className="text-[22px] leading-none font-bold tracking-tight text-accent md:text-[28px]">{s.value}</div>
              <div className="mt-2 text-[12.5px] leading-snug text-muted md:text-[13.5px]">{s.label}</div>
            </div>
          ))}
        </div>
      )
    case 'timeline':
      return (
        <ol className="!list-none !pl-0">
          {block.items.map((t, i) => (
            <li key={i} className="relative !mt-0 pb-5 pl-7 last:pb-0">
              {i < block.items.length - 1 && (
                <span aria-hidden className="absolute top-3 bottom-0 left-[5px] border-l-2 border-dotted border-accent-line" />
              )}
              <span aria-hidden className="absolute top-[9px] left-0 h-3 w-3 rounded-full border-2 border-accent bg-card" />
              <div className="text-[13px] font-semibold tracking-wide text-accent uppercase">{t.date}</div>
              <div className="mt-0.5 text-[16.5px] leading-relaxed">
                <Rich text={t.text} />
              </div>
            </li>
          ))}
        </ol>
      )
    case 'list':
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      )
    case 'insight':
      return (
        <aside className="rounded-2xl border border-accent-line bg-accent-soft px-5 py-5">
          <p className="text-[11.5px] font-bold tracking-[0.12em] text-accent uppercase">Key insight</p>
          <p className="mt-2 font-serif text-[19px] leading-[1.5] text-ink">
            <Rich text={block.text} />
          </p>
        </aside>
      )
    default:
      return null
  }
}

/** The story body: the app's block format, styled with the site's .prose-qrio. */
export default function NewsBody({ blocks }: { blocks: NewsBlock[] }) {
  return (
    <div className="prose-qrio">
      {blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  )
}
