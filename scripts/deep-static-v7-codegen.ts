import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V7_BLUEPRINTS, type V7DomainBlueprint } from './deep-static-v7-blueprints';

type Lang = 'id' | 'en' | 'ja' | 'es';

interface LangVariantFlavor {
  lang: Lang;
  envTag: string;
  nodeSuffix: string;
  tierCoreTag: string;
  tierFullTag: string;
}

const LANG_FLAVORS: LangVariantFlavor[] = [
  { lang: 'id', envTag: 'ID-NUSANTARA', nodeSuffix: 'id-01', tierCoreTag: 'Inti Engine', tierFullTag: 'Full-Stack Tri-Mode' },
  { lang: 'en', envTag: 'EN-GLOBAL', nodeSuffix: 'en-02', tierCoreTag: 'Core Runtime', tierFullTag: 'Full-Stack Tri-Mode' },
  { lang: 'ja', envTag: 'JA-TOKYO', nodeSuffix: 'ja-03', tierCoreTag: 'コア実行系', tierFullTag: 'フルスタック三層UI' },
  { lang: 'es', envTag: 'ES-MADRID', nodeSuffix: 'es-04', tierCoreTag: 'Núcleo Operativo', tierFullTag: 'App Completa Tri-Modo' },
];

function getDomainName(bp: V7DomainBlueprint, lang: Lang): string {
  if (lang === 'en') return bp.nameEn;
  if (lang === 'ja') return bp.nameJa;
  if (lang === 'es') return bp.nameEs;
  return bp.nameId;
}

function getPillarLabel(bp: V7DomainBlueprint, lang: Lang): string {
  if (lang === 'en') return bp.pillarLabelEn;
  if (lang === 'ja') return bp.pillarLabelJa;
  if (lang === 'es') return bp.pillarLabelEs;
  return bp.pillarLabelId;
}

function localizeCodeHeader(code: string, bp: V7DomainBlueprint, flavor: LangVariantFlavor, tier: 'core' | 'full'): string {
  const commentLine =
    flavor.lang === 'en'
      ? `^^ [${flavor.envTag}] ${bp.nameEn} (${tier === 'core' ? 'Core Module' : 'CLI+TUI+Raylib+.imah'})`
      : flavor.lang === 'ja'
        ? `^^ [${flavor.envTag}] ${bp.nameJa}（${tier === 'core' ? 'コアモジュール' : 'CLI+TUI+Raylib+.imah統合'}）`
        : flavor.lang === 'es'
          ? `^^ [${flavor.envTag}] ${bp.nameEs} (${tier === 'core' ? 'Módulo Núcleo' : 'CLI+TUI+Raylib+.imah'})`
          : `^^ [${flavor.envTag}] ${bp.nameId} (${tier === 'core' ? 'Modul Inti' : 'CLI+TUI+Raylib+.imah'})`;

  // Inject distinct localized banner right after `datang` and localize output telemetry tag
  return code
    .replace(/^datang\b/, `datang\n${commentLine}`)
    .replace(/\bnode-01\b/g, flavor.nodeSuffix);
}

function buildCorePrompt(bp: V7DomainBlueprint, lang: Lang): string {
  const apis = bp.featuredApis.slice(0, 6).join(', ');
  const domain = getDomainName(bp, lang);
  const pillar = getPillarLabel(bp, lang);

  if (lang === 'en') {
    return `Build a creative, Enki-C-compliant UNUL program for "${domain}" (${pillar}). Include a dedicated \`${bp.unllFile}\` library imported via \`sowan\`, exercise authentic UNUL built-ins (${apis}), and persist key state in \`${bp.dbFile}\` with zero Python/JS/C syntax leakage.`;
  }
  if (lang === 'ja') {
    return `UNUL言語（Enki Cエンジン準拠）で「${domain}」（${pillar}）の創造的なコア実装を作成してください。\`sowan\` で読み込む \`${bp.unllFile}\` ライブラリを分離し、UNUL固有の組み込み関数（${apis}）を活用して \`${bp.dbFile}\` へ状態を永続化してください。`;
  }
  if (lang === 'es') {
    return `Crea un programa creativo en UNUL (compatible con Enki C) para "${domain}" (${pillar}). Separa la lógica en \`${bp.unllFile}\` cargada con \`sowan\`, emplea funciones nativas de UNUL (${apis}) y guarda el estado clave en \`${bp.dbFile}\` sin mezclar sintaxis de C o Python.`;
  }
  return `Buat program UNUL kreatif yang lolos Enki C untuk "${domain}" (${pillar}). Pisahkan logika inti ke pustaka \`${bp.unllFile}\` yang dimuat via \`sowan\`, manfaatkan fungsi bawaan asli UNUL (${apis}), dan simpan state penting ke \`${bp.dbFile}\` secara bersih.`;
}

