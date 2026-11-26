import {
  AI_BENCHMARK_SUITES,
  AI_DOC_GROUPS,
  AI_DOC_PAGES,
  AI_PR_CHECKLIST_ITEMS,
  type AiDocPage,
  type AiDocsLang,
} from './ai-docs-data';
import { buildZipArchive, type ZipInputFile } from './zip-builder';

export type AiDocsExportScope = 'id' | 'en' | 'both';

function renderPageToMdx(page: AiDocPage, lang: AiDocsLang): string {
  const group = AI_DOC_GROUPS.find((g) => g.id === page.groupId);
  const lines: string[] = [
    '---',
    `title: "${page.title[lang].replace(/"/g, '\\"')}"`,
    `description: "${page.description[lang].replace(/"/g, '\\"')}"`,
    `group: "${group ? group.title[lang] : page.groupId}"`,
    `lang: "${lang}"`,
    `readMinutes: ${page.readMinutes}`,
    '---',
    '',
    `# ${page.title[lang]}`,
    '',
    page.description[lang],
    '',
  ];

  for (const section of page.sections) {
    lines.push(`## ${section.heading[lang]}`, '');
    for (const p of section.paragraphs) {
      lines.push(p[lang], '');
    }

    if (section.bullets && section.bullets.length > 0) {
      for (const b of section.bullets) {
        lines.push(`- ${b[lang]}`);
      }
      lines.push('');
    }

    if (section.table) {
      const headers = section.table.headers.map((h) => h[lang]);
      lines.push(`| ${headers.join(' | ')} |`);
      lines.push(`| ${headers.map(() => '---').join(' | ')} |`);
      for (const row of section.table.rows) {
        lines.push(`| ${row.map((cell) => cell[lang].replace(/\|/g, '\\|')).join(' | ')} |`);
      }
      lines.push('');
    }

    if (section.callout) {
      const tag =
        section.callout.tone === 'warning'
          ? 'WARNING'
          : section.callout.tone === 'tip'
            ? 'TIP'
            : 'NOTE';
      lines.push(`> [!${tag}]`);
      lines.push(`> **${section.callout.title[lang]}**: ${section.callout.body[lang]}`);
      lines.push('');
    }

    if (section.codeTabs && section.codeTabs.length > 0) {
      for (const tab of section.codeTabs) {
        lines.push(`### ${tab.label[lang]} (\`${tab.filename}\`)`, '');
        lines.push(`\`\`\`${tab.language}`);
        lines.push(tab.code);
        lines.push('```', '');
      }
    }
  }

  return lines.join('\n').trimEnd() + '\n';
}

export function buildEvalBenchmarkJson(): string {
  const payload = {
    schema_version: '1.0.0',
    benchmark_name: 'UNUL-Coder Open-Source Evaluation Suite',
    compiler_gate: 'enki check <file.unul> (exit_code == 0)',
    source_portal: 'https://ai.wisatamasalalu.kaca.blog/ai-docs/kontributor-pr-benchmark',
    language_docs: 'https://wisatamasalalu.kaca.blog',
    compiler_repo: 'https://github.com/wisatamasalalu/unul',
    cases: AI_BENCHMARK_SUITES.map((item) => ({
      id: item.id,
      category: item.category,
      title_id: item.title.id,
      title_en: item.title.en,
      prompt_id: item.prompt.id,
      prompt_en: item.prompt.en,
      expected_rule_id: item.expectedRule.id,
      expected_rule_en: item.expectedRule.en,
      target_threshold: item.targetPassRate,
      reference_unul_code: item.sampleCode,
    })),
  };
  return JSON.stringify(payload, null, 2) + '\n';
}

