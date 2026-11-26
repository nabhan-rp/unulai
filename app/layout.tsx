import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SearchModal } from '@/components/SearchModal';
import { UnulAssistantDrawer } from '@/components/UnulAssistantDrawer';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'UNUL AI — Pusat Pelatihan Model & Obrolan Bahasa UNUL',
  description:
    'Portal resmi pengembangan UNUL AI (ai.wisatamasalalu.kaca.blog): ruang obrolan bahasa UNUL, pabrik dataset ChatML tervalidasi Enki, konfigurator QLoRA Colab Pro, Hugging Face, Cloudflare Workers, dan otomasi n8n.',
  openGraph: {
    title: 'UNUL AI — Pusat Pelatihan Model & Obrolan Bahasa UNUL',
    description:
      'Portal resmi pengembangan UNUL AI (ai.wisatamasalalu.kaca.blog): ruang obrolan bahasa UNUL, pabrik dataset ChatML tervalidasi Enki, konfigurator QLoRA Colab Pro, Hugging Face, Cloudflare Workers, dan otomasi n8n.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UNUL AI — Pusat Pelatihan Model & Obrolan Bahasa UNUL',
    description:
      'Portal pengembangan model AI khusus bahasa pemrograman UNUL di ai.wisatamasalalu.kaca.blog.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-white text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-950 dark:bg-[#0B0D11] dark:text-slate-100 dark:selection:bg-emerald-900/50 dark:selection:text-emerald-100"
        suppressHydrationWarning
      >
        <ThemeProvider>
          {children}
          <SearchModal />
          <UnulAssistantDrawer />
        </ThemeProvider>
      </body>
    </html>
  );
}
