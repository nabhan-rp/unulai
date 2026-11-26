import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Infrastruktur Workers, Inference & n8n — UNUL AI',
  description:
    'Cetak biru Cloudflare Workers untuk ai.wisatamasalalu.kaca.blog, matriks inference Hugging Face / Modal / VPS, dan template workflow n8n.',
};

export default function StackPage() {
  return <PortalShell initialPath="/stack" />;
}
