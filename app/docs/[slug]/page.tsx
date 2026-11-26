import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortalShell } from '@/components/PortalShell';
import { getDocBySlug, UNUL_DOC_PAGES } from '@/lib/unul-docs-data';

export function generateStaticParams() {
  return UNUL_DOC_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getDocBySlug(slug);
  if (!page) {
    return { title: 'Halaman Tidak Ditemukan — UNUL Docs' };
  }
  return {
    title: `${page.title} — Dokumentasi UNUL`,
    description: page.description,
  };
}

export default async function DocSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getDocBySlug(slug);
  if (!page) {
    notFound();
  }
  return <PortalShell initialPath={`/docs/${page.slug}`} />;
}
