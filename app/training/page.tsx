import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';

export const metadata: Metadata = {
  title: 'Colab Pro Fine-Tuning — UNUL AI',
  description:
    'Konfigurator QLoRA Unsloth untuk Google Colab Pro, estimator VRAM dan Compute Units, serta generator notebook .ipynb dan Ollama Modelfile.',
};

export default function TrainingPage() {
  return <PortalShell initialPath="/training" />;
}