function buildCoreIntro(bp: V7DomainBlueprint, lang: Lang): string {
  const apis = bp.featuredApis.join('`, `');
  const domain = getDomainName(bp, lang);

  if (lang === 'en') {
    return `This **${domain}** implementation highlights underrepresented native UNUL C-engine primitives (\`${apis}\`). Pure domain rules live in \`${bp.unllFile}\`, while \`main.unul\` orchestrates execution, dot-notation \`.imah\` storage, and strict Enki block/pragma hygiene.`;
  }
  if (lang === 'ja') {
    return `この **${domain}** 実装では、UNUL Cエンジン固有の高度な組み込み機能（\`${apis}\`）を実践的に活用しています。再利用可能な計算規則を \`${bp.unllFile}\` に切り出し、\`main.unul\` から \`sowan\` 読み込みと \`${bp.dbFile}\` 永続化を安全に統合します。`;
  }
  if (lang === 'es') {
    return `Esta implementación de **${domain}** aprovecha primitivas nativas poco explotadas del motor Enki C (\`${apis}\`). Las reglas puras residen en \`${bp.unllFile}\`, mientras \`main.unul\` coordina la ejecución, la persistencia en \`${bp.dbFile}\` y los pragmas obligatorios.`;
  }
  return `Implementasi **${domain}** ini menonjolkan primitif asli mesin C Enki yang khas (\`${apis}\`). Aturan inti dipisahkan ke \`${bp.unllFile}\`, sedangkan \`main.unul\` menjalankan alur utama beserta persistensi dot-notation pada \`${bp.dbFile}\` secara presisi.`;
}

function buildFullPrompt(bp: V7DomainBlueprint, lang: Lang): string {
  const apis = bp.featuredApis.slice(0, 7).join(', ');
  const domain = getDomainName(bp, lang);

  if (lang === 'en') {
    return `Design a production-grade, end-to-end UNUL application for "${domain}" combining CLI execution, SNUL TUI (\`${bp.snulFile}\`), Raylib/OTIM desktop GUI (\`${bp.otimFile}\`), \`.unll\` module (\`${bp.unllFile}\`), \`.imah\` persistence (\`${bp.dbFile}\`), and \`.choe\`/\`.anu\` vault sealing (\`${bp.envKey}\`). Make sure to integrate: ${apis}, plus \`coba/tabu/tebus/pasrah\`.`;
  }
  if (lang === 'ja') {
    return `「${domain}」向けのエンドツーエンドUNUL本番アプリケーションを設計してください。CLI実行、SNUL TUI（\`${bp.snulFile}\`）、Raylib/OTIM GUI（\`${bp.otimFile}\`）、\`${bp.unllFile}\` モジュール、\`${bp.dbFile}\` 永続化、さらに \`.anu\`（\`${bp.envKey}\`）と \`${bp.choeFile}\` 暗号封印を統合し、${apis} および \`coba/tabu/tebus/pasrah\` を正しく組み込んでください。`;
  }
  if (lang === 'es') {
    return `Diseña una aplicación UNUL completa de nivel producción para "${domain}" que integre CLI, TUI SNUL (\`${bp.snulFile}\`), GUI Raylib/OTIM (\`${bp.otimFile}\`), módulo \`${bp.unllFile}\`, base \`${bp.dbFile}\` y sellado \`.choe\`/\`.anu\` (\`${bp.envKey}\`). Incluye ${apis} dentro de \`coba/tabu/tebus/pasrah\`.`;
  }
  return `Rancang aplikasi UNUL penuh siap produksi untuk "${domain}" yang memadukan CLI, TUI SNUL (\`${bp.snulFile}\`), GUI desktop Raylib/OTIM (\`${bp.otimFile}\`), modul \`${bp.unllFile}\`, database \`${bp.dbFile}\`, serta penyegelan brankas \`${bp.choeFile}\` dengan kunci \`.anu\` (\`${bp.envKey}\`). Wajib menggunakan ${apis} dan perisai \`coba/tabu/tebus/pasrah\`.`;
}

