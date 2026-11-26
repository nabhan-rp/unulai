import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Obrolan UNUL AI — ai.wisatamasalalu.kaca.blog',
  description:
    'Ruang obrolan interaktif bahasa pemrograman UNUL dilengkapi Compiler-in-the-Loop Validator Enki dan simpan langsung ke korpus dataset JSONL.',
};

export default function ChatPage() {
  return <PortalShell initialPath="/chat" />;
}
