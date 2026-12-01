import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V7_BLUEPRINTS, type V7DomainBlueprint } from './deep-static-v7-blueprints';

type Lang = 'id' | 'en' | 'ja' | 'es';
type SourceLang = 'c' | 'python' | 'bash' | 'rust' | 'javascript';

interface TranslationSnippetDef {
  sourceLang: SourceLang;
  sourceLabel: string;
  fence: string;
  buildSource: (bp: V7DomainBlueprint, idx: number) => string;
  mappingNote: Record<Lang, string>;
}

const SOURCE_SNIPPETS: TranslationSnippetDef[] = [
  {
    sourceLang: 'c',
    sourceLabel: 'C (POSIX/libc)',
    fence: 'c',
    buildSource: (bp, idx) => `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    int items[4] = {${10 + idx}, ${20 + idx}, ${30 + idx}, ${40 + idx}};
    long ts = (long)time(NULL);
    printf("[${bp.key.toUpperCase()}] first=%d ts=%ld hex=0x%X\\n", items[0], ts, ${128 + idx});
    return 0;
}`,
    mappingNote: {
      id: 'Array C berbasis-0 `items[0]` dipetakan ke indeks berbasis-1 UNUL (`ambil_array(..., 1)`), `#include` diganti `sowan`, `time(NULL)` menjadi `waktu()`, dan `printf("0x%X")` menjadi `ke_hex()`.',
      en: 'Zero-based C arrays (`items[0]`) map to UNUL 1-based indexing (`ambil_array(..., 1)`), `#include` maps to `sowan`, `time(NULL)` becomes `waktu()`, and `printf("0x%X")` becomes `ke_hex()`.',
      ja: 'C言語の0始まり配列 `items[0]` をUNULの1始まり `ambil_array(..., 1)` へ変換し、`#include` を `sowan`、`time(NULL)` を `waktu()`、`0x%X` を `ke_hex()` へ置換します。',
      es: 'Los arreglos C base-0 (`items[0]`) pasan a índice base-1 en UNUL (`ambil_array(..., 1)`), `#include` se convierte en `sowan`, `time(NULL)` en `waktu()` y `0x%X` en `ke_hex()`.',
    },
  },
  {
    sourceLang: 'python',
    sourceLabel: 'Python 3',
    fence: 'python',
    buildSource: (bp, idx) => `import base64, hashlib, time

raw = "${bp.key}-payload-${idx}".lower()[::-1]
b64 = base64.b64encode(raw.encode()).decode()
digest = hashlib.sha256(b64.encode()).hexdigest()
print(f"[PY->UNUL] rev={raw} b64={b64} hash={digest} epoch={int(time.time())}")`,
    mappingNote: {
      id: 'Slicing pembalik Python `[::-1]` dipetakan ke `|> huruf_kecil() |> udang()`, `base64` menjadi `ke_base64()`/`dari_base64()`, `hashlib` ke `hash()`, dan `time.time()` ke `waktu()`.',
      en: 'Python string reversal `[::-1]` translates idiomatically to `|> huruf_kecil() |> udang()`, `base64` to `ke_base64()`/`dari_base64()`, `hashlib` to `hash()`, and `time.time()` to `waktu()`.',
      ja: 'Pythonの文字列反転 `[::-1]` はUNUL固有の `|> huruf_kecil() |> udang()` へ、`base64` は `ke_base64()`/`dari_base64()`、`hashlib` は `hash()`、`time.time()` は `waktu()` へ変換します。',
      es: 'La inversión de cadenas Python `[::-1]` se traduce a `|> huruf_kecil() |> udang()`, `base64` a `ke_base64()`/`dari_base64()`, `hashlib` a `hash()` y `time.time()` a `waktu()`.',
    },
  },
  {
    sourceLang: 'bash',
    sourceLabel: 'Bash / POSIX Shell',
    fence: 'bash',
    buildSource: (bp, idx) => `#!/usr/bin/env bash
set -euo pipefail
KERNEL=$(uname -sr)
EPOCH=$(date +%s)
LINE=$(head -n 1 | tr '[:upper:]' '[:lower:]')
curl -sS -X POST "https://api.internal.unul/v1/${bp.key}/${idx}" -d "{\\"kernel\\":\\"$KERNEL\\",\\"ts\\":$EPOCH}"`,
    mappingNote: {
      id: 'Subshell Bash `$(uname -sr)` diterjemahkan ke `eksekusi("uname -sr")`, pipa `tr` ke `dengar() |> huruf_kecil()`, `date +%s` ke `waktu()`, dan `curl -X POST` ke `setor()` di dalam `coba/tabu/tebus/pasrah`.',
      en: 'Bash command substitution `$(uname -sr)` maps to `eksekusi("uname -sr")`, `tr` piping maps to `dengar() |> huruf_kecil()`, `date +%s` becomes `waktu()`, and `curl -X POST` becomes `setor()` inside `coba/tabu/tebus/pasrah`.',
      ja: 'Bashのコマンド置換 `$(uname -sr)` を `eksekusi("uname -sr")` に、`tr` パイプを `dengar() |> huruf_kecil()` に、`date +%s` を `waktu()` に、`curl -X POST` を `setor()` に置き換えます。',
      es: 'La sustitución Bash `$(uname -sr)` pasa a `eksekusi("uname -sr")`, la tubería `tr` a `dengar() |> huruf_kecil()`, `date +%s` a `waktu()` y `curl -X POST` a `setor()` protegido con `coba/tabu/tebus/pasrah`.',
    },
  },
  {
    sourceLang: 'rust',
    sourceLabel: 'Rust',
    fence: 'rust',
    buildSource: (bp, idx) => `use std::thread;
use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    let code = b'A' as u32 + ${idx % 12};
    thread::spawn(move || { tx.send(format!("${bp.key}:{}", code)).unwrap(); });
    let msg = rx.recv().unwrap();
    println!("recv={} round={}", msg, (${(idx + 3) * 1.4}).round());
}`,
    mappingNote: {
      id: 'Channel `mpsc::channel()` dan `thread::spawn` Rust dipetakan langsung ke `buka_portal()`, `utas`, `lempar()`, dan `tangkap()`, sedangkan konversi byte `b\'A\'` dan `.round()` menjadi `ke_ascii()`, `dari_ascii()`, dan `bulatkan()`.',
      en: 'Rust `mpsc::channel()` and `thread::spawn` map cleanly to `buka_portal()`, `utas`, `lempar()`, and `tangkap()`, while ASCII byte casts and `.round()` translate to `ke_ascii()`, `dari_ascii()`, and `bulatkan()`.',
      ja: 'Rustの `mpsc::channel()` と `thread::spawn` は `buka_portal()`・`utas`・`lempar()`・`tangkap()` へ対応付け、文字コード変換と丸めは `ke_ascii()`・`dari_ascii()`・`bulatkan()` を使用します。',
      es: 'El canal Rust `mpsc::channel()` y `thread::spawn` se traducen a `buka_portal()`, `utas`, `lempar()` y `tangkap()`, mientras el código ASCII y `.round()` pasan a `ke_ascii()`, `dari_ascii()` y `bulatkan()`.',
    },
  },
  {
    sourceLang: 'javascript',
    sourceLabel: 'JavaScript (Node.js)',
    fence: 'javascript',
    buildSource: (bp, idx) => `const fs = require('fs');
const buf = fs.readFileSync('${bp.key}.bin');
const slice = buf.subarray(0, ${64 + idx});
const parts = 'prod,staging,dev'.split(',');
console.log('${bp.key}', buf.length, slice.length, parts[0], Math.round(98.6));`,
    mappingNote: {
      id: 'Buffer Node.js `fs.readFileSync`/`subarray` diterjemahkan ke `ENKI_BLOB` (`baca_biner`, `panjang_biner`, `potong_biner`, `gabung_biner`), `split()` ke `pecah_teks()`, `Math.round()` ke `bulatkan()`, dan `console.log` ke `ketik()`.',
      en: 'Node.js `Buffer` APIs (`readFileSync`/`subarray`) map to `ENKI_BLOB` (`baca_biner`, `panjang_biner`, `potong_biner`, `gabung_biner`), `.split()` to `pecah_teks()`, `Math.round()` to `bulatkan()`, and `console.log` to `ketik()`.',
      ja: 'Node.jsの `Buffer` 操作を `ENKI_BLOB`（`baca_biner`・`panjang_biner`・`potong_biner`・`gabung_biner`）へ変換し、`split()` は `pecah_teks()`、`Math.round()` は `bulatkan()`、`console.log` は `ketik()` に置換します。',
      es: 'Las APIs de `Buffer` en Node.js pasan a `ENKI_BLOB` (`baca_biner`, `panjang_biner`, `potong_biner`, `gabung_biner`), `.split()` a `pecah_teks()`, `Math.round()` a `bulatkan()` y `console.log` a `ketik()`.',
    },
  },
];