export function buildContributingMarkdown(): string {
  return `# Contributing to UNUL AI (Open-Source Training & Datasets)

Terima kasih telah membantu membangun **UNUL-Coder** untuk ekosistem bahasa pemrograman UNUL.
Thank you for helping build **UNUL-Coder** for the UNUL programming language ecosystem.

## 1. Repository Topology

- **Language Compiler (Ground Truth)**: \`https://github.com/wisatamasalalu/unul\`
- **Live Language Documentation**: \`https://wisatamasalalu.kaca.blog\`
- **AI Portal & Dataset Hub**: \`https://ai.wisatamasalalu.kaca.blog\`
- **Hugging Face Community Org**: \`https://huggingface.co/wisatamasalalu\`

## 2. Dataset Pull Request Checklist (GitHub)

${AI_PR_CHECKLIST_ITEMS.filter((i) => i.track === 'dataset-pr')
  .map((item) => `- [ ] **${item.title.en}** — ${item.detail.en}`)
  .join('\n')}

## 3. Model Release Checklist (Hugging Face Hub)

${AI_PR_CHECKLIST_ITEMS.filter((i) => i.track === 'model-release')
  .map((item) => `- [ ] **${item.title.en}** — ${item.detail.en}`)
  .join('\n')}

## 4. Licensing & Attribution

- Scripts, notebooks, and evaluation harnesses: **MIT / Apache-2.0**.
- Fine-tuned weights & GGUF quantizations: Must preserve upstream base model license (e.g., Qwen2.5-Coder Apache-2.0) in \`README.md\` Model Card.
`;
}

export function buildModelCardTemplateMarkdown(): string {
  return `---
language:
  - id
  - en
license: apache-2.0
base_model: Qwen/Qwen2.5-Coder-7B-Instruct
tags:
  - unul
  - code-generation
  - qlora
  - unsloth
  - gguf
---

# UNUL-Coder 7B (Community Fine-Tune)

Model kode open-source yang dilatih khusus untuk menulis, menerjemahkan, dan memperbaiki program bahasa **UNUL** dengan validasi compiler **Enki**.

## Training Summary

| Parameter | Value |
| --- | --- |
| Base Model | \`unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit\` |
| Method | QLoRA 4-bit (Unsloth, \`r=32\`, \`lora_alpha=32\`) |
| Dataset Split | 40% Code Gen / 25% Translation / 20% Kiamat Debug / 15% Q&A |
| Compiler Gate | Enki \`exit_code == 0\` |

## Benchmark Results (\`eval_benchmark.json\`)

| Suite | Target | Measured |
| --- | --- | --- |
| Enki Syntax Pass@1 | >= 85% | _fill_me_ |
| Kiamat Fault Recovery | >= 80% | _fill_me_ |
| C/Python -> UNUL Translation | >= 80% | _fill_me_ |
| OTIM/SNUL & Pragma Fidelity | >= 78% | _fill_me_ |

## Quick Run (Ollama)

\`\`\`bash
ollama run hf.co/wisatamasalalu/unul-coder-7b-GGUF:Q4_K_M
\`\`\`
`;
}

