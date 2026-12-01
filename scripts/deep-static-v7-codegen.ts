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

const CODE_STRING_L10N: Record<string, { en: string; ja: string; es: string }> = {
  '[TABU] Penyegelan progres Gua Enki tertahan.': {
    en: '[TABU] Sealing Gua Enki progress was deferred.',
    ja: '[TABU] グア・エンキ進行データの封印が保留されました。',
    es: '[TABU] El sellado del progreso de Gua Enki quedó retenido.',
  },
  '[TEBUS] Kanvas terminal & pegangan berkas ditutup rapi.': {
    en: '[TEBUS] Terminal canvas & file handles closed cleanly.',
    ja: '[TEBUS] 端末キャンバスとファイルハンドルを正常に閉じました。',
    es: '[TEBUS] Lienzo de terminal y descriptores cerrados limpiamente.',
  },
  '[TABU] Gagal membekukan snapshot bioma.': {
    en: '[TABU] Failed to freeze biome snapshot.',
    ja: '[TABU] 生態系スナップショットの保存に失敗しました。',
    es: '[TABU] Error al congelar la instantánea del bioma.',
  },
  '[TEBUS] Siklus Conway selesai bersih.': {
    en: '[TEBUS] Conway cycle completed cleanly.',
    ja: '[TEBUS] コンウェイ反復が正常終了しました。',
    es: '[TEBUS] Ciclo de Conway finalizado limpiamente.',
  },
  '[TABU] Penyimpanan proyek sequencer gagal.': {
    en: '[TABU] Saving sequencer project failed.',
    ja: '[TABU] シーケンサープロジェクトの保存に失敗しました。',
    es: '[TABU] Error al guardar el proyecto secuenciador.',
  },
  '[TEBUS] Kanal audio TUI dibebaskan.': {
    en: '[TEBUS] TUI audio channel released.',
    ja: '[TEBUS] TUI音声チャネルを解放しました。',
    es: '[TEBUS] Canal de audio TUI liberado.',
  },
  '[TABU] Penyimpanan papan skor menara gagal.': {
    en: '[TABU] Saving tower leaderboard failed.',
    ja: '[TABU] タワースコアボードの保存に失敗しました。',
    es: '[TABU] Error al guardar el marcador de torres.',
  },
  '[TEBUS] Arena simulasi boid dibersihkan.': {
    en: '[TEBUS] Boid simulation arena cleaned up.',
    ja: '[TEBUS] ボイドシミュレーション領域を解放しました。',
    es: '[TEBUS] Arena de simulación boid limpiada.',
  },
  '[TABU] Operasi biner steganografi gagal.': {
    en: '[TABU] Binary steganography operation failed.',
    ja: '[TABU] バイナリステガノグラフィ処理に失敗しました。',
    es: '[TABU] Error en la operación binaria de esteganografía.',
  },
  '[TEBUS] Buffer ENKI_BLOB dibersihkan dari RAM.': {
    en: '[TEBUS] ENKI_BLOB buffer cleared from RAM.',
    ja: '[TEBUS] ENKI_BLOBバッファをRAMから消去しました。',
    es: '[TEBUS] Búfer ENKI_BLOB limpiado de la RAM.',
  },
  '[TABU] Penyimpanan tabel cipher gagal.': {
    en: '[TABU] Saving cipher table failed.',
    ja: '[TABU] 暗号テーブルの保存に失敗しました。',
    es: '[TABU] Error al guardar la tabla de cifrado.',
  },
  '[TEBUS] Kunci sesi ASCII-Udang dihapus.': {
    en: '[TEBUS] ASCII-Udang session key wiped.',
    ja: '[TEBUS] ASCII・ウダン鍵を消去しました。',
    es: '[TEBUS] Clave de sesión ASCII-Udang borrada.',
  },
  'Masukkan PIN operator: ': {
    en: 'Enter operator PIN: ',
    ja: 'オペレーターPINを入力してください: ',
    es: 'Ingrese el PIN del operador: ',
  },
  'PIN Zero-Disk: ': {
    en: 'Zero-Disk PIN: ',
    ja: 'ゼロディスクPIN: ',
    es: 'PIN sin disco: ',
  },
  '[TABU] Pencatatan audit token terhenti.': {
    en: '[TABU] Token audit logging halted.',
    ja: '[TABU] トークン監査記録が中断されました。',
    es: '[TABU] Registro de auditoría de token detenido.',
  },
  '[TEBUS] Memori PIN Zero-Disk disapu bersih.': {
    en: '[TEBUS] Zero-Disk PIN memory scrubbed clean.',
    ja: '[TEBUS] ゼロディスクPINメモリを消去しました。',
    es: '[TEBUS] Memoria del PIN sin disco borrada.',
  },
  'Frasa verifikasi forensik: ': {
    en: 'Forensic verification phrase: ',
    ja: 'フォレンジック検証フレーズ: ',
    es: 'Frase de verificación forense: ',
  },
  'Kode petugas forensik: ': {
    en: 'Forensic officer code: ',
    ja: 'フォレンジック担当者コード: ',
    es: 'Código del oficial forense: ',
  },
  '[TABU] Proses segel/dekripsi berkas .choe gagal.': {
    en: '[TABU] .choe vault seal/decrypt failed.',
    ja: '[TABU] .choe金庫の封印・復号に失敗しました。',
    es: '[TABU] Error al sellar o descifrar el archivo .choe.',
  },
  '[TEBUS] Audit forensik .choe ditutup dengan aman.': {
    en: '[TEBUS] .choe forensic audit closed safely.',
    ja: '[TEBUS] .choeフォレンジック監査を安全に終了しました。',
    es: '[TEBUS] Auditoría forense .choe cerrada con seguridad.',
  },
  '[TABU] Gagal menjalankan round-trip .choe.': {
    en: '[TABU] Failed to run .choe round-trip.',
    ja: '[TABU] .choe往復検証の実行に失敗しました。',
    es: '[TABU] Error al ejecutar el ciclo completo .choe.',
  },
  '[TEBUS] Berkas sementara forensik disegel ulang.': {
    en: '[TEBUS] Temporary forensic artifact resealed.',
    ja: '[TEBUS] 一時フォレンジック成果物を再封印しました。',
    es: '[TEBUS] Artefacto forense temporal resellado.',
  },
  '[TABU] Audit POSIX gagal menyegel laporan.': {
    en: '[TABU] POSIX audit failed to seal report.',
    ja: '[TABU] POSIX監査レポートの封印に失敗しました。',
    es: '[TABU] Error al sellar el informe de auditoría POSIX.',
  },
  '[TEBUS] Subproses OS selesai tanpa yatim.': {
    en: '[TEBUS] OS subprocess finished with zero orphans.',
    ja: '[TEBUS] OSサブプロセスが孤児なしで終了しました。',
    es: '[TEBUS] Subproceso del SO finalizado sin huérfanos.',
  },
  '[DLQ] Gagal menghubungi endpoint, masuk antrean .imah.': {
    en: '[DLQ] Endpoint unreachable, queued into .imah DLQ.',
    ja: '[DLQ] エンドポイント接続不可のため .imah キューへ退避しました。',
    es: '[DLQ] Endpoint inaccesible, encolado en .imah.',
  },
  '[TABU] Sinkronisasi HTTP setor() tertahan; DLQ tetap aman.': {
    en: '[TABU] HTTP setor() sync deferred; DLQ remains intact.',
    ja: '[TABU] HTTP setor() 同期が保留されました（DLQは安全）。',
    es: '[TABU] Sincronización HTTP setor() diferida; DLQ intacta.',
  },
  '[TEBUS] Koneksi libcurl ditutup rapi.': {
    en: '[TEBUS] libcurl connection closed cleanly.',
    ja: '[TEBUS] libcurl接続を正常に閉じました。',
    es: '[TEBUS] Conexión libcurl cerrada limpiamente.',
  },
  '[TABU] Backup atau verifikasi .choe gagal.': {
    en: '[TABU] Backup or .choe verification failed.',
    ja: '[TABU] バックアップまたは .choe 検証に失敗しました。',
    es: '[TABU] Error en el respaldo o verificación .choe.',
  },
  '[TEBUS] Portal backup ditutup bersih.': {
    en: '[TEBUS] Backup portal closed cleanly.',
    ja: '[TEBUS] バックアップポータルを正常に閉じました。',
    es: '[TEBUS] Portal de respaldo cerrado limpiamente.',
  },
  '[TABU] Rotasi sertifikat TLS tertahan.': {
    en: '[TABU] TLS certificate rotation deferred.',
    ja: '[TABU] TLS証明書ローテーションが保留されました。',
    es: '[TABU] Rotación de certificado TLS retenida.',
  },
  '[TEBUS] Berkas kunci sementara dibersihkan.': {
    en: '[TEBUS] Temporary key artifacts cleaned up.',
    ja: '[TEBUS] 一時鍵アーティファクトを削除しました。',
    es: '[TEBUS] Artefactos temporales de clave limpiados.',
  },
  '[TABU] Gagal menyimpan status gateway.': {
    en: '[TABU] Failed to persist gateway status.',
    ja: '[TABU] ゲートウェイ状態の保存に失敗しました。',
    es: '[TABU] Error al guardar el estado del gateway.',
  },
  '[TEBUS] Siklus rate-limiter selesai.': {
    en: '[TEBUS] Rate-limiter cycle finished.',
    ja: '[TEBUS] レート制限サイクルが完了しました。',
    es: '[TEBUS] Ciclo del limitador completado.',
  },
  'Masukkan rumus diskon UNUL: ': {
    en: 'Enter UNUL discount formula: ',
    ja: 'UNUL割引計算式を入力してください: ',
    es: 'Ingrese la fórmula de descuento UNUL: ',
  },
  '[SANDBOX] Ekspresi ditolak demi keamanan.': {
    en: '[SANDBOX] Expression rejected by security policy.',
    ja: '[SANDBOX] セキュリティ規則により式を拒否しました。',
    es: '[SANDBOX] Expresión rechazada por seguridad.',
  },
  '[TABU] Kiamat saat evaluasi dinamis tertangkap.': {
    en: '[TABU] Runtime fault during dynamic evaluation caught.',
    ja: '[TABU] 動的評価中の実行時例外を捕捉しました。',
    es: '[TABU] Fallo capturado durante la evaluación dinámica.',
  },
  '[TEBUS] Konteks REPL selesai dibersihkan.': {
    en: '[TEBUS] REPL evaluation context cleaned up.',
    ja: '[TEBUS] REPL評価コンテキストを解放しました。',
    es: '[TEBUS] Contexto REPL limpiado.',
  },
  '[TABU] Kegagalan evaluasi aturan dinamis.': {
    en: '[TABU] Dynamic rule evaluation error caught.',
    ja: '[TABU] 動的ルール評価エラーを捕捉しました。',
    es: '[TABU] Error en la evaluación de reglas dinámicas.',
  },
  '[TEBUS] Sandbox evaluasi ditutup aman.': {
    en: '[TEBUS] Evaluation sandbox closed safely.',
    ja: '[TEBUS] 評価サンドボックスを安全に終了しました。',
    es: '[TEBUS] Sandbox de evaluación cerrado con seguridad.',
  },
  '[TABU] Penyimpanan hasil ETL gagal.': {
    en: '[TABU] Saving ETL stream output failed.',
    ja: '[TABU] ETLストリーム結果の保存に失敗しました。',
    es: '[TABU] Error al guardar la salida ETL.',
  },
  '[TEBUS] Pipa stdin ditutup bersih.': {
    en: '[TEBUS] Stdin pipe closed cleanly.',
    ja: '[TEBUS] 標準入力パイプを正常に閉じました。',
    es: '[TEBUS] Tubería stdin cerrada limpiamente.',
  },
  '[TABU] Gagal merender berkas konfigurasi.': {
    en: '[TABU] Failed to render configuration artifact.',
    ja: '[TABU] 設定ファイルのレンダリングに失敗しました。',
    es: '[TABU] Error al renderizar la configuración.',
  },
  '[TEBUS] Berkas template ditutup aman.': {
    en: '[TEBUS] Template resource closed safely.',
    ja: '[TEBUS] テンプレートリソースを安全に閉じました。',
    es: '[TEBUS] Recurso de plantilla cerrado con seguridad.',
  },
  '[TABU] Penyimpanan laporan profiler tertahan.': {
    en: '[TABU] Profiler report persistence deferred.',
    ja: '[TABU] プロファイラレポートの保存が保留されました。',
    es: '[TABU] Persistencia del informe del perfilador diferida.',
  },
  '[TEBUS] Sesi inspeksi debug() selesai.': {
    en: '[TEBUS] debug() inspection session finished.',
    ja: '[TEBUS] debug() 検査セッションを終了しました。',
    es: '[TEBUS] Sesión de inspección debug() finalizada.',
  },
  '[TABU] Penyimpanan jadwal anti-overflow gagal.': {
    en: '[TABU] Saving anti-overflow schedule failed.',
    ja: '[TABU] オーバーフロー対策スケジュールの保存に失敗しました。',
    es: '[TABU] Error al guardar la programación anti-desborde.',
  },
  '[TEBUS] Timer deterministik siap migrasi LLVM nanosleep.': {
    en: '[TEBUS] Deterministic timer ready for LLVM nanosleep.',
    ja: '[TEBUS] 決定論的タイマーはLLVM nanosleep移行準備完了。',
    es: '[TEBUS] Temporizador determinista listo para LLVM nanosleep.',
  },
  '[TABU] Audit arena memori gagal disimpan.': {
    en: '[TABU] Memory arena audit failed to save.',
    ja: '[TABU] メモリアリーナ監査の保存に失敗しました。',
    es: '[TABU] Error al guardar la auditoría de arena.',
  },
  '[TEBUS] Batas stack 4 KB & Arena 5 MB terjaga.': {
    en: '[TEBUS] 4 KB stack & 5 MB arena bounds preserved.',
    ja: '[TEBUS] 4KBスタックと5MBアリーナ境界を維持しました。',
    es: '[TEBUS] Límites de pila 4 KB y arena 5 MB preservados.',
  },
  '[TABU] Pelanggaran isolasi memori tertahan.': {
    en: '[TABU] Memory isolation fault intercepted.',
    ja: '[TABU] メモリ隔離違反を捕捉しました。',
    es: '[TABU] Violación de aislamiento interceptada.',
  },
  '[TEBUS] Seluruh sumber daya sementara dibebaskan tanpa bocor.': {
    en: '[TEBUS] All temporary resources released without leaks.',
    ja: '[TEBUS] すべての一時リソースをリークなく解放しました。',
    es: '[TEBUS] Recursos temporales liberados sin fugas.',
  },
  '[TABU] Gagal menyalin objek secara terisolasi.': {
    en: '[TABU] Failed to clone object in isolation.',
    ja: '[TABU] 隔離オブジェクトの複製に失敗しました。',
    es: '[TABU] Error al clonar el objeto de forma aislada.',
  },
  '[TEBUS] Pembersihan deterministik selesai (siap ARC/LLVM).': {
    en: '[TEBUS] Deterministic cleanup done (ARC/LLVM ready).',
    ja: '[TEBUS] 決定論的クリーンアップ完了（ARC/LLVM対応）。',
    es: '[TEBUS] Limpieza determinista lista (ARC/LLVM).',
  },
  '[TABU] Pengujian diferensial gagal menulis arsip.': {
    en: '[TABU] Differential test failed to write archive.',
    ja: '[TABU] 差分テスト結果アーカイブの書込に失敗しました。',
    es: '[TABU] Error al escribir el archivo diferencial.',
  },
  '[TEBUS] Harness differential Enki C vs LLVM selesai.': {
    en: '[TEBUS] Enki C vs LLVM differential harness finished.',
    ja: '[TEBUS] Enki C対LLVM差分ハーネスが完了しました。',
    es: '[TEBUS] Arnés diferencial Enki C vs LLVM finalizado.',
  },
};