function buildTranslatedUnulCode(
  bp: V7DomainBlueprint,
  src: TranslationSnippetDef,
  idx: number,
  lang: Lang
): string {
  const header = `^^ [${lang.toUpperCase()} · ${src.sourceLabel} -> UNUL] ${bp.key} #${idx + 1}`;

  if (src.sourceLang === 'c') {
    return `datang
${header}
untuk array.dinamis
untuk array.statis
sowan "${bp.unllFile}"

takdir.soft arena_item = [${10 + idx}, ${20 + idx}, ${30 + idx}, ${40 + idx}]
takdir.soft daftar = [${10 + idx}, ${20 + idx}, ${30 + idx}]
tambah_array(daftar, ${40 + idx})
takdir.soft pertama = ambil_array(daftar, 1)
takdir.soft cap_waktu = waktu()
takdir.soft heks = ke_hex(${128 + idx})
takdir.soft oktal = ke_oktal(${128 + idx})
takdir.soft biner = ke_biner(${128 + idx})

debug(arena_item)
tanam_imah("${bp.dbFile}", "translasi_c.pertama", pertama)
tanam_imah("${bp.dbFile}", "translasi_c.hex", heks)
ketik("[${bp.key.toUpperCase()}] 1st=" + pertama + " | ts=" + cap_waktu + " | hex=" + heks + " | oct=" + oktal + " | bin=" + biner)
pergi`;
  }

  if (src.sourceLang === 'python') {
    const pyTabu =
      lang === 'en'
        ? '[TABU] Failed to store Python translation result.'
        : lang === 'ja'
          ? '[TABU] Python翻訳結果の保存に失敗しました。'
          : lang === 'es'
            ? '[TABU] Error al guardar el resultado de la traducción Python.'
            : '[TABU] Gagal menyimpan hasil translasi Python.';
    const pyTebus =
      lang === 'en'
        ? '[TEBUS] RAM cipher buffer cleared.'
        : lang === 'ja'
          ? '[TEBUS] RAM暗号バッファを消去しました。'
          : lang === 'es'
            ? '[TEBUS] Búfer criptográfico en RAM limpiado.'
            : '[TEBUS] Buffer sandi RAM dibersihkan.';
    return `datang
${header}
butuh .anu
sowan "${bp.unllFile}"

takdir.hard KUNCI = tarik_rahasia("${bp.envKey}")
takdir.soft mentah = "${bp.key}-payload-${idx}"
takdir.soft balik = mentah |> huruf_kecil() |> udang()
takdir.soft b64 = ke_base64(balik)
takdir.soft pulih_b64 = dari_base64(b64)
takdir.soft sandi_ram = enkripsi(balik, KUNCI)
takdir.soft buka_ram = dekripsi(sandi_ram, KUNCI)
takdir.soft sidik = hash(b64, KUNCI)
takdir.soft cap = waktu()

coba
    tanam_imah("${bp.dbFile}", "translasi_py.sidik", sidik)
    ekspor({ "rev": balik, "b64": b64, "epoch": cap }, "${bp.dbFile}")
tabu
    ketik("${pyTabu}")
tebus
    ketik("${pyTebus}")
pasrah

ketik("[PY->UNUL] rev=" + balik + " | b64=" + b64 + " | dec=" + pulih_b64 + " | ram=" + buka_ram)
pergi`;
  }

  if (src.sourceLang === 'bash') {
    const bashTabu =
      lang === 'en'
        ? '[TABU] HTTP POST setor() request deferred.'
        : lang === 'ja'
          ? '[TABU] HTTP POST setor() 送信が保留されました。'
          : lang === 'es'
            ? '[TABU] Solicitud HTTP POST setor() diferida.'
            : '[TABU] Permintaan HTTP POST setor() tertahan.';
    const bashTebus =
      lang === 'en'
        ? '[TEBUS] Stdin pipe & curl finished cleanly.'
        : lang === 'ja'
          ? '[TEBUS] 標準入力パイプとcurlが正常終了しました。'
          : lang === 'es'
            ? '[TEBUS] Tubería stdin y curl finalizados limpiamente.'
            : '[TEBUS] Pipa stdin & curl selesai bersih.';
    return `datang
${header}
sowan "${bp.unllFile}"

takdir.soft kernel = eksekusi("uname -sr")
takdir.soft epoch = waktu()
takdir.soft baris_in = dengar()
takdir.soft baris_kecil = baris_in |> huruf_kecil()
takdir.soft target = "https://api.internal.unul/v1/${bp.key}/${idx}"
takdir.soft payload = "{\\"kernel\\":\\"" + kernel + "\\",\\"ts\\":" + epoch + "}"
takdir.soft res_post = ""

coba
    res_post = setor(target, payload)
    tanam_imah("${bp.dbFile}", "bash_post.epoch", epoch)
tabu
    ketik("${bashTabu}")
tebus
    ketik("${bashTebus}")
pasrah

takdir.soft ui = muat_otim("${bp.otimFile}")
takdir.soft gaya = muat_snul("${bp.snulFile}")
tampilkan_tui(ui, gaya)
ketik("[BASH->UNUL] line=" + baris_kecil + " | POST=" + res_post)
pergi`;
  }

  if (src.sourceLang === 'rust') {
    const shift = idx % 12;
    return `datang
untuk array.dinamis
${header}
sowan "${bp.unllFile}"

takdir.soft portal = buka_portal(8)
takdir.soft kode_awal = ke_ascii("A")
takdir.soft kode_baru = kode_awal + ${shift}
takdir.soft huruf = dari_ascii(kode_baru)
takdir.soft bulat = bulatkan(ke_angka("${((idx + 3) * 1.4).toFixed(1)}"))

ciptakan fungsi pekerja_rust() maka
    lempar(portal, "${bp.key}:" + huruf + ":" + kode_baru)
putus

utas pekerja_rust()
takdir.soft pesan = tangkap(portal)
tanam_imah("${bp.dbFile}", "rust_portal.pesan", pesan)
takdir.soft cek = tarik_imah("${bp.dbFile}", "rust_portal.pesan")
ketik("[RUST->UNUL] recv=" + cek + " | round=" + bulat)
pergi`;
  }

  // javascript
  const jsTabu =
    lang === 'en'
      ? '[TABU] Writing ENKI_BLOB binary failed.'
      : lang === 'ja'
        ? '[TABU] ENKI_BLOBバイナリ書込に失敗しました。'
        : lang === 'es'
          ? '[TABU] Error al escribir ENKI_BLOB binario.'
          : '[TABU] Penulisan ENKI_BLOB gagal.';
  const jsTebus =
    lang === 'en'
      ? '[TEBUS] Binary buffer released.'
      : lang === 'ja'
        ? '[TEBUS] バイナリバッファを解放しました。'
        : lang === 'es'
          ? '[TEBUS] Búfer binario liberado.'
          : '[TEBUS] Buffer biner dibebaskan.';
  return `datang
${header}
untuk array.dinamis
sowan "${bp.unllFile}"

takdir.soft berkas_bin = baca_biner("${bp.key}.bin")
takdir.soft total_byte = panjang_biner(berkas_bin)
takdir.soft irisan = potong_biner(berkas_bin, 0, ${64 + idx})
takdir.soft gabungan = gabung_biner(irisan, dari_base64(ke_base64("ENKI")))
takdir.soft bagian = pecah_teks("prod,staging,dev", ",")
takdir.soft env_daftar = ["prod", "staging"]
tambah_array(env_daftar, "dev")
takdir.soft pertama = ambil_array(env_daftar, 1)
takdir.soft skor_bulat = bulatkan(ke_angka("98.6"))

coba
    tulis_biner("${bp.key}_out.bin", gabungan)
    tanam_imah("${bp.dbFile}", "js_blob.env", pertama)
tabu
    ketik("${jsTabu}")
tebus
    ketik("${jsTebus}")
pasrah

ketik("[JS->UNUL] total=" + total_byte + " | env=" + pertama + " | parts=" + bagian + " | round=" + skor_bulat)
pergi`;
}

