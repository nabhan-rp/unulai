import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Bug Engine C & Peta Jalan LLVM — UNUL AI',
  description:
    'Daftar terbuka bug terverifikasi pada Enki Engine C (github.com/wisatamasalalu/unul) dan dokumentasi peta jalan upgrade menuju compiler mandiri berbasis LLVM untuk developer tingkat lanjut.',
};

export default function EnginePage() {
  return <PortalShell initialPath="/engine" />;
}
