import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Pabrik Dataset ChatML — UNUL AI',
  description:
    'Sintesis dataset pelatihan bahasa UNUL dengan komposisi 40/25/20/15%, verifikasi Enki Engine, dan ekspor JSONL siap Unsloth.',
};

export default function DatasetsPage() {
  return <PortalShell initialPath="/datasets" />;
}
