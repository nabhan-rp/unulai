import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Kiamat Lab & Sandbox — Dokumentasi UNUL',
  description:
    'Uji kode valid dan kode sengaja salah pada bahasa UNUL secara interaktif untuk melihat pesan KIAMAT SINTAKSIS, PANDUAN CERDAS, dan log unul.diary.',
};

export default function PlaygroundPage() {
  return <PortalShell initialPath="/playground" />;
}
