import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Docs Training AI & Dataset Open-Source — UNUL AI',
  description:
    'Panduan lengkap open-source untuk menyusun dataset ChatML tervalidasi compiler Enki, fine-tuning QLoRA Unsloth di Colab Pro, publikasi GGUF Hugging Face, RAG Cloudflare Workers, dan otomasi n8n.',
};

export default function AiDocsIndexPage() {
  return <PortalShell initialPath="/ai-docs" />;
}