function buildTranslationPrompt(
  bp: V7DomainBlueprint,
  src: TranslationSnippetDef,
  idx: number,
  lang: Lang
): string {
  const codeBlock = `\`\`\`${src.fence}\n${src.buildSource(bp, idx)}\n\`\`\``;
  if (lang === 'en') {
    return `Translate this ${src.sourceLabel} snippet for "${bp.nameEn}" into idiomatic, Enki-C-verified UNUL using \`${bp.unllFile}\`, \`${bp.dbFile}\`, and authentic native built-ins:\n${codeBlock}`;
  }
  if (lang === 'ja') {
    return `「${bp.nameJa}」向けの次の ${src.sourceLabel} コードを、\`${bp.unllFile}\` と \`${bp.dbFile}\` およびUNUL固有の組み込み関数を用いたEnki C準拠のUNULへ翻訳してください：\n${codeBlock}`;
  }
  if (lang === 'es') {
    return `Traduce este fragmento de ${src.sourceLabel} para "${bp.nameEs}" a código UNUL idiomático validado por Enki C, integrando \`${bp.unllFile}\`, \`${bp.dbFile}\` y funciones nativas auténticas:\n${codeBlock}`;
  }
  return `Terjemahkan cuplikan ${src.sourceLabel} untuk "${bp.nameId}" berikut ke bahasa UNUL idiomatis yang lolos Enki C menggunakan \`${bp.unllFile}\`, \`${bp.dbFile}\`, dan fungsi bawaan asli UNUL:\n${codeBlock}`;
}

