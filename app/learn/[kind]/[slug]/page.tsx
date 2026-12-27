import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import LearnShare, { learnMetadata } from '@/components/LearnShare'
import { getLearnItem } from '@/lib/learn'

export const revalidate = 600

// Rendered on first visit and then cached.
export async function generateStaticParams() {
  return []
}

type PageProps = { params: Promise<{ kind: string; slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { kind, slug } = await params
  const item = await getLearnItem(kind, slug)
  return item ? learnMetadata(item) : {}
}

export default async function LearnItemPage({ params }: PageProps) {
  const { kind, slug } = await params
  const item = await getLearnItem(kind, slug)
  if (!item) notFound()
  return <LearnShare item={item} />
}
