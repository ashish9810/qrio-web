import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { OG_SIZE } from '@/lib/og'
import { getLearnItem, getUnit } from '@/lib/learn'

/**
 * Share image of a key idea (/og/learn/book/<slug>/3) or of the whole book or
 * case study (/og/learn/book/<slug>/cover): photo on the left, the line on the
 * right. Sent as a JPEG because WhatsApp skips large preview images.
 */

const PHOTO_WIDTH = 500

/** The photo cropped to its half, as a data URL (the image renderer cannot read webp). */
async function photoData(src: string | null, whole: boolean, background: string): Promise<string | null> {
  if (!src) return null
  try {
    let file: Buffer
    if (src.startsWith('/')) {
      file = await readFile(join(process.cwd(), 'public/learn', src.split('/').pop()!))
    } else {
      const res = await fetch(src, { signal: AbortSignal.timeout(5000) })
      if (!res.ok) return null
      file = Buffer.from(await res.arrayBuffer())
    }
    const img = whole
      ? sharp(file)
          .resize(PHOTO_WIDTH - 100, OG_SIZE.height - 100, { fit: 'contain', background })
          .extend({ top: 50, bottom: 50, left: 50, right: 50, background })
      : sharp(file).resize(PHOTO_WIDTH, OG_SIZE.height, { fit: 'cover' })
    const jpeg = await img.flatten({ background }).jpeg({ quality: 88 }).toBuffer()
    return `data:image/jpeg;base64,${jpeg.toString('base64')}`
  } catch {
    return null
  }
}

export async function GET(_: Request, { params }: { params: Promise<{ kind: string; slug: string; n: string }> }) {
  const { kind, slug, n } = await params
  const item = await getLearnItem(kind, slug)
  const unit = item && n !== 'cover' ? getUnit(item, n) : null
  if (!item || (n !== 'cover' && !unit)) return new Response('Not found', { status: 404 })

  const [font, photo] = await Promise.all([
    readFile(join(process.cwd(), 'assets/Fraunces-SemiBold.ttf')),
    photoData(unit ? unit.photo : item.cover, !unit && item.kind === 'book', item.tint),
  ])
  const line = unit ? unit.line : item.title
  const label = unit
    ? `Key idea ${unit.n} of ${item.units.length}`
    : `${item.units.length} ${item.kind === 'book' ? 'key ideas' : 'chapters'}`
  const from = unit ? `From ${item.title}` : item.author ? `By ${item.author}` : 'Case study'

  const png = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: unit ? unit.color : item.deep, color: '#fff', fontFamily: 'Fraunces' }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into the image, not a page */}
        {photo && <img src={photo} width={PHOTO_WIDTH} height={OG_SIZE.height} />}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 56 }}>
          <div style={{ fontSize: 30, opacity: 0.85 }}>{label}</div>
          <div style={{ display: 'flex', fontSize: line.length > 60 ? 50 : 60, lineHeight: 1.15, letterSpacing: -1 }}>{line}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', flex: 1, paddingRight: 24, fontSize: 28, lineHeight: 1.25, opacity: 0.85 }}>{from}</div>
            <div style={{ fontSize: 46, lineHeight: 1, letterSpacing: -1 }}>Qrio</div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: 'Fraunces', data: font, style: 'normal', weight: 600 }] },
  )
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 82 }).toBuffer()
  return new Response(new Uint8Array(jpeg), {
    headers: {
      'content-type': 'image/jpeg',
      'cache-control': 'public, max-age=600, s-maxage=600, stale-while-revalidate=86400',
    },
  })
}
