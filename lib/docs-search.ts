export type AspectRatioOption =
  | '1:1'
  | '2:3'
  | '3:2'
  | '3:4'
  | '4:3'
  | '9:16'
  | '16:9'
  | '21:9';

export interface AspectRatioMeta {
  value: AspectRatioOption;
  label: string;
  usage: string;
  width: number;
  height: number;
}

export const ASPECT_RATIO_SPECS: AspectRatioMeta[] = [
  { value: '1:1', label: '1:1', usage: 'Ikon proyek & avatar repo', width: 1024, height: 1024 },
  { value: '2:3', label: '2:3', usage: 'Poster arsitektur vertikal', width: 832, height: 1248 },
  { value: '3:2', label: '3:2', usage: 'Kartu artikel & preview blog', width: 1248, height: 832 },
  { value: '3:4', label: '3:4', usage: 'Sampul panduan cetak / PDF', width: 896, height: 1152 },
  { value: '4:3', label: '4:3', usage: 'Kartu fitur dokumentasi', width: 1152, height: 896 },
  { value: '9:16', label: '9:16', usage: 'Tampilan story / mobile demo', width: 768, height: 1344 },
  { value: '16:9', label: '16:9', usage: 'OpenGraph & hero dokumentasi', width: 1344, height: 768 },
  { value: '21:9', label: '21:9', usage: 'Banner ultrawide GitHub README', width: 1536, height: 640 },
];

export function isValidAspectRatio(value: string): value is AspectRatioOption {
  return ASPECT_RATIO_SPECS.some((spec) => spec.value === value);
}

export interface SearchableDocItem {
  slug: string;
  title: string;
  group: string;
  description: string;
  keywords: string[];
}

export function searchDocs<T extends SearchableDocItem>(docs: T[], rawQuery: string): T[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return docs;
  const terms = query.split(/\s+/).filter(Boolean);

  return docs
    .map((doc) => {
      const haystack = `${doc.title} ${doc.group} ${doc.description} ${doc.keywords.join(' ')} ${doc.slug}`.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (doc.title.toLowerCase().includes(term)) score += 6;
        if (doc.slug.toLowerCase().includes(term)) score += 4;
        if (doc.keywords.some((k) => k.toLowerCase().includes(term))) score += 4;
        if (doc.description.toLowerCase().includes(term)) score += 2;
        if (haystack.includes(term)) score += 1;
      }
      const allMatch = terms.every((term) => haystack.includes(term));
      return { doc, score: allMatch ? score : 0 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.doc);
}

export interface BuiltinFunctionSpec {
  name: string;
  category:
    | 'I/O & Interaktif'
    | 'Teks & Konversi'
    | 'Array & Memori'
    | 'Kripto & Rahasia'
    | 'Berkas & Biner'
    | 'Database Imah'
    | 'Jaringan & OS'
    | 'UI: OTIM, SNUL & Layar'
    | 'Konkurensi & Portal';
  signature: string;
  description: string;
  example: string;
  sourceFile: string;
}

export function filterBuiltinFunctions(
  items: BuiltinFunctionSpec[],
  category: string,
  query: string
): BuiltinFunctionSpec[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const catMatch = category === 'Semua' || item.category === category;
    if (!catMatch) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.signature.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export function generateMintlifyDocsJson(options: {
  name: string;
  primaryColor: string;
  githubRepo: string;
  groups: { group: string; pages: string[] }[];
}): string {
  const payload = {
    $schema: 'https://mintlify.com/docs.json',
    theme: 'mint',
    name: options.name,
    colors: {
      primary: options.primaryColor,
      light: '#10B981',
      dark: '#0D9373',
    },
    navigation: {
      tabs: [
        {
          tab: 'Dokumentasi',
          groups: options.groups,
        },
      ],
    },
    navbar: {
      links: [
        {
          label: 'GitHub',
          href: options.githubRepo,
        },
      ],
      primary: {
        type: 'button',
        label: 'Mulai Cepat',
        href: '/pendahuluan',
      },
    },
    footer: {
      socials: {
        github: options.githubRepo,
      },
    },
  };
  return JSON.stringify(payload, null, 2);
}