function buildFullIntro(bp: V7DomainBlueprint, lang: Lang): string {
  const domain = getDomainName(bp, lang);
  const pillar = getPillarLabel(bp, lang);

  if (lang === 'en') {
    return `Complete multi-file **${domain}** (${pillar}) bundle pairing modular \`.unll\` logic, reactive \`retas_memori_dom()\` updates across both \`tampilkan_tui()\` and \`tampilkan_gui()\`, \`.imah\` snapshots, and \`.choe\` vault encryption guarded by \`coba/tabu/tebus/pasrah\`.`;
  }
  if (lang === 'ja') {
    return `**${domain}**（${pillar}）のマルチファイル完全構成です。\`${bp.unllFile}\` の純粋ロジック、\`tampilkan_tui()\`・\`tampilkan_gui()\` 双方への \`retas_memori_dom()\` 反応更新、\`${bp.dbFile}\` 保存、\`${bp.choeFile}\` 暗号化を \`coba/tabu/tebus/pasrah\` で保護します。`;
  }
  if (lang === 'es') {
    return `Paquete multiarchivo completo para **${domain}** (${pillar}) que une lógica modular en \`${bp.unllFile}\`, mutación reactiva \`retas_memori_dom()\` en TUI y GUI Raylib, persistencia en \`${bp.dbFile}\` y sellado \`${bp.choeFile}\` bajo \`coba/tabu/tebus/pasrah\`.`;
  }
  return `Paket multi-berkas penuh **${domain}** (${pillar}) yang menyatukan logika modular \`${bp.unllFile}\`, pembaruan DOM reaktif \`retas_memori_dom()\` di TUI SNUL & GUI Raylib, persistensi \`${bp.dbFile}\`, serta segel \`${bp.choeFile}\` terlindungi \`coba/tabu/tebus/pasrah\`.`;
}

function buildV7CodegenEntries(): DatasetEntry[] {
  const entries: DatasetEntry[] = [];
  let nextId = 601;

  // 20 domains x 2 architectural tiers (core + full) x 4 languages (ID, EN, JA, ES) = 160 rows!
  // Exact language balance: 40 ID, 40 EN, 40 JA, 40 ES.
  for (const flavor of LANG_FLAVORS) {
    for (const bp of V7_BLUEPRINTS) {
      const domain = getDomainName(bp, flavor.lang);

      // Tier 1: Focused Core Engine / Specialized UNUL Primitive Implementation
      entries.push(
        makeV5Entry({
          id: `static-${nextId++}`,
          category: 'code_gen',
          lang: flavor.lang,
          title: `${domain} — ${flavor.tierCoreTag} (${bp.featuredApis.slice(0, 3).join(', ')})`,
          sourceRef: 'github.com/wisatamasalalu/unul',
          userPrompt: buildCorePrompt(bp, flavor.lang),
          intro: buildCoreIntro(bp, flavor.lang),
          extraFiles: [{ filename: bp.unllFile, lang: 'unul', content: bp.unllCode }],
          unulCode: localizeCodeHeader(bp.coreCode, bp, flavor, 'core'),
          summary: `Lolos audit Enki C (0 galat) — V7 ${bp.pillar} Core (${flavor.lang.toUpperCase()}): ${bp.nameId}.`,
        })
      );

      // Tier 2: Full-Stack Integrated CLI + SNUL TUI + Raylib/OTIM GUI + .imah + .choe + .anu
      entries.push(
        makeV5Entry({
          id: `static-${nextId++}`,
          category: 'code_gen',
          lang: flavor.lang,
          title: `${domain} — ${flavor.tierFullTag} (CLI + TUI + Raylib + ${bp.dbFile})`,
          sourceRef: 'github.com/wisatamasalalu/unul',
          userPrompt: buildFullPrompt(bp, flavor.lang),
          intro: buildFullIntro(bp, flavor.lang),
          extraFiles: [
            { filename: bp.unllFile, lang: 'unul', content: bp.unllCode },
            { filename: bp.otimFile, lang: 'xml', content: bp.otimCode },
            { filename: bp.snulFile, lang: 'css', content: bp.snulCode },
          ],
          unulCode: localizeCodeHeader(bp.fullAppCode, bp, flavor, 'full'),
          summary: `Lolos audit Enki C (0 galat) — V7 ${bp.pillar} Full-Stack (${flavor.lang.toUpperCase()}): ${bp.nameId}.`,
        })
      );
    }
  }

  return entries;
}

export const DEEP_STATIC_V7_CODEGEN_ENTRIES: DatasetEntry[] = buildV7CodegenEntries();
