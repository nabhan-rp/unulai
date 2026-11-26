import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortalShell } from '@/components/PortalShell';
import { AI_DOC_PAGES, getAiDocBySlug } from '@/lib/ai-docs-data';

export function generateStaticParams() {
  return AI_DOC_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getAiDocBySlug(slug);
  if (!page) {
    return { title: 'Halaman Tidak Ditemukan — UNUL AI Docs' };
  }
  return {
    title: `${page.title.id} — UNUL AI Docs`,
    description: page.description.id,
  };
}

export default async function AiDocSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getAiDocBySlug(slug);
  if (!page) {
    notFound();
  }
  return <PortalShell initialPath={`/ai-docs/${page.slug}`} />;
}
