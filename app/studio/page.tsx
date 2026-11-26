import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Studio Aset & Rasio Aspek — Dokumentasi UNUL',
  description:
    'Buat ilustrasi dokumentasi UNUL dengan kontrol 8 rasio aspek (1:1 hingga 21:9) via Gemini Nano Banana 2.1 atau ekspor banner SVG lokal.',
};

export default function StudioPage() {
  return <PortalShell initialPath="/studio" />;
}
