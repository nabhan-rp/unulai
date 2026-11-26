import { generateMintlifyDocsJson } from './docs-search';
import { buildZipArchive } from './zip-builder';
import type { DocCallout, DocPage } from './unul-docs-data';

export interface MintlifyVirtualFile {
  path: string;
  category: 'config' | 'mdx' | 'deploy';
  content: string;
  sizeBytes: number;
}

function escapeYamlString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function renderMintlifyCallout(callout: DocCallout): string {
  const tagMap: Record<DocCallout['variant'], string> = {
    info: 'Info',
    tip: 'Tip',
    warning: 'Warning',
    danger: 'Warning',
  };
  const tag = tagMap[callout.variant];
  return `<${tag}>\n**${callout.title}**\n\n${callout.body}\n</${tag}>`;
}

function renderMarkdownTable(headers: string[], rows: string[][]): string {
  const escapeCell = (cell: string) => cell.replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const headerLine = `| ${headers.map(escapeCell).join(' | ')} |`;
  const sepLine = `| ${headers.map(() => ':---').join(' | ')} |`;
  const bodyLines = rows.map((row) => `| ${row.map(escapeCell).join(' | ')} |`);
  return [headerLine, sepLine, ...bodyLines].join('\n');
}

export function renderDocPageToMdx(page: DocPage): string {
  const lines: string[] = [
    '---',
    `title: "${escapeYamlString(page.title)}"`,
    `description: "${escapeYamlString(page.description)}"`,
    '---',
    '',
    page.lead,
    '',
  ];

  for (const section of page.sections) {
    lines.push(`## ${section.heading}`);
    lines.push('');

    for (const p of section.paragraphs) {
      lines.push(p);
      lines.push('');
    }

    if (section.bullets && section.bullets.length > 0) {
      for (const bullet of section.bullets) {
        lines.push(`- ${bullet}`);
      }
      lines.push('');
    }

    if (section.callout) {
      lines.push(renderMintlifyCallout(section.callout));
      lines.push('');
    }

    if (section.table) {
      lines.push(renderMarkdownTable(section.table.headers, section.table.rows));
      lines.push('');
    }

    if (section.codeTabs && section.codeTabs.length > 0) {
      if (section.codeTabs.length === 1) {
        const tab = section.codeTabs[0];
        const lang = tab.language || 'text';
        const titleAttr = tab.filename || tab.label;
        lines.push(`\`\`\`${lang} ${titleAttr}`);
        lines.push(tab.code);
        lines.push('```');
        lines.push('');
      } else {
        lines.push('<CodeGroup>');
        for (const tab of section.codeTabs) {
          const lang = tab.language || 'text';
          const titleAttr = tab.label;
          lines.push(`\`\`\`${lang} ${titleAttr}`);
          lines.push(tab.code);
          lines.push('```');
        }
        lines.push('</CodeGroup>');
        lines.push('');
      }
    }
  }

  if (page.sourceFiles.length > 0) {
    lines.push('---');
    lines.push('');
    lines.push(
      `<Note>Referensi kode sumber di [wisatamasalalu/unul](https://github.com/wisatamasalalu/unul): ${page.sourceFiles
        .map((f) => `\`${f}\``)
        .join(', ')}.</Note>`
    );
    lines.push('');
  }

  return lines.join('\n');
}

export interface BuildMintlifyPackageOptions {
  name: string;
  primaryColor: string;
  githubRepo: string;
  pages: DocPage[];
  groups: { title: string; slugs: string[] }[];
  readmeContent: string;
  githubWorkflowYaml: string;
  envExampleContent: string;
}

export function buildMintlifyPackage(options: BuildMintlifyPackageOptions): MintlifyVirtualFile[] {
  const encoder = new TextEncoder();
  const makeFile = (
    path: string,
    category: MintlifyVirtualFile['category'],
    content: string
  ): MintlifyVirtualFile => ({
    path,
    category,
    content,
    sizeBytes: encoder.encode(content).length,
  });

  const docsJson = generateMintlifyDocsJson({
    name: options.name || 'UNUL Docs',
    primaryColor: options.primaryColor || '#0D9373',
    githubRepo: options.githubRepo,
    groups: options.groups.map((g) => ({ group: g.title, pages: g.slugs })),
  });

  const files: MintlifyVirtualFile[] = [
    makeFile('docs.json', 'config', docsJson),
    makeFile('README.md', 'config', options.readmeContent),
    makeFile('.env.example', 'deploy', options.envExampleContent),
    makeFile('.github/workflows/deploy-docs.yml', 'deploy', options.githubWorkflowYaml),
  ];

  for (const page of options.pages) {
    const mdxContent = renderDocPageToMdx(page);
    files.push(makeFile(`${page.slug}.mdx`, 'mdx', mdxContent));
  }

  return files;
}

export function createMintlifyZipBytes(files: MintlifyVirtualFile[]): Uint8Array {
  return buildZipArchive(files.map((f) => ({ path: f.path, content: f.content })));
}
