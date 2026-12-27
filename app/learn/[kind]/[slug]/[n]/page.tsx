import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import LearnShare, { learnMetadata } from '@/components/LearnShare'
import { getLearnItem, getUnit } from '@/lib/learn'

export const revalidate = 600

// Rendered on first visit and then cached.
export async function generateStaticParams() {
  return []
}

type PageProps = { params: Promise<{ kind: string; slug: string; n: string }> }

async function load({ params }: PageProps) {
  const { kind, slug, n } = await params
  const item = await getLearnItem(kind, slug)
  const unit = item && getUnit(item, n)
  return unit ? { item, unit } : null
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const found = await load(props)
  return found ? learnMetadata(found.item, found.unit) : {}
}

export default async function KeyIdeaPage(props: PageProps) {
  const found = await load(props)
  if (!found) notFound()
  return <LearnShare item={found.item} unit={found.unit} />
}
