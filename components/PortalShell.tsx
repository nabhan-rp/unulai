'use client';

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { parsePortalRoute } from '@/lib/deploy-config';
import { getDocBySlug, UNUL_DOC_PAGES } from '@/lib/unul-docs-data';
import { AI_DOC_PAGES, getAiDocBySlug } from '@/lib/ai-docs-data';
import { usePortalRoutePath } from './ThemeProvider';
import { TopNavbar } from './TopNavbar';
import { SiteFooter } from './SiteFooter';
import { AiLandingOverview } from './AiLandingOverview';
import { AiDocsShell } from './AiDocsShell';
import { UnulAiChatView } from './UnulAiChatView';
import { DatasetFactoryView } from './DatasetFactoryView';
import { ColabTrainingView } from './ColabTrainingView';
import { InfraStackView } from './InfraStackView';
import { EngineBugsLlvmView } from './EngineBugsLlvmView';
import { DocsShell } from './DocsShell';
import { PlaygroundView } from './PlaygroundView';
import { AssetStudioClient } from './AssetStudioClient';

interface PortalShellProps {
  initialPath: string;
}

export function PortalShell({ initialPath }: PortalShellProps) {
  const activePath = usePortalRoutePath(initialPath);
  const route = parsePortalRoute(activePath);
  const activeDoc =
    route.view === 'docs' ? getDocBySlug(route.slug) ?? UNUL_DOC_PAGES[0] : null;
  const activeAiDoc =
    route.view === 'ai-docs' ? getAiDocBySlug(route.slug) ?? AI_DOC_PAGES[0] : null;

  useEffect(() => {
    if (route.view === 'landing') {
      document.title = 'UNUL AI — Pusat Pelatihan Model & Obrolan Bahasa UNUL';
    } else if (route.view === 'ai-docs' && activeAiDoc) {
      document.title = `${activeAiDoc.title.id} — UNUL AI Docs`;
    } else if (route.view === 'chat') {
      document.title = 'Obrolan UNUL AI — ai.wisatamasalalu.kaca.blog';
    } else if (route.view === 'datasets') {
      document.title = 'Pabrik Dataset ChatML — UNUL AI';
    } else if (route.view === 'training') {
      document.title = 'Colab Pro Fine-Tuning — UNUL AI';
    } else if (route.view === 'stack') {
      document.title = 'Infrastruktur Workers, Inference & n8n — UNUL AI';
    } else if (route.view === 'engine') {
      document.title = 'Bug Engine C & Peta Jalan LLVM — UNUL AI';
    } else if (route.view === 'playground') {
      document.title = 'Kiamat Lab & Sandbox — UNUL AI';
    } else if (route.view === 'studio') {
      document.title = 'Studio Aset — UNUL AI';
    } else if (activeDoc) {
      document.title = `${activeDoc.title} — Referensi UNUL`;
    }
  }, [route.view, activeDoc, activeAiDoc]);

  const viewKey =
    route.view === 'docs' && activeDoc
      ? `docs-${activeDoc.slug}`
      : route.view === 'ai-docs' && activeAiDoc
        ? `ai-docs-${activeAiDoc.slug}`
        : route.view;

  return (
    <div className="flex min-h-screen flex-col">
      <TopNavbar currentPath={activePath} />
      <motion.div
        key={viewKey}
        initial={{ opacity: 0.94 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="flex-1"
      >
        {route.view === 'landing' && <AiLandingOverview />}
        {route.view === 'ai-docs' && activeAiDoc && <AiDocsShell slug={activeAiDoc.slug} />}
        {route.view === 'chat' && <UnulAiChatView />}
        {route.view === 'datasets' && <DatasetFactoryView />}
        {route.view === 'training' && <ColabTrainingView />}
        {route.view === 'stack' && <InfraStackView />}
        {route.view === 'engine' && <EngineBugsLlvmView />}
        {route.view === 'docs' && activeDoc && <DocsShell page={activeDoc} />}
        {route.view === 'playground' && <PlaygroundView />}
        {route.view === 'studio' && (
          <main>
            <AssetStudioClient />
          </main>
        )}
      </motion.div>
      <SiteFooter />
    </div>
  );
}