export function buildRepoReadmeMarkdown(scope: AiDocsExportScope): string {
  const idList = AI_DOC_PAGES.map(
    (p) => `- [${p.order}. ${p.title.id}](./docs/${scope === 'both' ? 'id/' : ''}${p.slug}.mdx)`
  ).join('\n');
  const enList = AI_DOC_PAGES.map(
    (p) => `- [${p.order}. ${p.title.en}](./docs/${scope === 'both' ? 'en/' : ''}${p.slug}.mdx)`
  ).join('\n');

  return `# UNUL AI Open-Source Training Documentation

Paket dokumentasi Markdown/MDX siap repositori diekspor dari [ai.wisatamasalalu.kaca.blog/ai-docs](https://ai.wisatamasalalu.kaca.blog/ai-docs).

## Included Files

- \`CONTRIBUTING.md\` — GitHub Dataset PR & Hugging Face Model Release guidelines
- \`MODEL_CARD_TEMPLATE.md\` — Hugging Face Hub YAML Model Card template
- \`eval_benchmark.json\` — Deterministic UNUL-Coder evaluation benchmark suite
${scope !== 'en' ? `\n### Dokumentasi Bahasa Indonesia\n\n${idList}\n` : ''}${scope !== 'id' ? `\n### English Documentation\n\n${enList}\n` : ''}
`;
}

export function buildAiDocsBundleFiles(scope: AiDocsExportScope): ZipInputFile[] {
  const files: ZipInputFile[] = [
    { path: 'README.md', content: buildRepoReadmeMarkdown(scope) },
    { path: 'CONTRIBUTING.md', content: buildContributingMarkdown() },
    { path: 'MODEL_CARD_TEMPLATE.md', content: buildModelCardTemplateMarkdown() },
    { path: 'eval_benchmark.json', content: buildEvalBenchmarkJson() },
  ];

  if (scope === 'id' || scope === 'both') {
    for (const page of AI_DOC_PAGES) {
      const prefix = scope === 'both' ? 'docs/id' : 'docs';
      files.push({
        path: `${prefix}/${page.slug}.mdx`,
        content: renderPageToMdx(page, 'id'),
      });
    }
  }

  if (scope === 'en' || scope === 'both') {
    for (const page of AI_DOC_PAGES) {
      const prefix = scope === 'both' ? 'docs/en' : 'docs';
      files.push({
        path: `${prefix}/${page.slug}.mdx`,
        content: renderPageToMdx(page, 'en'),
      });
    }
  }

  return files;
}

export function buildAiDocsZip(scope: AiDocsExportScope): Uint8Array {
  return buildZipArchive(buildAiDocsBundleFiles(scope));
}

export function generatePrMarkdownTemplate(
  track: 'dataset-pr' | 'model-release',
  checkedIds: string[],
  lang: AiDocsLang
): string {
  const checkedSet = new Set(checkedIds);
  const items = AI_PR_CHECKLIST_ITEMS.filter((item) => item.track === track);

  const heading =
    track === 'dataset-pr'
      ? lang === 'id'
        ? '## Ringkasan Kontribusi Dataset UNUL (ChatML JSONL)'
        : '## UNUL Dataset Contribution Summary (ChatML JSONL)'
      : lang === 'id'
        ? '## Ringkasan Rilis Model UNUL-Coder (Hugging Face Hub)'
        : '## UNUL-Coder Model Release Summary (Hugging Face Hub)';

  const metaBlock =
    track === 'dataset-pr'
      ? lang === 'id'
        ? `- **Jumlah baris baru**: \`<isi jumlah baris>\`
- **Kategori dominan**: \`code-generation / translation / kiamat-debug / conceptual-qa\`
- **Versi compiler Enki**: \`enki-0.4\`
- **Tautan isu terkait**: \`#<nomor-issue>\``
        : `- **New rows added**: \`<row count>\`
- **Primary category**: \`code-generation / translation / kiamat-debug / conceptual-qa\`
- **Enki compiler version**: \`enki-0.4\`
- **Related issue**: \`#<issue-number>\``
      : lang === 'id'
        ? `- **Model dasar**: \`unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit\`
- **Artefak yang diunggah**: \`LoRA Adapter + GGUF Q4_K_M / Q5_K_M\`
- **GPU & durasi pelatihan**: \`Colab Pro L4 (24 GB) · ~42 menit\`
- **Skor Pass@1 Enki**: \`<isi skor>%\``
        : `- **Base model**: \`unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit\`
- **Uploaded artifacts**: \`LoRA Adapter + GGUF Q4_K_M / Q5_K_M\`
- **Training GPU & duration**: \`Colab Pro L4 (24 GB) · ~42 min\`
- **Enki Pass@1 score**: \`<score>%\``;

  const checklistTitle =
    lang === 'id' ? '### Checklist Verifikasi Kontributor' : '### Contributor Verification Checklist';

  const checklistLines = items.map(
    (item) => `- [${checkedSet.has(item.id) ? 'x' : ' '}] ${item.title[lang]}`
  );

  return [heading, '', metaBlock, '', checklistTitle, '', ...checklistLines, ''].join('\n');
}