function localizeCodeHeader(code: string, bp: V7DomainBlueprint, flavor: LangVariantFlavor, tier: 'core' | 'full'): string {
  const commentLine =
    flavor.lang === 'en'
      ? `^^ [${flavor.envTag}] ${bp.nameEn} (${tier === 'core' ? 'Core Module' : 'CLI+TUI+Raylib+.imah'})`
      : flavor.lang === 'ja'
        ? `^^ [${flavor.envTag}] ${bp.nameJa}（${tier === 'core' ? 'コアモジュール' : 'CLI+TUI+Raylib+.imah統合'}）`
        : flavor.lang === 'es'
          ? `^^ [${flavor.envTag}] ${bp.nameEs} (${tier === 'core' ? 'Módulo Núcleo' : 'CLI+TUI+Raylib+.imah'})`
          : `^^ [${flavor.envTag}] ${bp.nameId} (${tier === 'core' ? 'Modul Inti' : 'CLI+TUI+Raylib+.imah'})`;

  let out = code
    .replace(/^datang\b/, `datang\n${commentLine}`)
    .replace(/\bnode-01\b/g, flavor.nodeSuffix);

  if (flavor.lang !== 'id') {
    const targetLang = flavor.lang;
    for (const [idMsg, translated] of Object.entries(CODE_STRING_L10N)) {
      if (out.includes(idMsg)) {
        out = out.split(idMsg).join(translated[targetLang]);
      }
    }
  }

  return out;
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
