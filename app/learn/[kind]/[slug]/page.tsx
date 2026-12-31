import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import LearnLanding from '@/components/LearnLanding'
import { learnMetadata } from '@/components/LearnShare'
import { getFreeRead, getLearnItem } from '@/lib/learn'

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
  // A failed read only hides the free chapter; the outline page still shows.
  const read = await getFreeRead(item).catch(() => null)
  return <LearnLanding item={item} read={read} />
}