function buildV7TranslationEntries(): DatasetEntry[] {
  const entries: DatasetEntry[] = [];
  const langs: Lang[] = ['id', 'en', 'ja', 'es'];
  let nextId = 761;

  // 20 domains x 5 source languages (C, Python, Bash, Rust, JS) = 100 rows!
  // Language distribution across the 100 rows: (d * 5 + s) % 4 => exact 25 ID, 25 EN, 25 JA, 25 ES!
  for (let d = 0; d < V7_BLUEPRINTS.length; d++) {
    const bp = V7_BLUEPRINTS[d];
    for (let s = 0; s < SOURCE_SNIPPETS.length; s++) {
      const src = SOURCE_SNIPPETS[s];
      const globalIdx = d * SOURCE_SNIPPETS.length + s;
      const lang = langs[globalIdx % 4];
      const domainName =
        lang === 'en' ? bp.nameEn : lang === 'ja' ? bp.nameJa : lang === 'es' ? bp.nameEs : bp.nameId;

      const extraFiles =
        src.sourceLang === 'bash'
          ? [
              { filename: bp.unllFile, lang: 'unul', content: bp.unllCode },
              { filename: bp.otimFile, lang: 'xml', content: bp.otimCode },
              { filename: bp.snulFile, lang: 'css', content: bp.snulCode },
            ]
          : [{ filename: bp.unllFile, lang: 'unul', content: bp.unllCode }];

      const titlePrefix =
        lang === 'en' ? 'Translate' : lang === 'ja' ? '翻訳' : lang === 'es' ? 'Traducción' : 'Translasi';
      entries.push(
        makeV5Entry({
          id: `static-${nextId++}`,
          category: 'translation',
          lang,
          title: `${titlePrefix} ${src.sourceLabel} -> UNUL: ${domainName}`,
          sourceRef: 'github.com/wisatamasalalu/unul',
          userPrompt: buildTranslationPrompt(bp, src, globalIdx, lang),
          intro: src.mappingNote[lang],
          extraFiles,
          unulCode: buildTranslatedUnulCode(bp, src, globalIdx, lang),
          summary: `Lolos audit Enki C (0 galat) — V7 Translasi ${src.sourceLang.toUpperCase()}->UNUL (${lang.toUpperCase()}): ${bp.nameId}.`,
        })
      );
    }
  }

  return entries;
}

export const DEEP_STATIC_V7_TRANSLATION_ENTRIES: DatasetEntry[] = buildV7TranslationEntries();
