import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Pendahuluan — Dokumentasi UNUL',
  description:
    'Dokumentasi resmi bahasa pemrograman UNUL dan Enki Engine C dari repositori wisatamasalalu/unul.',
};

export default function DocsIndexPage() {
  return <PortalShell initialPath="/docs/pendahuluan" />;
}
