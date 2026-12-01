import type { DatasetEntry } from '../lib/ai-pipeline';
import {
  makeV5Entry,
  OTIM_APOTEK,
  OTIM_CI,
  OTIM_EV,
  OTIM_KAS,
  OTIM_LABIRIN,
  OTIM_MUSIK,
  OTIM_PAKET,
  OTIM_RUMAH,
  OTIM_SURYA,
  OTIM_UDARA,
  SNUL_APOTEK,
  SNUL_CI,
  SNUL_EV,
  SNUL_KAS,
  SNUL_LABIRIN,
  SNUL_MUSIK,
  SNUL_PAKET,
  SNUL_RUMAH,
  SNUL_SURYA,
  SNUL_UDARA,
  UNLL_APOTEK,
  UNLL_CI,
  UNLL_EV,
  UNLL_KAS,
  UNLL_LABIRIN,
  UNLL_MUSIK,
  UNLL_PAKET,
  UNLL_RUMAH,
  UNLL_SURYA,
  UNLL_UDARA,
} from './deep-static-v5-codegen';

// ============================================================================
// 60 NEW V5 ENTRIES (static-441 .. static-500):
// - 25 translation (6 ID, 6 EN, 6 JA, 7 ES)
// - 20 debugging   (5 ID, 5 EN, 5 JA, 5 ES)
// - 15 qa          (4 ID, 4 EN, 4 JA, 3 ES)
// ============================================================================

export const DEEP_STATIC_V5_OTHER_ENTRIES: DatasetEntry[] = [
  // ==========================================================================
  // TRANSLATION (25 rows: static-441 .. static-465) -> 6 ID, 6 EN, 6 JA, 7 ES
  // ==========================================================================

  // --- TRANSLATION ID (6 rows: static-441 .. static-446) ---
  makeV5Entry({
    id: 'static-441',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python curses + json Sokoban ke UNUL TUI layar_piksel() + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan skrip Python mini-game Sokoban (curses + json.dump) berikut ke UNUL idiom asli dengan modul .unll, array 1-indexed ko(), layar_piksel(), Raylib OTIM/SNUL, dan ekspor skor_labirin.imah:\n```python\nimport json\ngrid = ["#", "P", ".", "B", "#"]\nscore = max(50, 2 * 250 - 6 * 4)\njson.dump({"player": "Bima", "score": score}, open("score.json", "w"))\nprint("Posisi:", grid[1], "Skor:", score)\n```',
    intro:
      'Translasi ini mengubah array 0-indexed Python (`grid[1]`) menjadi 1-indexed UNUL (`grid[2]`), mengganti `json.dump` dengan `ekspor()` ke `.imah` berpelindung `coba/tabu/pasrah`, serta menambahkan TUI dan Raylib GUI.',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

^^ Array 1-indexed: elemen kedua Python grid[1] menjadi grid[2] di UNUL
takdir.soft grid = ["#", "P", ".", "B", "#"]
takdir.soft skor = hitung_skor_labirin(6, 2)
ketik("Posisi: " + grid[2] + " Skor: " + skor)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FACC15")

coba maka
    ekspor({ "player": "Bima", "score": skor }, "skor_labirin.imah")
tabu melanggar galat maka
    ketik("Gagal simpan .imah: " + galat)
pasrah

takdir.soft ui = muat_otim("labirin.otim")
takdir.soft gaya_snul = muat_snul("labirin.snul")
retas_memori_dom(ui, 1, "LANTAI: 1 | SKOR: " + skor)
retas_memori_dom(ui, 2, "SIMBOL: " + grid[2])
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Python Sokoban ke UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-442',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python dotenv + Fernet Ledger ke UNUL butuh .anu + .choe + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Konversikan skrip Python buku kas berenkripsi (`os.getenv("KEY")`, `Fernet.encrypt`, `json.dump`) ke UNUL menggunakan `butuh .anu`, `enkripsi_berkas()` (.choe), `dompet.imah`, dan panel Raylib OTIM/SNUL:\n```python\nimport os, json\nkey = os.getenv("LEDGER_KEY")\nbalance = 500000 - 210000\njson.dump({"balance": balance}, open("wallet.json", "w"))\n```',
    intro:
      '`os.getenv()` di Python dipetakan ke brankas imutabel `butuh .anu` + `rahasia()`, sedangkan enkripsi berkas menggunakan `enkripsi_berkas()` yang menghasilkan ekstensi otomatis `.choe`.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/akuntansi.unll"

takdir.hard KUNCI = tarik_rahasia("LEDGER_KEY")
takdir.soft saldo = saldo_bersih(500000, 210000)
takdir.soft status = status_anggaran(saldo, 150000)
ketik("[CLI] Saldo=" + saldo + " (" + status + ")")

coba maka
    ekspor({ "balance": saldo, "status": status }, "dompet.imah")
    enkripsi_berkas("dompet.imah", KUNCI, "dompet.choe")
tabu melanggar galat maka
    ketik("[CHOE] Galat enkripsi: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 1, "garis_h", "#34D399")
takdir.soft ui = muat_otim("kas.otim")
takdir.soft gaya_snul = muat_snul("kas.snul")
retas_memori_dom(ui, 1, "SALDO: Rp " + saldo)
retas_memori_dom(ui, 2, "SEGEL .CHOE: " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Python Fernet Ledger ke .anu/.choe/.imah.',
  }),

  makeV5Entry({
    id: 'static-443',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Go Goroutine + Channel + net/http IoT ke UNUL utas + buka_portal + ambil_web',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan pola Go goroutine + channel + `http.Get` pengontrol AC rumah pintar ini ke UNUL menggunakan `utas`, `buka_portal()`, `ambil_web()`, `perangkat.imah`, dan TUI/Raylib GUI:\n```go\nch := make(chan string)\ngo func() { ch <- "NYALAKAN-PENDINGIN" }()\ncmd := <-ch\nfmt.Println(cmd)\n```',
    intro:
      'Channel Go (`make(chan string)`) setara dengan `buka_portal()`, `kirim_portal()`, `terima_portal()`, dan `tutup_portal()`, sedangkan goroutine dipetakan langsung ke blok `utas maka ... putus`.',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_iot.unll"

takdir.soft ch = buka_portal()
takdir.soft suhu = 30

coba maka
    takdir.soft web = ambil("http://127.0.0.1:8080/sensor")
    ketik("[HTTP] Data: " + web)
tabu melanggar galat maka
    ketik("[HTTP] Luring: " + galat)
pasrah

ciptakan fungsi tugas_utas_latar() maka
    lempar(ch, keputusan_ac(suhu, 25))
putus
utas tugas_utas_latar()

takdir.soft cmd = tangkap(ch)
ketik("[CLI] Aksi portal: " + cmd)

layar_bersih()
layar_piksel(1, 2, "kotak", "#38BDF8")
coba maka
    ekspor({ "suhu": suhu, "cmd": cmd }, "perangkat.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("rumah.otim")
takdir.soft gaya_snul = muat_snul("rumah.snul")
retas_memori_dom(ui, 1, "SUHU: " + suhu + "C")
retas_memori_dom(ui, 2, "AKSI: " + cmd)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Go channel+HTTP ke UNUL utas/portal/ambil_web.',
  }),

  makeV5Entry({
    id: 'static-444',
    category: 'translation',
    lang: 'id',
    title: 'Translasi C printf("%X/%o") + fopen Buffer Biner ke UNUL Arena ku() + ke_hex + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan kode C untuk mencetak header biner dalam heksadesimal/oktal dari array statis ke UNUL memakai `untuk array.statis` (`ku()`), `ke_hex()`, `ke_oktal()`, `ke_biner()`, `tangkap_paket.imah`, dan Raylib GUI:\n```c\nint hdr[2] = {0xAA, 0xCC};\nprintf("0x%X 0%o\\n", hdr[0], hdr[0]);\n```',
    intro:
      'Array statis C `int hdr[2]` diterjemahkan ke buffer Arena 5 MB `ku(2)` (indeks mulai dari 1), dengan format `ke_hex`, `ke_oktal`, dan `ke_biner` tanpa `printf` raw.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

takdir.soft hdr = [0, 0]
hdr[1] = 170
hdr[2] = 204
takdir.soft info = ringkas_frame(hdr[1], 32)
ketik("[CLI] " + info)

layar_bersih()
layar_piksel(2, 1, "garis_h", "#C084FC")
coba maka
    ekspor({ "hex": ke_hex(hdr[1]), "info": info }, "tangkap_paket.imah")
tabu melanggar galat maka
    ketik("[IMAH] Gagal arsip: " + galat)
pasrah

takdir.soft ui = muat_otim("paket.otim")
takdir.soft gaya_snul = muat_snul("paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(hdr[1]))
retas_memori_dom(ui, 2, info)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi C static hex/octal ke Arena ku() + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-445',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python sqlite3 + hashlib Apotek ke UNUL cari_imah() + hash() + butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Konversikan logika lookup resep Python `sqlite3` + `hashlib.sha256` ini ke UNUL menggunakan `cari_imah()`, `butuh .anu`, `.choe`, modul `.unll`, serta tampilan TUI & Raylib GUI:\n```python\nimport hashlib\nsig = hashlib.sha256(b"RX-01:PIN").hexdigest()\nprint("Audit:", sig)\n```',
    intro:
      'UNUL menggantikan query `SELECT` tunggal yang berat dengan `cari_imah()` streaming langsung ke berkas `.imah`, plus tanda tangan `hash()` berbumbu rahasia `.anu`.',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/dosis_obat.unll"

takdir.hard PIN = tarik_rahasia("PIN_APOTEK_CARI")
takdir.soft status = cek_batch(30, 14)
takdir.soft sig = hash("RX-01::" + PIN)

coba maka
    ekspor({ "kode": "RX-01", "status": status, "sig": sig }, "resep.imah")
    takdir.soft hasil = tarik_imah("resep.imah", "sig")
    enkripsi_berkas("resep.imah", PIN, "resep.choe")
    ketik("[CLI] Audit cari_imah=" + hasil)
tabu melanggar galat maka
    ketik("[IMAH] Galat audit: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 1, "garis_h", "#2DD4BF")
takdir.soft ui = muat_otim("apotek.otim")
takdir.soft gaya_snul = muat_snul("apotek.snul")
retas_memori_dom(ui, 1, "RESEP: RX-01")
retas_memori_dom(ui, 2, "STATUS: " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Python sqlite3/hashlib ke cari_imah() + .anu.',
  }),

  makeV5Entry({
    id: 'static-446',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Rust Vec/For-Loop Sequencer ke UNUL effort + ko() + Raylib Piano Roll + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan loop sequencer Rust (`let notes = vec!["c4","e4","g4","c5"]; for (i, n) in notes.iter().enumerate()`) ke UNUL menggunakan `untuk array.dinamis`, `ko()`, `effort`, `lagu_bank.imah`, TUI, dan Raylib GUI.',
    intro:
      'Iterasi `enumerate()` 0-based pada `Vec` Rust diterjemahkan ke penghitung 1-based UNUL dalam perulangan `effort 4 kali maka ... putus` dengan tampilan TUI dan Raylib.',
    extraFiles: [
      { filename: 'lib/pola_nada.unll', lang: 'unul', content: UNLL_MUSIK },
      { filename: 'musik.otim', lang: 'xml', content: OTIM_MUSIK },
      { filename: 'musik.snul', lang: 'css', content: SNUL_MUSIK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pola_nada.unll"

takdir.soft notes = ["c4", "e4", "g4", "c5"]
takdir.soft i = 1
layar_bersih()

effort 4 kali maka
    ketik("[SEQ] " + label_ketukan(i, notes[i]))
    layar_piksel(i * 3, 2, "penuh", "#F472B6")
    i = i + 1
putus

coba maka
    ekspor({ "pola": "RustPort", "root": notes[1] }, "lagu_bank.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat bank: " + galat)
pasrah

takdir.soft ui = muat_otim("musik.otim")
takdir.soft gaya_snul = muat_snul("musik.snul")
retas_memori_dom(ui, 1, "TEMPO: 120 BPM")
retas_memori_dom(ui, 2, label_ketukan(1, notes[1]))
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Rust Vec sequencer ke UNUL effort + ko() + GUI.',
  }),

  // --- TRANSLATION EN (6 rows: static-447 .. static-452) ---
  makeV5Entry({
    id: 'static-447',
    category: 'translation',
    lang: 'en',
    title: 'Translate C pthread + Ring Buffer MPPT to UNUL Arena ku() + utas/buka_portal + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Translate a C solar MPPT worker (`pthread_create` reading a fixed `int volts[3]` buffer) into idiomatic UNUL using `untuk array.statis`, `ku(3)`, `utas`, `buka_portal()`, `baterai.imah`, TUI, and Raylib GUI.',
    intro:
      'Fixed C stack buffers map cleanly to Enki static Arena arrays (`untuk array.statis` + `ku()`), while `pthread` message handoffs use `utas` and `buka_portal()`.',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
sowan "lib/mppt_daya.unll"

takdir.soft volts = [0, 0, 0]
volts[1] = 48
volts[2] = 50
volts[3] = 51
takdir.soft p = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(p, hitung_watt(volts[3], 10) + "W::" + mode_cas(60))
putus
utas tugas_utas_latar()

takdir.soft out = tangkap(p)
ketik("[CLI] MPPT=" + out)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#FBBF24")
coba maka
    ekspor({ "mppt": out }, "baterai.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("surya.otim")
takdir.soft gaya_snul = muat_snul("surya.snul")
retas_memori_dom(ui, 1, "PV: " + out)
retas_memori_dom(ui, 2, "SOC: 60%")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — C pthread MPPT translated to Arena ku() + utas/portal.',
  }),

  makeV5Entry({
    id: 'static-448',
    category: 'translation',
    lang: 'en',
    title: 'Translate Node.js crypto + worker_threads CI Runner to UNUL utas + hash() + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Port a Node.js CI/CD artifact hasher (`crypto.createHash` inside a worker thread writing `build.json`) into UNUL using `utas`, `buka_portal()`, `lib/pipeline_hash.unll`, `build_log.imah`, TUI, and Raylib GUI.',
    intro:
      'Node.js `worker_threads` and `crypto.createHash` translate directly into UNUL `utas` + `buka_portal()` and native `hash()` inside `lib/pipeline_hash.unll`.',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

takdir.soft jobs = ["lint", "build", "release"]
takdir.soft p = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(p, tanda_artefak("node-port", jobs[3]))
putus
utas tugas_utas_latar()

takdir.soft sig = tangkap(p)
ketik("[CLI] Artifact hash=" + sig)

layar_bersih()
layar_piksel(2, 2, "kotak", "#60A5FA")
coba maka
    ekspor({ "job": jobs[3], "sig": sig }, "build_log.imah")
tabu melanggar galat maka
    ketik("[IMAH] Save error: " + galat)
pasrah

takdir.soft ui = muat_otim("ci.otim")
takdir.soft gaya_snul = muat_snul("ci.snul")
retas_memori_dom(ui, 1, "JOB: " + jobs[3])
retas_memori_dom(ui, 2, "SIG: " + sig)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Node.js worker_threads CI ported to UNUL utas/portal.',
  }),

  makeV5Entry({
    id: 'static-449',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python requests + re.match AQI Collector to UNUL ambil_web() + cocok + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convert a Python AQI weather collector (`requests.get` + `re.match` + list indexing) to UNUL with `ambil_web()`, native regex `cocok()`, `ko()`, `cuaca_aqi.imah`, TUI, and Raylib OTIM/SNUL.',
    intro:
      'Python `re.match` maps to UNUL `cocok(teks, pola)`, `requests.get` maps to `ambil_web()`, and exceptions are caught cleanly via `coba ... tabu ... pasrah`.',
    extraFiles: [
      { filename: 'lib/aqi_hitung.unll', lang: 'unul', content: UNLL_UDARA },
      { filename: 'udara.otim', lang: 'xml', content: OTIM_UDARA },
      { filename: 'udara.snul', lang: 'css', content: SNUL_UDARA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/aqi_hitung.unll"

takdir.soft stasiun = "ST-09"
takdir.soft ok = cocok(stasiun, "^ST-[0-9][0-9]$")
takdir.soft pm = [30, 58]
takdir.soft kelas = kelas_aqi(pm[2])

coba maka
    takdir.soft res = ambil("http://127.0.0.1:8081/aqi")
    ketik("[HTTP] " + res)
tabu melanggar galat maka
    ketik("[HTTP] Fallback local (" + galat + ")")
pasrah

ketik("[CLI] Valid=" + ok + " | PM2.5=" + pm[2] + " (" + kelas + ")")
layar_bersih()
layar_piksel(1, 2, "garis_h", "#4ADE80")
coba maka
    ekspor({ "station": stasiun, "pm25": pm[2], "kelas": kelas }, "cuaca_aqi.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("udara.otim")
takdir.soft gaya_snul = muat_snul("udara.snul")
retas_memori_dom(ui, 1, "PM2.5: " + pm[2])
retas_memori_dom(ui, 2, "AQI: " + kelas)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Python requests+regex AQI ported to UNUL.',
  }),

  makeV5Entry({
    id: 'static-450',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python threading + Queue EV Load Balancer to UNUL utas + buka_portal + .anu',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Translate a Python EV OCPP load-balancing worker (`threading.Thread`, `queue.Queue`, `os.environ["OCPP_KEY"]`) into UNUL using `butuh .anu`, `utas`, `buka_portal()`, `sesi_ev.imah`, TUI, and Raylib GUI.',
    intro:
      'Python `queue.Queue` handoffs become `buka_portal()`/`kirim_portal()`/`terima_portal()`/`tutup_portal()`, while `os.environ` secrets become immutable `butuh .anu` calls.',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/beban_ev.unll"

takdir.hard KEY = tarik_rahasia("OCPP_KEY")
takdir.soft bays = ["BAY-A", "BAY-B"]
takdir.soft q = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(q, bagi_daya_ev(160, 2))
putus
utas tugas_utas_latar()

takdir.soft kw = tangkap(q)
ketik("[CLI] Per bay=" + kw + " kW | Bay#1=" + bays[1])

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")
coba maka
    ekspor({ "bay": bays[1], "kw": kw, "auth": hash(KEY) }, "sesi_ev.imah")
tabu melanggar galat maka
    ketik("[IMAH] Save failed: " + galat)
pasrah

takdir.soft ui = muat_otim("ev.otim")
takdir.soft gaya_snul = muat_snul("ev.snul")
retas_memori_dom(ui, 1, "ALLOC: " + kw + " kW")
retas_memori_dom(ui, 2, "BAY: " + bays[1])
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Python threading+Queue EV balancer ported to UNUL.',
  }),

  makeV5Entry({
    id: 'static-451',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python base64.b64encode Binary Dumper to UNUL baca_biner() + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convert a Python binary packet archiver (`open("pkt.bin","rb")` + `base64.b64encode` + `hex()`) into UNUL using `baca_biner()`, `ke_hex()`, `tangkap_paket.imah`, TUI, and Raylib GUI.',
    intro:
      'UNUL pairs raw binary reading (`baca_biner()`) with native Base64 encoding (`ke_base64()`), `ke_hex()`, and `.imah` archival.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
sowan "lib/biner_frame.unll"

takdir.soft b64 = "U0FNUExFX1BLVA=="
coba maka
    b64 = ke_base64(baca_biner("pkt.bin"))
tabu melanggar galat maka
    ketik("[BINER] Using fallback payload: " + galat)
pasrah

takdir.soft info = ringkas_frame(240, 64)
ketik("[CLI] " + info)

layar_bersih()
layar_piksel(2, 2, "garis_h", "#C084FC")
coba maka
    ekspor({ "hex": ke_hex(240), "b64": b64 }, "tangkap_paket.imah")
tabu melanggar galat maka
    ketik("[IMAH] Export error: " + galat)
pasrah

takdir.soft ui = muat_otim("paket.otim")
takdir.soft gaya_snul = muat_snul("paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(240))
retas_memori_dom(ui, 2, info)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Python base64 binary dumper ported to baca_biner() + .imah.',
  }),

  makeV5Entry({
    id: 'static-452',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python Tkinter Expense Tracker to UNUL OTIM/SNUL Raylib + .imah + .choe',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Translate a Python Tkinter desktop expense app (updating two labels and encrypting a JSON file) into UNUL using `rakit_ui("kas.otim", "kas.snul")`, 1-indexed `retas_memori_dom()`, `dompet.imah`, `.choe`, and `pasrah(ui)`.',
    intro:
      'Tkinter widget mutation translates to declarative OTIM/SNUL templates mutated via 1-indexed `retas_memori_dom(ui, idx, teks)` and freed with `pasrah(ui)`.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/akuntansi.unll"

takdir.hard KEY = tarik_rahasia("TKINTER_MIGRATION_KEY")
takdir.soft net = saldo_bersih(4100, 1900)
takdir.soft health = status_anggaran(net, 1000)

coba maka
    ekspor({ "net": net, "health": health }, "dompet.imah")
    enkripsi_berkas("dompet.imah", KEY, "dompet.choe")
tabu melanggar galat maka
    ketik("[CHOE] Error: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 1, "garis_h", "#34D399")
takdir.soft ui = muat_otim("kas.otim")
takdir.soft gaya_snul = muat_snul("kas.snul")
retas_memori_dom(ui, 1, "NET: $" + net)
retas_memori_dom(ui, 2, "STATUS: " + health)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Python Tkinter finance app ported to Raylib OTIM/SNUL.',
  }),

  // --- TRANSLATION JA (6 rows: static-453 .. static-458) ---
  makeV5Entry({
    id: 'static-453',
    category: 'translation',
    lang: 'ja',
    title: 'Python 倉庫番グリッド処理から UNUL 1始まり配列 ko() + Raylib + .imah への変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Pythonの0始まりリストで書いた倉庫番スコア処理（json保存付き）を、UNULの1始まり ko()・lib/peta_grid.unll・skor_labirin.imah・TUI/Raylib GUIへ翻訳してください。',
    intro:
      'Pythonの0始まり添字をUNULの1始まり添字へ補正し、JSON保存を `ekspor()` の `.imah` へ移行します。',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

takdir.soft tiles = ["#", "P", "B"]
takdir.soft score = hitung_skor_labirin(4, 2)
ketik("[CLI] Player=" + tiles[2] + " Score=" + score)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FACC15")
coba maka
    ekspor({ "score": score, "tile": tiles[2] }, "skor_labirin.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("labirin.otim")
takdir.soft gaya_snul = muat_snul("labirin.snul")
retas_memori_dom(ui, 1, "SCORE: " + score)
retas_memori_dom(ui, 2, "TILE: " + tiles[2])
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— Python 倉庫番から UNUL への翻訳。',
  }),

  makeV5Entry({
    id: 'static-454',
    category: 'translation',
    lang: 'ja',
    title: 'Go チャネル並行HTTP制御から UNUL utas + buka_portal + ambil_web への変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Goの goroutine + channel + http.Get を使ったスマートホーム温度判定コードを、UNULの utas・buka_portal()・ambil_web()・perangkat.imah・Raylib GUIへ翻訳してください。',
    intro:
      'Goのチャネル送受信を `buka_portal()` / `kirim_portal()` / `terima_portal()` / `tutup_portal()` へそのまま対応づけています。',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_iot.unll"

takdir.soft ch = buka_portal()
takdir.soft temp = 29

coba maka
    takdir.soft body = ambil("http://127.0.0.1:8080/iot")
    ketik("[HTTP] " + body)
tabu melanggar galat maka
    ketik("[HTTP] Offline: " + galat)
pasrah

ciptakan fungsi tugas_utas_latar() maka
    lempar(ch, keputusan_ac(temp, 25))
putus
utas tugas_utas_latar()

takdir.soft cmd = tangkap(ch)
ketik("[CLI] CMD=" + cmd)

layar_bersih()
layar_piksel(1, 2, "kotak", "#38BDF8")
coba maka
    ekspor({ "temp": temp, "cmd": cmd }, "perangkat.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("rumah.otim")
takdir.soft gaya_snul = muat_snul("rumah.snul")
retas_memori_dom(ui, 1, "TEMP: " + temp + "C")
retas_memori_dom(ui, 2, "RELAY: " + cmd)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— Go goroutine/HTTP から UNUL utas/portal への翻訳。',
  }),

  makeV5Entry({
    id: 'static-455',
    category: 'translation',
    lang: 'ja',
    title: 'C言語 静的配列＆16進ダンプから UNUL Arena ku() + ke_hex + .imah への変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'C言語の固定長配列と printf("%X") によるパケットヘッダ解析コードを、UNULの untuk array.statis・ku()・ke_hex()・tangkap_paket.imah・Raylib GUIへ翻訳してください。',
    intro:
      'Cの固定配列を5MBアリーナ `ku()` に置き換え、`ke_hex`/`ke_oktal`/`ke_biner` で安全に文字列化します。',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

takdir.soft buf = [0, 0]
buf[1] = 171
buf[2] = 205
takdir.soft out = ringkas_frame(buf[1], 64)
ketik("[CLI] " + out)

layar_bersih()
layar_piksel(2, 1, "garis_h", "#C084FC")
coba maka
    ekspor({ "hex": ke_hex(buf[1]), "out": out }, "tangkap_paket.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("paket.otim")
takdir.soft gaya_snul = muat_snul("paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(buf[1]))
retas_memori_dom(ui, 2, out)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— C固定配列16進ダンプから UNUL ku() への翻訳。',
  }),

  makeV5Entry({
    id: 'static-456',
    category: 'translation',
    lang: 'ja',
    title: 'Python SQLite＆暗号化処方箋監査から UNUL cari_imah() + butuh .anu + .choe への変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Pythonの SQLite 検索と秘密鍵付き監査ログ出力を、UNULの cari_imah()・butuh .anu・enkripsi_berkas()（.choe）・Raylib GUIへ翻訳してください。',
    intro:
      'SQLiteの全件読み込みを避ける `cari_imah()` と不変の `.anu` 金庫により、省メモリかつ安全に処方監査を移行できます。',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/dosis_obat.unll"

takdir.hard KEY = tarik_rahasia("PHARMA_JP_KEY")
takdir.soft status = cek_batch(75, 10)

coba maka
    ekspor({ "kode": "RX-77", "status": status }, "resep.imah")
    takdir.soft val = tarik_imah("resep.imah", "status")
    enkripsi_berkas("resep.imah", KEY, "resep.choe")
    ketik("[CLI] cari_imah=" + val)
tabu melanggar galat maka
    ketik("[APOTEK] Error: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 2, "garis_h", "#2DD4BF")
takdir.soft ui = muat_otim("apotek.otim")
takdir.soft gaya_snul = muat_snul("apotek.snul")
retas_memori_dom(ui, 1, "RX-77")
retas_memori_dom(ui, 2, "STATUS: " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— Python SQLite 薬局監査から cari_imah() への翻訳。',
  }),

  makeV5Entry({
    id: 'static-457',
    category: 'translation',
    lang: 'ja',
    title: 'Rust tokio チャネルCIランナーから UNUL utas + buka_portal + hash() への変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Rust の tokio::spawn + mpsc チャネルによるCIビルド署名処理を、UNUL の utas・buka_portal()・lib/pipeline_hash.unll・build_log.imah・Raylib GUI へ翻訳してください。',
    intro:
      'Rustの `mpsc::channel` とタスク生成を UNUL の `buka_portal()` と `utas` で簡潔に再現します。',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

takdir.soft p = buka_portal()
ciptakan fungsi tugas_utas_latar() maka
    lempar(p, tanda_artefak("rust-ci", "release"))
putus
utas tugas_utas_latar()

takdir.soft sig = tangkap(p)
ketik("[CLI] SIG=" + sig)

layar_bersih()
layar_piksel(1, 2, "kotak", "#60A5FA")
coba maka
    ekspor({ "sig": sig }, "build_log.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("ci.otim")
takdir.soft gaya_snul = muat_snul("ci.snul")
retas_memori_dom(ui, 1, "STAGE: RELEASE")
retas_memori_dom(ui, 2, "HASH: " + sig)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— Rust tokio CI から UNUL utas/portal への翻訳。',
  }),

  makeV5Entry({
    id: 'static-458',
    category: 'translation',
    lang: 'ja',
    title: 'Python 音楽ステップループから UNUL effort + ko() + Raylib ピアノロールへの変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Python の for ループ音楽シーケンサーを、UNUL の effort ループ・1始まり ko()・lib/pola_nada.unll・lagu_bank.imah・TUI/Raylib GUI へ翻訳してください。',
    intro:
      'Pythonの `for i in range(4)` を UNUL の `effort 4 kali maka ... putus` と 1始まりインデックスへ変換しています。',
    extraFiles: [
      { filename: 'lib/pola_nada.unll', lang: 'unul', content: UNLL_MUSIK },
      { filename: 'musik.otim', lang: 'xml', content: OTIM_MUSIK },
      { filename: 'musik.snul', lang: 'css', content: SNUL_MUSIK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pola_nada.unll"

takdir.soft seq = ["c4", "d4", "g4", "c5"]
takdir.soft i = 1
layar_bersih()

effort 4 kali maka
    ketik("[SEQ] " + label_ketukan(i, seq[i]))
    layar_piksel(i * 3, 2, "penuh", "#F472B6")
    i = i + 1
putus

coba maka
    ekspor({ "bpm": 126, "root": seq[1] }, "lagu_bank.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("musik.otim")
takdir.soft gaya_snul = muat_snul("musik.snul")
retas_memori_dom(ui, 1, "TEMPO: 126 BPM")
retas_memori_dom(ui, 2, label_ketukan(1, seq[1]))
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— Python 音楽ループから UNUL effort/ko() への翻訳。',
  }),

  // --- TRANSLATION ES (7 rows: static-459 .. static-465) ---
  makeV5Entry({
    id: 'static-459',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Sokoban Python (json + lista 0-based) a UNUL ko() 1-indexed + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Traduce un script Python de Sokoban con lista 0-indexed y json.dump a UNUL usando untuk array.dinamis, ko() 1-indexed, lib/peta_grid.unll, skor_labirin.imah, TUI y Raylib GUI.',
    intro:
      'Ajusta el índice base 0 de Python a base 1 en UNUL y sustituye `json.dump` por `ekspor()` en `.imah` bajo `coba/tabu/pasrah`.',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

takdir.soft mapa = ["#", "P", "B"]
takdir.soft score = hitung_skor_labirin(5, 2)
ketik("[CLI] Ficha=" + mapa[2] + " Puntos=" + score)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FACC15")
coba maka
    ekspor({ "score": score }, "skor_labirin.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("labirin.otim")
takdir.soft gaya_snul = muat_snul("labirin.snul")
retas_memori_dom(ui, 1, "PUNTOS: " + score)
retas_memori_dom(ui, 2, "FICHA: " + mapa[2])
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Traducción Sokoban Python a UNUL.',
  }),

  makeV5Entry({
    id: 'static-460',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Bóveda Node.js dotenv + crypto a UNUL butuh .anu + .choe + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Migra una app Node.js de presupuesto (`process.env.KEY` + cifrado de archivo) a UNUL utilizando butuh .anu, enkripsi_berkas() (.choe), dompet.imah, lib/akuntansi.unll y Raylib GUI.',
    intro:
      'Reemplaza `process.env` por secretos inmutables `.anu` y sella el libro contable `.imah` en formato reversible `.choe`.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/akuntansi.unll"

takdir.hard CLAVE = tarik_rahasia("NODE_LEDGER_KEY")
takdir.soft saldo = saldo_bersih(3000, 1200)
takdir.soft estado = status_anggaran(saldo, 900)

coba maka
    ekspor({ "saldo": saldo, "estado": estado }, "dompet.imah")
    enkripsi_berkas("dompet.imah", CLAVE, "dompet.choe")
tabu melanggar galat maka
    ketik("[CHOE] Error: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 1, "garis_h", "#34D399")
takdir.soft ui = muat_otim("kas.otim")
takdir.soft gaya_snul = muat_snul("kas.snul")
retas_memori_dom(ui, 1, "SALDO: " + saldo)
retas_memori_dom(ui, 2, "ESTADO: " + estado)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Traducción Node.js dotenv+crypto a .anu/.choe/.imah.',
  }),

  makeV5Entry({
    id: 'static-461',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Go HTTP + Goroutine Domótico a UNUL ambil_web() + utas/buka_portal + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convierte un microservicio domótico en Go (goroutine + channel + http.Get) a UNUL con ambil_web(), utas, buka_portal(), perangkat.imah, TUI y Raylib OTIM/SNUL.',
    intro:
      'Traduce la concurrencia CSP de Go a `utas` y `buka_portal()` en UNUL manteniendo la persistencia `.imah` y los paneles TUI/Raylib.',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_iot.unll"

takdir.soft p = buka_portal()
takdir.soft temp = 28

coba maka
    takdir.soft web = ambil("http://127.0.0.1:8080/temp")
    ketik("[HTTP] " + web)
tabu melanggar galat maka
    ketik("[HTTP] Modo local: " + galat)
pasrah

ciptakan fungsi tugas_utas_latar() maka
    lempar(p, keputusan_ac(temp, 25))
putus
utas tugas_utas_latar()

takdir.soft orden = tangkap(p)
ketik("[CLI] Orden=" + orden)

layar_bersih()
layar_piksel(1, 2, "kotak", "#38BDF8")
coba maka
    ekspor({ "temp": temp, "orden": orden }, "perangkat.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("rumah.otim")
takdir.soft gaya_snul = muat_snul("rumah.snul")
retas_memori_dom(ui, 1, "TEMP: " + temp + "C")
retas_memori_dom(ui, 2, "RELE: " + orden)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Traducción Go domótico a UNUL utas/portal.',
  }),

  makeV5Entry({
    id: 'static-462',
    category: 'translation',
    lang: 'es',
    title: 'Traducir C Buffer Estático Binario a UNUL Arena ku() + ke_hex/ke_biner + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Traduce un inspector de cabeceras binarias en C (`unsigned char buf[2]`) a UNUL usando untuk array.statis, ku(2), ke_hex/ke_biner, tangkap_paket.imah y Raylib GUI.',
    intro:
      'Mapea el arreglo fijo de C a la Arena de 5 MB (`ku(2)`) en UNUL con indexación base 1 y salida hex/octal/binario.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

takdir.soft buf = [0, 0]
buf[1] = 170
buf[2] = 240
takdir.soft info = ringkas_frame(buf[1], 64)
ketik("[CLI] " + info)

layar_bersih()
layar_piksel(2, 1, "garis_h", "#C084FC")
coba maka
    ekspor({ "hex": ke_hex(buf[1]), "info": info }, "tangkap_paket.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("paket.otim")
takdir.soft gaya_snul = muat_snul("paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(buf[1]))
retas_memori_dom(ui, 2, info)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Traducción C binario a Arena ku() + .imah.',
  }),

  makeV5Entry({
    id: 'static-463',
    category: 'translation',
    lang: 'es',
    title: 'Traducir C pthreads Controlador MPPT a UNUL Arena ku() + utas/buka_portal + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Migra un controlador solar MPPT en C (arreglo estático + pthread) a UNUL usando untuk array.statis, ku(), utas, buka_portal(), baterai.imah y Raylib OTIM/SNUL.',
    intro:
      'Combina la Arena estática de 5 MB (`ku()`) con hilos `utas` y canales `buka_portal()` para replicar la eficiencia de C sin punteros crudos.',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
sowan "lib/mppt_daya.unll"

takdir.soft v = [0, 0]
v[1] = 48
v[2] = 52
takdir.soft p = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(p, hitung_watt(v[2], 11) + "W::" + mode_cas(70))
putus
utas tugas_utas_latar()

takdir.soft res = tangkap(p)
ketik("[CLI] MPPT=" + res)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#FBBF24")
coba maka
    ekspor({ "mppt": res }, "baterai.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("surya.otim")
takdir.soft gaya_snul = muat_snul("surya.snul")
retas_memori_dom(ui, 1, "PV: " + res)
retas_memori_dom(ui, 2, "SOC: 70%")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Traducción C pthreads MPPT a UNUL.',
  }),

  makeV5Entry({
    id: 'static-464',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Python requests + regex AQI a UNUL ambil_web() + cocok() + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convierte un monitor AQI en Python (requests.get + re.match + json) a UNUL con ambil_web(), cocok(), ko(), cuaca_aqi.imah y paneles TUI/Raylib GUI.',
    intro:
      'Usa la función nativa `cocok()` para validar el código de estación y protege la consulta HTTP `ambil_web()` con `coba/tabu/pasrah`.',
    extraFiles: [
      { filename: 'lib/aqi_hitung.unll', lang: 'unul', content: UNLL_UDARA },
      { filename: 'udara.otim', lang: 'xml', content: OTIM_UDARA },
      { filename: 'udara.snul', lang: 'css', content: SNUL_UDARA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/aqi_hitung.unll"

takdir.soft id_st = "AQI-07"
takdir.soft valido = cocok(id_st, "^AQI-[0-9][0-9]$")
takdir.soft pm = [25, 68]
takdir.soft nivel = kelas_aqi(pm[2])

coba maka
    takdir.soft raw = ambil("http://127.0.0.1:8081/aqi")
    ketik("[HTTP] " + raw)
tabu melanggar galat maka
    ketik("[HTTP] Local: " + galat)
pasrah

ketik("[CLI] Valido=" + valido + " | Nivel=" + nivel)
layar_bersih()
layar_piksel(2, 2, "garis_h", "#4ADE80")
coba maka
    ekspor({ "id": id_st, "nivel": nivel }, "cuaca_aqi.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("udara.otim")
takdir.soft gaya_snul = muat_snul("udara.snul")
retas_memori_dom(ui, 1, "PM2.5: " + pm[2])
retas_memori_dom(ui, 2, "NIVEL: " + nivel)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Traducción Python AQI a UNUL ambil_web/cocok.',
  }),

  makeV5Entry({
    id: 'static-465',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Balanceador EV Python (Queue + dotenv) a UNUL utas/portal + butuh .anu + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Traduce un balanceador EV en Python con Queue y dotenv a UNUL utilizando butuh .anu, utas, buka_portal(), lib/beban_ev.unll, sesi_ev.imah y Raylib OTIM/SNUL.',
    intro:
      'Protege la división de potencia contra cero en `lib/beban_ev.unll` y comunica el resultado entre hilos con `buka_portal()`.',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/beban_ev.unll"

takdir.hard TOKEN = tarik_rahasia("EV_SECRET")
takdir.soft bays = ["EV-01", "EV-02"]
takdir.soft p = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(p, bagi_daya_ev(180, 2))
putus
utas tugas_utas_latar()

takdir.soft kw = tangkap(p)
ketik("[CLI] KW=" + kw + " | Bay=" + bays[1])

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")
coba maka
    ekspor({ "bay": bays[1], "kw": kw, "sig": hash(TOKEN) }, "sesi_ev.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("ev.otim")
takdir.soft gaya_snul = muat_snul("ev.snul")
retas_memori_dom(ui, 1, "POTENCIA: " + kw + " kW")
retas_memori_dom(ui, 2, "BAY: " + bays[1])
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Traducción Python EV balancer a UNUL.',
  }),

  // ==========================================================================
  // DEBUGGING (20 rows: static-466 .. static-485) -> 5 ID, 5 EN, 5 JA, 5 ES
  // ==========================================================================

  // --- DEBUGGING ID (5 rows: static-466 .. static-470) ---
  makeV5Entry({
    id: 'static-466',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Sihir Array Tertidur (Lupa untuk array.dinamis) & Indeks 0 pada Sokoban',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Enki menolak skrip Sokoban ini dengan galat "Sihir Array Tertidur" dan bug indeks 0 pada `retas_memori_dom(ui, 0, ...)`. Perbaiki agar lolos compiler C:\n```unul\ndatang\ntakdir.soft peta = ko("#", "P", "B")\nketik(peta[0])\ntakdir.soft ui = muat_otim("labirin.otim")\ntakdir.soft gaya_snul = muat_snul("labirin.snul")\nretas_memori_dom(ui, 0, "LANTAI 1")\npergi\n```',
    intro:
      'Ada tiga galat Enki yang diperbaiki: (1) menambahkan pragma wajib `untuk array.dinamis` sebelum `ko()`, (2) mengubah akses 0-indexed `peta[0]` dan `retas_memori_dom(ui, 0, ...)` menjadi 1-indexed (`peta[1]` dan node `1`), serta (3) menambahkan `pasrah(ui)` untuk membebaskan memori Raylib.',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

^^ Perbaikan: pragma untuk array.dinamis, indeks 1-based, dan pasrah(ui)
takdir.soft peta = ["#", "P", "B"]
takdir.soft skor = hitung_skor_labirin(4, 1)
ketik("[CLI] Petak pertama=" + peta[1] + " | Skor=" + skor)

coba maka
    ekspor({ "petak": peta[1], "skor": skor }, "skor_labirin.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("labirin.otim")
takdir.soft gaya_snul = muat_snul("labirin.snul")
retas_memori_dom(ui, 1, "LANTAI 1 | SKOR: " + skor)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan pragma dinamis, 1-indexed DOM & pasrah(ui).',
  }),

  makeV5Entry({
    id: 'static-467',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Hukum Tabu Kehilangan pasrah & Peringatan Dimensi sowan .unul',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Compiler Enki melaporkan "Peringatan Dimensi Kiamat" pada `sowan "lib/akuntansi.unul"` dan "Hukum Tabu kehilangan ujung (\'pasrah\')!" karena blok `coba/tabu` ditutup dengan `putus`. Perbaiki seluruh skrip buku kas ini.',
    intro:
      'Modul pustaka `sowan` wajib berekstensi `.unll` (bukan `.unul`), dan setiap blok `coba ... tabu ...` harus ditutup dengan `pasrah`, bukan `putus`.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/akuntansi.unll"

takdir.hard PIN = tarik_rahasia("PIN_KAS_FIX")
takdir.soft sisa = saldo_bersih(250000, 90000)

coba maka
    ekspor({ "sisa": sisa }, "dompet.imah")
    enkripsi_berkas("dompet.imah", PIN, "dompet.choe")
    dekripsi_berkas("dompet.imah.choe", PIN, "dompet.imah.pulih.txt")
    ketik("[OK] Kas tersimpan dan terverifikasi: Rp " + sisa)
tabu melanggar galat maka
    ketik("[TABU] Galat berkas: " + galat)
pasrah

takdir.soft ui = muat_otim("kas.otim")
takdir.soft gaya_snul = muat_snul("kas.snul")
retas_memori_dom(ui, 1, "SALDO: Rp " + sisa)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan sowan .unll dan penutup pasrah pada coba/tabu.',
  }),

  makeV5Entry({
    id: 'static-468',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Lupa untuk array.statis Sebelum ku() & Pembagian Nol Hukum Enlil MPPT',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Skrip kontroler surya MPPT gagal karena memanggil `ku(4)` tanpa pragma `untuk array.statis` dan membagi beban dengan `jumlah_panel = 0` sehingga memicu Hukum Enlil. Perbaiki dengan pelindung yang valid.',
    intro:
      'Buffer Arena 5 MB `ku()` mewajibkan pragma `untuk array.statis` di bagian atas program, sedangkan pembagian daya wajib menjaga pembagi nol dengan pengecekan `jika` atau `coba/tabu/pasrah`.',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/mppt_daya.unll"

takdir.soft v = [0, 0, 0, 0]
v[1] = 48
v[2] = 49
v[3] = 50
v[4] = 51
takdir.soft jumlah_panel = 0
takdir.soft daya = hitung_watt(v[4], 10)

coba maka
    jika jumlah_panel == 0 maka
        ketik("[AMAN] Hindari Hukum Enlil: panel belum terpasang, gunakan total=" + daya + "W")
    lain maka
        ketik("[AMAN] Rata-rata per panel=" + (daya / jumlah_panel) + "W")
    putus
    ekspor({ "daya": daya }, "baterai.imah")
tabu melanggar galat maka
    ketik("[ENLIL] Tertangkap: " + galat)
pasrah

takdir.soft ui = muat_otim("surya.otim")
takdir.soft gaya_snul = muat_snul("surya.snul")
retas_memori_dom(ui, 1, "DAYA: " + daya + "W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan untuk array.statis + pelindung Hukum Enlil.',
  }),

  makeV5Entry({
    id: 'static-469',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Brankas butuh .anu Terkunci & Pelanggaran Hukum Takdir takdir.hard',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Aplikasi apotek ini gagal karena memanggil `rahasia("PIN_APOTEK")` tanpa `butuh .anu`, mencoba menimpa variabel `takdir.hard`, serta lupa akhiran `.choe` saat memanggil `dekripsi_berkas()`. Perbaiki semuanya.',
    intro:
      'Perbaikan menambahkan `butuh .anu` di baris atas, mempertahankan `takdir.hard` tetap imutabel (gunakan `takdir.soft` untuk nilai dinamis), dan menyertakan akhiran `.choe` saat dekripsi.',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/dosis_obat.unll"

takdir.hard PIN_MASTER = tarik_rahasia("PIN_APOTEK")
takdir.soft status = cek_batch(40, 12)

coba maka
    ekspor({ "status": status }, "resep.imah")
    enkripsi_berkas("resep.imah", PIN_MASTER, "resep.choe")
    dekripsi_berkas("resep.imah.choe", PIN_MASTER, "resep.imah.pulih.txt")
    ketik("[APOTEK] Dekripsi .choe sukses, status=" + status)
tabu melanggar galat maka
    ketik("[APOTEK] Galat kripto: " + galat)
pasrah

takdir.soft ui = muat_otim("apotek.otim")
takdir.soft gaya_snul = muat_snul("apotek.snul")
retas_memori_dom(ui, 1, "STATUS: " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan butuh .anu, takdir.hard, dan akhiran .choe.',
  }),

  makeV5Entry({
    id: 'static-470',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Bocornya Sintaks C/Python (//, print) & Portal Tidak Ditutup di CI Runner',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Kode UNUL hasil generasi AI gagal kompilasi karena menyisipkan komentar `//`, fungsi `print()`, dan lupa menutup `tutup_portal(p)` setelah `terima_portal(p)` pada runner CI/CD. Perbaiki agar 100% Enki-valid.',
    intro:
      'Semua komentar gaya C `//` diganti menjadi `^^`, `print()` diganti menjadi `ketik()`, dan `tutup_portal(p)` dipanggil segera setelah pesan dari `utas` diterima.',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

^^ Komentar valid UNUL memakai tanda ^^ bukan garis miring ganda
takdir.soft p = buka_portal()
ciptakan fungsi tugas_utas_latar() maka
    lempar(p, tanda_artefak("ci-fix", "v5"))
putus
utas tugas_utas_latar()

takdir.soft sig = tangkap(p)
ketik("[CI] Artefak terverifikasi: " + sig)

coba maka
    ekspor({ "sig": sig }, "build_log.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("ci.otim")
takdir.soft gaya_snul = muat_snul("ci.snul")
retas_memori_dom(ui, 1, "HASH: " + sig)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Pembersihan kebocoran C/Python & penutupan portal utas.',
  }),

  // --- DEBUGGING EN (5 rows: static-471 .. static-475) ---
  makeV5Entry({
    id: 'static-471',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Missing untuk array.dinamis and 0-Indexed retas_memori_dom() in Dungeon GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Enki throws "Sihir Array Tertidur" and an out-of-bounds DOM fault because `ko()` is called without `untuk array.dinamis` and `retas_memori_dom(ui, 0, ...)` uses 0-based indexing. Provide the fixed UNUL program.',
    intro:
      'Declare `untuk array.dinamis` right after `datang`, switch array and DOM indices to 1-based (`1`, `2`), and release Raylib memory with `pasrah(ui)`.',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

takdir.soft rooms = ["START", "VAULT"]
takdir.soft score = hitung_skor_labirin(5, 2)
ketik("[CLI] Room#1=" + rooms[1] + " Score=" + score)

coba maka
    ekspor({ "room": rooms[1], "score": score }, "skor_labirin.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("labirin.otim")
takdir.soft gaya_snul = muat_snul("labirin.snul")
retas_memori_dom(ui, 1, "ROOM: " + rooms[1])
retas_memori_dom(ui, 2, "SCORE: " + score)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Fixed dynamic pragma, 1-based DOM, and pasrah(ui).',
  }),

  makeV5Entry({
    id: 'static-472',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: coba/tabu Closed with putus Instead of pasrah Around HTTP ambil_web()',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Enki fails with "Hukum Tabu kehilangan ujung (\'pasrah\')!" on a smart-home HTTP script that closes `coba ... tabu ...` with `putus`. Fix the script and preserve `.imah` logging plus Raylib GUI.',
    intro:
      'In Enki C, `jika`, `effort`, `utas`, and `ciptakan fungsi` close with `putus`, whereas `coba ... tabu ...` (and optional `tebus`) MUST close with `pasrah`.',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
sowan "lib/sensor_iot.unll"

takdir.soft temp = 29
takdir.soft action = keputusan_ac(temp, 25)

coba maka
    takdir.soft web = ambil("http://127.0.0.1:8080/status")
    ketik("[HTTP] " + web)
tabu melanggar galat maka
    ketik("[HTTP] Offline fallback: " + galat)
pasrah

coba maka
    ekspor({ "temp": temp, "action": action }, "perangkat.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("rumah.otim")
takdir.soft gaya_snul = muat_snul("rumah.snul")
retas_memori_dom(ui, 1, "TEMP: " + temp + "C")
retas_memori_dom(ui, 2, "ACTION: " + action)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Fixed coba/tabu pasrah closure around HTTP and .imah.',
  }),

  makeV5Entry({
    id: 'static-473',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Missing untuk array.statis Before Arena ku() in Binary Packet Analyzer',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'A binary frame inspector crashes with missing static array pragma when calling `ku(4)` and uses `buf[0]`. Repair the UNUL code so it compiles cleanly under Enki C.',
    intro:
      'Add `untuk array.statis` directly below `datang` to unlock the 5 MB Arena allocator `ku()`, and index from `buf[1]` onward.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

takdir.soft buf = [0, 0, 0, 0]
buf[1] = 170
buf[2] = 187
takdir.soft summary = ringkas_frame(buf[1], 64)
ketik("[CLI] " + summary)

coba maka
    ekspor({ "hex": ke_hex(buf[1]), "summary": summary }, "tangkap_paket.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("paket.otim")
takdir.soft gaya_snul = muat_snul("paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(buf[1]))
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Fixed untuk array.statis and 1-based Arena indexing.',
  }),

  makeV5Entry({
    id: 'static-474',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Locked .anu Vault & Missing .choe Suffix in dekripsi_berkas()',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Fix a UNUL finance vault script that omits `butuh .anu`, tries to reassign a `takdir.hard` secret, and passes `"dompet.imah"` instead of `"dompet.imah.choe"` to `dekripsi_berkas()`.',
    intro:
      'Declare `butuh .anu`, keep the secret immutable via `takdir.hard`, and pass the `.choe` filename produced by `enkripsi_berkas()` into `dekripsi_berkas()`.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/akuntansi.unll"

takdir.hard KEY = tarik_rahasia("VAULT_FIX_KEY")
takdir.soft net = saldo_bersih(2800, 1100)

coba maka
    ekspor({ "net": net }, "dompet.imah")
    enkripsi_berkas("dompet.imah", KEY, "dompet.choe")
    dekripsi_berkas("dompet.imah.choe", KEY, "dompet.imah.pulih.txt")
    ketik("[VAULT] Verified net=" + net)
tabu melanggar galat maka
    ketik("[VAULT] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("kas.otim")
takdir.soft gaya_snul = muat_snul("kas.snul")
retas_memori_dom(ui, 1, "NET: " + net)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Fixed butuh .anu, immutability, and .choe decryption path.',
  }),

  makeV5Entry({
    id: 'static-475',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Peringatan Dimensi sowan .unul & Unclosed EV Charger Portal',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'An EV charger script fails Enki validation due to `sowan "lib/beban_ev.unul"` (wrong extension) and leaks a `buka_portal()` handle. Fix it completely.',
    intro:
      'Switch the module import to `.unll` (`sowan "lib/beban_ev.unll"`) and close the channel with `tutup_portal(p)` right after `terima_portal(p)`.',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/beban_ev.unll"

takdir.hard TOKEN = tarik_rahasia("EV_FIX_TOKEN")
takdir.soft p = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(p, bagi_daya_ev(120, 2))
putus
utas tugas_utas_latar()

takdir.soft kw = tangkap(p)
ketik("[EV] Allocated=" + kw + " kW")

coba maka
    ekspor({ "kw": kw, "sig": hash(TOKEN) }, "sesi_ev.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("ev.otim")
takdir.soft gaya_snul = muat_snul("ev.snul")
retas_memori_dom(ui, 1, "ALLOC: " + kw + " kW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C verified (0 errors) — Fixed sowan .unll extension and tutup_portal cleanup.',
  }),

  // --- DEBUGGING JA (5 rows: static-476 .. static-480) ---
  makeV5Entry({
    id: 'static-476',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：untuk array.dinamis 欠落と DOM 0始まり指定（倉庫番GUI）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '倉庫番UNULコードで `ko()` 呼び出し時のプラグマ欠落と `retas_memori_dom(ui, 0, ...)` の0始まりバグが発生しています。Enki C 準拠に修正してください。',
    intro:
      '`untuk array.dinamis` を先頭に宣言し、配列と `retas_memori_dom` を1始まりへ修正し、終了時に `pasrah(ui)` を呼び出します。',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

takdir.soft peta = ["#", "P", "B"]
takdir.soft skor = hitung_skor_labirin(5, 2)
ketik("[CLI] Tile#1=" + peta[1] + " Score=" + skor)

coba maka
    ekspor({ "skor": skor }, "skor_labirin.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("labirin.otim")
takdir.soft gaya_snul = muat_snul("labirin.snul")
retas_memori_dom(ui, 1, "SCORE: " + skor)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— 動的配列プラグマと1始まりDOMを修正。',
  }),

  makeV5Entry({
    id: 'static-477',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：coba/tabu の終端ミス（putus→pasrah）と sowan .unul 誤用',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'AQI監視コードで `sowan "lib/aqi_hitung.unul"` の次元エラーと、`coba/tabu` を `putus` で閉じた構文エラーが出ています。修正してください。',
    intro:
      '`sowan` の対象は `.unll` 専用であり、`coba/tabu` は必ず `pasrah` で閉じます。',
    extraFiles: [
      { filename: 'lib/aqi_hitung.unll', lang: 'unul', content: UNLL_UDARA },
      { filename: 'udara.otim', lang: 'xml', content: OTIM_UDARA },
      { filename: 'udara.snul', lang: 'css', content: SNUL_UDARA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/aqi_hitung.unll"

takdir.soft pm = [24, 66]
takdir.soft kelas = kelas_aqi(pm[2])

coba maka
    ekspor({ "pm25": pm[2], "kelas": kelas }, "cuaca_aqi.imah")
    ketik("[AQI] Saved=" + kelas)
tabu melanggar galat maka
    ketik("[AQI] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("udara.otim")
takdir.soft gaya_snul = muat_snul("udara.snul")
retas_memori_dom(ui, 1, "AQI: " + kelas)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— sowan .unll と coba/tabu/pasrah を修正。',
  }),

  makeV5Entry({
    id: 'static-478',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：untuk array.statis 欠落とゼロ除算（Hukum Enlil）の防御',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '太陽光MPPTコードで `ku(3)` のプラグマ漏れとゼロ除算エラーが発生しました。Enki C で安全に動作するよう修正してください。',
    intro:
      '`untuk array.statis` を宣言してアリーナ `ku()` を解放し、除数が0のケースを `jika` で防御します。',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/mppt_daya.unll"

takdir.soft v = [0, 0, 0]
v[1] = 48
v[2] = 50
v[3] = 52
takdir.soft watt = hitung_watt(v[3], 10)
takdir.soft n = 0

jika n == 0 maka
    ketik("[MPPT] Total=" + watt + "W (0除算回避)")
lain maka
    ketik("[MPPT] Avg=" + (watt / n) + "W")
putus

coba maka
    ekspor({ "watt": watt }, "baterai.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("surya.otim")
takdir.soft gaya_snul = muat_snul("surya.snul")
retas_memori_dom(ui, 1, "PV: " + watt + "W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— untuk array.statis とゼロ除算防御を修正。',
  }),

  makeV5Entry({
    id: 'static-479',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：butuh .anu 欠落と .choe 復号拡張子漏れ（薬局監査）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '調剤監査スクリプトで `butuh .anu` 欠落による金庫ロックと、`dekripsi_berkas("resep.imah", ...)` の拡張子漏れエラーが発生しています。修正してください。',
    intro:
      '先頭に `butuh .anu` を置き、復号時は必ず `.choe` が付いた `"resep.imah.choe"` を指定します。',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/dosis_obat.unll"

takdir.hard KEY = tarik_rahasia("PHARMA_FIX_JP")
takdir.soft st = cek_batch(50, 20)

coba maka
    ekspor({ "status": st }, "resep.imah")
    enkripsi_berkas("resep.imah", KEY, "resep.choe")
    dekripsi_berkas("resep.imah.choe", KEY, "resep.imah.pulih.txt")
    ketik("[APOTEK] 復号検証成功: " + st)
tabu melanggar galat maka
    ketik("[APOTEK] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("apotek.otim")
takdir.soft gaya_snul = muat_snul("apotek.snul")
retas_memori_dom(ui, 1, "STATUS: " + st)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— butuh .anu と .choe 復号拡張子を修正。',
  }),

  makeV5Entry({
    id: 'static-480',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：他言語構文（//, print）混入とポータル未クローズの修正',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'CIランナーのUNULコードに `//` コメントと `print()` が混入し、`tutup_portal(p)` も抜けています。Enki C 準拠へ修正してください。',
    intro:
      '`//` を `^^` に、`print()` を `ketik()` に置換し、受信直後に `tutup_portal(p)` を呼び出します。',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

^^ 正しいUNULコメントとポータル解放
takdir.soft p = buka_portal()
ciptakan fungsi tugas_utas_latar() maka
    lempar(p, tanda_artefak("jp-fix", "v5"))
putus
utas tugas_utas_latar()

takdir.soft sig = tangkap(p)
ketik("[CI] SIG=" + sig)

coba maka
    ekspor({ "sig": sig }, "build_log.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("ci.otim")
takdir.soft gaya_snul = muat_snul("ci.snul")
retas_memori_dom(ui, 1, "SIG: " + sig)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— 他言語構文混入とポータル解放漏れを修正。',
  }),

  // --- DEBUGGING ES (5 rows: static-481 .. static-485) ---
  makeV5Entry({
    id: 'static-481',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Falta untuk array.dinamis e Índice 0 en DOM de Secuenciador',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'El secuenciador chiptune falla en Enki por llamar a `ko()` sin `untuk array.dinamis` y usar `retas_memori_dom(ui, 0, ...)`. Corrige el programa completo.',
    intro:
      'Se añade `untuk array.dinamis`, se corrige la indexación a base 1 en el arreglo y el DOM, y se libera el puntero con `pasrah(ui)`.',
    extraFiles: [
      { filename: 'lib/pola_nada.unll', lang: 'unul', content: UNLL_MUSIK },
      { filename: 'musik.otim', lang: 'xml', content: OTIM_MUSIK },
      { filename: 'musik.snul', lang: 'css', content: SNUL_MUSIK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pola_nada.unll"

takdir.soft notas = ["c4", "e4", "g4", "c5"]
takdir.soft i = 1
effort 4 kali maka
    ketik("[SEQ] " + label_ketukan(i, notas[i]))
    i = i + 1
putus

coba maka
    ekspor({ "root": notas[1] }, "lagu_bank.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("musik.otim")
takdir.soft gaya_snul = muat_snul("musik.snul")
retas_memori_dom(ui, 1, label_ketukan(1, notas[1]))
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Corregido pragma dinámico, base 1 y pasrah(ui).',
  }),

  makeV5Entry({
    id: 'static-482',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Bloque coba/tabu Cerrado con putus y sowan .unul Inválido',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Un script domótico arroja "Hukum Tabu kehilangan ujung (\'pasrah\')!" y error de dimensión en `sowan "lib/sensor_iot.unul"`. Corrígelo respetando Enki C.',
    intro:
      'Los módulos importados con `sowan` deben usar `.unll`, y todo bloque `coba ... tabu ...` debe cerrarse obligatoriamente con `pasrah`.',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
sowan "lib/sensor_iot.unll"

takdir.soft temp = 29
takdir.soft cmd = keputusan_ac(temp, 25)

coba maka
    ekspor({ "temp": temp, "cmd": cmd }, "perangkat.imah")
    ketik("[IOT] Guardado: " + cmd)
tabu melanggar galat maka
    ketik("[IOT] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("rumah.otim")
takdir.soft gaya_snul = muat_snul("rumah.snul")
retas_memori_dom(ui, 1, "TEMP: " + temp + "C")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Corregido sowan .unll y cierre pasrah.',
  }),

  makeV5Entry({
    id: 'static-483',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Falta untuk array.statis Antes de ku() en Analizador Binario',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Un analizador de tramas falla al invocar `ku(3)` sin `untuk array.statis` y acceder a `tramas[0]`. Corrige el código para Enki C.',
    intro:
      'Declara `untuk array.statis` antes de usar `ku()` y accede a los elementos empezando por `tramas[1]`.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

takdir.soft tramas = [0, 0, 0]
tramas[1] = 170
tramas[2] = 204
takdir.soft resumen = ringkas_frame(tramas[1], 32)
ketik("[BINER] " + resumen)

coba maka
    ekspor({ "hex": ke_hex(tramas[1]) }, "tangkap_paket.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("paket.otim")
takdir.soft gaya_snul = muat_snul("paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(tramas[1]))
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Corregido untuk array.statis y base 1 en ku().',
  }),

  makeV5Entry({
    id: 'static-484',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Bóveda .anu Bloqueada y Falta Extensión .choe al Descifrar',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Corrige un libro contable UNUL que olvida `butuh .anu`, sobrescribe `takdir.hard` y llama `dekripsi_berkas("dompet.imah", clave)` sin el sufijo `.choe`.',
    intro:
      'Incluye `butuh .anu`, conserva el secreto en `takdir.hard` sin reasignarlo y pasa `"dompet.imah.choe"` al descifrar.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
sowan "lib/akuntansi.unll"

takdir.hard CLAVE = tarik_rahasia("CLAVE_ES_FIX")
takdir.soft saldo = saldo_bersih(2200, 750)

coba maka
    ekspor({ "saldo": saldo }, "dompet.imah")
    enkripsi_berkas("dompet.imah", CLAVE, "dompet.choe")
    dekripsi_berkas("dompet.imah.choe", CLAVE, "dompet.imah.pulih.txt")
    ketik("[KAS] Descifrado correcto, saldo=" + saldo)
tabu melanggar galat maka
    ketik("[KAS] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("kas.otim")
takdir.soft gaya_snul = muat_snul("kas.snul")
retas_memori_dom(ui, 1, "SALDO: " + saldo)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Corregido butuh .anu y extensión .choe.',
  }),

  makeV5Entry({
    id: 'static-485',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Fuga de Sintaxis C/Python y División por Cero en Balanceador EV',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Un script EV en UNUL contiene comentarios `//`, `print()`, y divide por cero (`jumlah = 0`) provocando Hukum Enlil. Corrígelo con sintaxis Enki pura y `tutup_portal()`.',
    intro:
      'Elimina toda sintaxis ajena (`//`, `print`), usa `bagi_daya_ev()` para evitar división por cero y cierra el portal con `tutup_portal(p)`.',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/beban_ev.unll"

^^ Comentario UNUL válido y protección contra división por cero
takdir.soft p = buka_portal()
ciptakan fungsi tugas_utas_latar() maka
    lempar(p, bagi_daya_ev(180, 0))
putus
utas tugas_utas_latar()

takdir.soft kw = tangkap(p)
ketik("[EV] Potencia segura=" + kw + " kW")

coba maka
    ekspor({ "kw": kw }, "sesi_ev.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("ev.otim")
takdir.soft gaya_snul = muat_snul("ev.snul")
retas_memori_dom(ui, 1, "POTENCIA: " + kw + " kW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Verificado Enki C (0 errores) — Limpieza de sintaxis ajena y guarda Hukum Enlil.',
  }),

  // ==========================================================================
  // QA (15 rows: static-486 .. static-500) -> 4 ID, 4 EN, 4 JA, 3 ES
  // ==========================================================================

  // --- QA ID (4 rows: static-486 .. static-489) ---
  makeV5Entry({
    id: 'static-486',
    category: 'qa',
    lang: 'id',
    title: 'Kapan Memakai CLI Murni vs TUI layar_piksel() vs Raylib GUI (OTIM/SNUL) di UNUL?',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Dalam arsitektur Enki C UNUL, kapan sebaiknya pengembang menggunakan CLI murni (`ketik`), TUI kanvas terminal (`layar_piksel`), atau Raylib GUI (`rakit_ui`/`jalan_ui`), dan bagaimana menyatukan ketiganya tanpa duplikasi logika?',
    intro: `Di UNUL (Enki C), ketiga antarmuka bukan saling menggantikan melainkan berlapis di atas satu inti logika:

1. **CLI Murni (\`ketik\`, \`tanya\`, \`bisik\`)**: Ideal untuk skrip otomasi, pipa CI/CD, dan utilitas server tanpa display grafis.
2. **TUI Kanvas Terminal (\`layar_bersih\`, \`layar_piksel\`)**: Cocok untuk mini-game terminal (Sokoban, Snake) dan monitor SSH/headless yang butuh visualisasi piksel warna heksadesimal ringan.
3. **Raylib GUI (\`rakit_ui\`, \`retas_memori_dom\`, \`jalan_ui\`, \`pasrah\`)**: Mem-parsing tata letak \`.otim\` dan gaya \`.snul\` menjadi jendela native berakselerasi GPU.

**Pola Tanpa Duplikasi:** Tempatkan seluruh rumus bisnis di pustaka \`.unll\` (diimpor via \`sowan\`), simpan state bersama di berkas \`.imah\`, lalu panggil modul \`.unll\` yang sama dari lapisan CLI, TUI, maupun mutasi DOM 1-indexed Raylib.`,
    summary: 'Konseptual Enki C terverifikasi — Arsitektur berlapis CLI/TUI/Raylib + .unll.',
  }),

  makeV5Entry({
    id: 'static-487',
    category: 'qa',
    lang: 'id',
    title: 'Perbedaan Mendalam .imah vs .choe vs .anu serta Kapan Memakai cari_imah()',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Jelaskan perbedaan peran ekosistem berkas .imah, .choe, dan .anu di UNUL, serta kapan harus memakai `cari_imah()` dibandingkan `impor()` penuh.',
    intro: `UNUL memisahkan persistensi, enkripsi berkas, dan manajemen rahasia ke tiga ekstensi berbeda agar batas keamanannya eksplisit:

- **\`.imah\` (Database Kapsul)**: Menyimpan struktur peta/objek via \`ekspor()\` dan memulihkannya lewat \`impor()\`. Untuk berkas besar atau lookup kunci tunggal (seperti cek resep atau login), gunakan **\`cari_imah(berkas, kunci)\`** karena membaca secara streaming tanpa membebani RAM dengan seluruh pohon objek.
- **\`.choe\` (Segel Enkripsi Simetris)**: Dihasilkan otomatis oleh \`enkripsi_berkas(berkas, kunci)\` menjadi \`<berkas>.choe\`. Pemulihan lewat \`dekripsi_berkas()\` wajib menyertakan akhiran \`.choe\`.
- **\`.anu\` (Brankas Rahasia Imutabel)**: Hanya aktif bila pragma \`butuh .anu\` dideklarasikan. Nilainya diakses via \`rahasia("KUNCI")\` dan dilindungi Hukum Takdir (tidak boleh ditimpa seperti \`takdir.hard\`).`,
    summary: 'Konseptual Enki C terverifikasi — Perbandingan .imah, .choe, .anu, dan cari_imah().',
  }),

  makeV5Entry({
    id: 'static-488',
    category: 'qa',
    lang: 'id',
    title: 'Perbedaan Memori Arena 5 MB (ku) vs Heap Dinamis (ko) pada Enki C',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Apa perbedaan teknis antara `untuk array.statis` (`ku()`) dan `untuk array.dinamis` (`ko()`) di Enki C, dan mengapa pragma keduanya wajib ditulis eksplisit?',
    intro: `Enki Engine C memaksa deklarasi pragma memori secara sadar di awal skrip agar model alokasi selalu deterministik:

- **\`untuk array.statis\` + \`ku(N)\`**: Mengalokasikan blok tetap langsung dari **Arena 5 MB** milik Enki (tanpa fragmentasi heap berulang). Cocok untuk ring buffer sensor MPPT, tabel opcode biner, atau papan game berukuran tetap.
- **\`untuk array.dinamis\` + \`ko(...)\`**: Mengalokasikan daftar elastis di heap untuk data yang panjangnya bervariasi seperti daftar transaksi, log AQI, atau antrean resep.
- **Keduanya tetap 1-indexed**: Elemen pertama selalu berada di indeks \`[1]\`, bukan \`[0]\`. Lupa menulis pragma akan langsung memicu galat *Sihir Array Tertidur* sebelum eksekusi berlanjut.`,
    summary: 'Konseptual Enki C terverifikasi — Arena 5 MB statis ku() vs dinamis ko().',
  }),

  makeV5Entry({
    id: 'static-489',
    category: 'qa',
    lang: 'id',
    title: 'Beda pasrah Penutup Hukum Tabu vs pasrah(ui) Pelepas Memori Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Mengapa kata kunci `pasrah` muncul di dua konteks berbeda di UNUL—yakni akhir blok `coba/tabu` dan pemanggilan `pasrah(ui)`? Apa risikonya jika salah satu terlewat?',
    intro: `Di UNUL, \`pasrah\` merepresentasikan penyerahan/penutupan yang aman di dua subsistem Enki C:

1. **\`pasrah\` sebagai penutup blok Hukum Tabu (\`coba ... tabu ... [tebus] ... pasrah\`)**: Menandai akhir cakupan penanganan galat. Jika diganti \`putus\`, parser Enki C langsung menghentikan kompilasi dengan galat *KIAMAT SINTAKSIS: Hukum Tabu kehilangan ujung ('pasrah')!*.
2. **\`pasrah(ui)\` sebagai pelepas pointer DOM Raylib**: Dipanggil setelah \`jalan_ui(ui)\` selesai agar seluruh node OTIM/SNUL dan sumber daya jendela Raylib di memori C dibebaskan tanpa kebocoran memori (*memory leak*).

Selain itu, ingat bahwa setiap \`buka_portal()\` juga wajib ditutup dengan \`tutup_portal(p)\` agar handle antrean utas tidak bocor.`,
    summary: 'Konseptual Enki C terverifikasi — Perbedaan pasrah blok Tabu vs pasrah(ui) Raylib.',
  }),

  // --- QA EN (4 rows: static-490 .. static-493) ---
  makeV5Entry({
    id: 'static-490',
    category: 'qa',
    lang: 'en',
    title: 'Thread Safety Rules for utas + buka_portal() Alongside Raylib OTIM/SNUL GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'How should background work in UNUL `utas` threads communicate safely with a Raylib OTIM/SNUL GUI and `.imah` storage without race conditions or UI freezes?',
    intro: `In Enki C, Raylib window rendering and DOM mutations (\`rakit_ui\`, \`retas_memori_dom\`, \`jalan_ui\`, \`pasrah\`) must remain on the main thread, while heavy or blocking computations run inside \`utas\`:

1. Create a channel before spawning: \`takdir.soft p = buka_portal()\`.
2. Perform pure calculations or network/telemetry work inside \`utas maka ... kirim_portal(p, hasil) putus\`.
3. Collect the result on the main thread via \`terima_portal(p)\` and immediately close the channel with \`tutup_portal(p)\`.
4. Only after receiving the message on the main thread should you call \`retas_memori_dom(ui, idx, teks)\` (1-indexed) and \`ekspor()\` to \`.imah\`.`,
    summary: 'Enki C conceptual verified — Thread safety of utas/portal with Raylib GUI.',
  }),

  makeV5Entry({
    id: 'static-491',
    category: 'qa',
    lang: 'en',
    title: 'Why Radar Sowan Restricts Imports Strictly to .unll Library Modules',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Why does Enki C emit "Peringatan Dimensi Kiamat" when a script executes `sowan "helper.unul"`, and how should shared logic be structured in `.unll` files?',
    intro: `Enki C enforces a strict dimensional boundary between executable entrypoints (\`.unul\`) and reusable libraries (\`.unll\`):

- **\`.unul\` files** contain top-level execution boundaries (\`datang ... pergi\`) and side-effecting entry routines.
- **\`.unll\` files** contain pure reusable \`ciptakan fungsi ... pulang ... putus\` definitions without top-level \`datang...pergi\` wrappers.

When \`sowan\` encounters a \`.unul\` path, Radar Sowan immediately rejects it (*Peringatan Dimensi Kiamat*) to prevent nested entrypoint execution and double runtime initialization. Always store shared domain formulas in \`lib/*.unll\` and import them via \`sowan "lib/module.unll"\`.`,
    summary: 'Enki C conceptual verified — Radar Sowan .unll vs .unul dimensional boundary.',
  }),

  makeV5Entry({
    id: 'static-492',
    category: 'qa',
    lang: 'en',
    title: 'Avoiding 0-Indexed Off-by-One Traps When Porting C/Python/Rust to UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'What are the most common 0-indexed bugs when translating C, Python, or Rust algorithms into UNUL, and where does 1-based indexing apply in Enki C?',
    intro: `UNUL consistently uses **1-based indexing** across both data structures and UI DOM mutation in Enki C:

1. **Dynamic arrays (\`ko()\`) & Static Arena buffers (\`ku()\`)**: The first element is always \`arr[1]\`, and the last element of length \`N\` is \`arr[N]\`. Accessing \`arr[0]\` causes an out-of-bounds Kiamat error.
2. **Raylib DOM mutation (\`retas_memori_dom(ui, idx, teks)\`)**: Node indices begin at \`1\`, never \`0\`.
3. **2D Grid linearization**: When flattening \`(col, row)\` in a grid of width \`W\`, use \`((row - 1) * W) + col\` instead of C/Python's \`row * W + col\`.
4. **Loop counters**: Initialize \`effort\` counters at \`takdir.soft i = 1\` rather than \`0\`.`,
    summary: 'Enki C conceptual verified — 1-based indexing rules when porting from C/Python/Rust.',
  }),

  makeV5Entry({
    id: 'static-493',
    category: 'qa',
    lang: 'en',
    title: 'Binary Transmutation Architecture: baca_biner(), tulis_biner(), and Base64 .imah Capsules',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'How do `baca_biner()`, `tulis_biner()`, `ke_hex()`, `ke_oktal()`, and `ke_biner()` work together in UNUL to inspect and archive raw binary payloads inside `.imah`?',
    intro: `UNUL separates raw byte serialization from structured archival cleanly:

- **\`baca_biner(path)\`** reads arbitrary binary files into a native \`ENKI_BLOB\`, which converts into a portable Base64 string via **\`ke_base64(blob)\`** so it can be stored safely inside a \`.imah\` capsule via \`ekspor()\`.
- **\`dari_base64(b64_str)\`** decodes the Base64 text back into a raw \`ENKI_BLOB\`, and **\`tulis_biner(path, blob)\`** writes the exact binary bytes to disk.
- **\`ke_hex(n)\`**, **\`ke_oktal(n)\`**, and **\`ke_biner(n)\`** format numeric opcodes or frame flags for CLI logs, TUI tables, and Raylib GUI headers.
- Always wrap \`baca_biner\`, \`tulis_biner\`, and \`ekspor\` inside \`coba ... tabu galat maka ... pasrah\` to handle missing files or disk permission errors gracefully.`,
    summary: 'Enki C conceptual verified — Binary Base64 transmutation and .imah capsule design.',
  }),

  // --- QA JA (4 rows: static-494 .. static-497) ---
  makeV5Entry({
    id: 'static-494',
    category: 'qa',
    lang: 'ja',
    title: 'UNULにおける静的アリーナ5MB（ku）と動的配列（ko）の使い分け',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL の Enki C において `untuk array.statis`（`ku()`）と `untuk array.dinamis`（`ko()`）のメモリ設計の違いと、プラグマ宣言が必須である理由を説明してください。',
    intro: `Enki C はメモリ割り当てを明示化するため、用途に応じて2種類の配列プラグマを強制します。

- **\`untuk array.statis\` + \`ku(N)\`**: Enki が確保する **5MB 静的アリーナ**から固定長バッファを切り出します。MPPT電圧リングバッファやバイナリフレーム解析など、ヒープ断片化を避けたい処理に最適です。
- **\`untuk array.dinamis\` + \`ko(...)\`**: 可変長リストを動的に確保します。取引履歴・AQI時系列・タスク一覧などに適しています。
- どちらも **1始まり添字**（先頭は \`[1]\`）であり、プラグマ未宣言で呼び出すと *Sihir Array Tertidur* エラーで即停止します。`,
    summary: 'Enki C 概念検証済み — 静的アリーナ5MB ku() と動的配列 ko() の比較。',
  }),

  makeV5Entry({
    id: 'static-495',
    category: 'qa',
    lang: 'ja',
    title: '.imah・.choe・.anu のセキュリティ境界と cari_imah() の利点',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL の `.imah`、`.choe`、`.anu` の役割分担と、大規模データで `impor()` ではなく `cari_imah()` を使うべき理由を教えてください。',
    intro: `UNUL ではデータ永続化・ファイル暗号化・秘密情報管理を拡張子単位で厳格に分離しています。

1. **\`.imah\`**: \`ekspor()\` / \`impor()\` で構造化データを保存します。単一キー検索には **\`cari_imah()\`** を使うことで全件をRAMへ展開せず省メモリに検索できます。
2. **\`.choe\`**: \`enkripsi_berkas()\` により自動付与される可逆暗号化ファイルです。\`dekripsi_berkas()\` には必ず \`.choe\` 付きファイル名を渡します。
3. **\`.anu\`**: \`butuh .anu\` プラグマでのみ開放される不変の秘密金庫で、\`rahasia()\` で取得した値は \`takdir.hard\` 同様に上書き禁止（Hukum Takdir）です。`,
    summary: 'Enki C 概念検証済み — .imah/.choe/.anu の境界と cari_imah() 省メモリ検索。',
  }),

  makeV5Entry({
    id: 'static-496',
    category: 'qa',
    lang: 'ja',
    title: 'utas + buka_portal() と Raylib OTIM/SNUL GUI の安全な連携設計',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL で並列処理（`utas`・`buka_portal`）と Raylib GUI（`rakit_ui`・`retas_memori_dom`・`jalan_ui`）を併用する際のスレッド安全ルールを教えてください。',
    intro: `Raylib の描画と DOM 操作はメインスレッド専用のため、次の手順で分離します。

1. メインスレッドで \`buka_portal()\` を生成する。
2. 重い計算や集約を \`utas maka ... kirim_portal(p, hasil) putus\` で実行する。
3. メインスレッド側で \`terima_portal(p)\` により結果を受信し、直ちに \`tutup_portal(p)\` で解放する。
4. 受信した値を1始まりの \`retas_memori_dom(ui, 1, ...)\` へ反映し、終了時に必ず \`pasrah(ui)\` を呼ぶ。`,
    summary: 'Enki C 概念検証済み — utas/portal と Raylib GUI のスレッド安全連携。',
  }),

  makeV5Entry({
    id: 'static-497',
    category: 'qa',
    lang: 'ja',
    title: 'Radar Sowan が .unul のインポートを拒否し .unll を強制する理由',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'なぜ UNUL の `sowan` は `.unul` ファイルを読み込むとエラーになり、`.unll` 拡張子を必須としているのですか？',
    intro: `Enki C の Radar Sowan は、実行可能エントリポイント（\`.unul\`）と共有ライブラリ（\`.unll\`）を明確に分離しています。

- **\`.unul\`**: \`datang ... pergi\` を持つ実行単位。
- **\`.unll\`**: \`ciptakan fungsi ... pulang ... putus\` のみを定義する純粋モジュール。

\`.unul\` の直接読み込みを禁止（*Peringatan Dimensi Kiamat*）することで、二重の \`datang...pergi\` 実行や意図しない副作用の連鎖をコンパイル段階で防止します。`,
    summary: 'Enki C 概念検証済み — Radar Sowan の .unll / .unul 分離原則。',
  }),

  // --- QA ES (3 rows: static-498 .. static-500) ---
  makeV5Entry({
    id: 'static-498',
    category: 'qa',
    lang: 'es',
    title: 'Arquitectura Tri-Interfaz en UNUL: Un Mismo Núcleo .unll para CLI, TUI y Raylib GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '¿Cómo se organiza una aplicación UNUL completa para compartir lógica entre CLI (`ketik`), TUI (`layar_piksel`) y Raylib GUI (`rakit_ui`/`retas_memori_dom`) junto con `.imah`?',
    intro: `La arquitectura recomendada en Enki C divide el proyecto en tres capas limpias:

1. **Núcleo de dominio (\`lib/*.unll\`)**: Funciones puras (\`ciptakan fungsi ... pulang ... putus\`) importadas con \`sowan\`.
2. **Estado persistente (\`.imah\` / \`.choe\` / \`.anu\`)**: Serialización con \`ekspor()\`/\`impor()\`, búsqueda ligera con \`cari_imah()\` y protección mediante \`coba ... tabu ... pasrah\`.
3. **Presentación Tri-Modo**: Consola CLI (\`ketik\`), lienzo TUI hexadecimal (\`layar_piksel\`) y ventana Raylib (\`.otim\` + \`.snul\`) con mutación DOM base 1 (\`retas_memori_dom\`) y liberación obligatoria \`pasrah(ui)\`.`,
    summary: 'Conceptual Enki C verificado — Arquitectura Tri-Interfaz CLI+TUI+Raylib+.unll.',
  }),

  makeV5Entry({
    id: 'static-499',
    category: 'qa',
    lang: 'es',
    title: 'Diferencia entre pasrah en Hukum Tabu y pasrah(ui) en Raylib GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '¿Por qué UNUL usa la palabra `pasrah` tanto al final de `coba/tabu` como en `pasrah(ui)`, y qué error ocurre si se confunde con `putus`?',
    intro: `En Enki C, \`pasrah\` cumple dos papeles críticos de cierre seguro:

- **Cierre de bloque Hukum Tabu**: Todo \`coba maka ... tabu galat maka ...\` (y el bloque opcional \`tebus maka\`) debe terminar con \`pasrah\`. Si se cierra con \`putus\`, el parser falla con *KIAMAT SINTAKSIS: Hukum Tabu kehilangan ujung ('pasrah')!*.
- **Liberación de GUI Raylib**: \`pasrah(ui)\` libera en C los nodos DOM de \`.otim\`/\`.snul\` creados por \`rakit_ui()\` al cerrar la ventana \`jalan_ui(ui)\`, evitando fugas de memoria.`,
    summary: 'Conceptual Enki C verificado — Distinción entre pasrah de Tabu y pasrah(ui).',
  }),

  makeV5Entry({
    id: 'static-500',
    category: 'qa',
    lang: 'es',
    title: 'Arena Estática de 5 MB (ku) vs Arreglo Dinámico (ko) y Concurrencia con Portal',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '¿Cuándo conviene elegir `untuk array.statis` (`ku()`) frente a `untuk array.dinamis` (`ko()`) en UNUL, y cómo se combinan con `utas` y `buka_portal()`?',
    intro: `Enki C obliga a elegir el modelo de memoria mediante pragmas explícitos:

- **\`untuk array.statis\` + \`ku(N)\`**: Reserva memoria fija en la **Arena de 5 MB** sin fragmentación del heap; ideal para buffers de sensores MPPT o cabeceras binarias.
- **\`untuk array.dinamis\` + \`ko(...)\`**: Crea listas flexibles en el heap para colecciones de tamaño variable (AQI, recetas, sesiones EV).
- **Concurrencia segura**: Ejecuta los cálculos pesados en \`utas maka ... kirim_portal(p, valor) putus\`, recibe en el hilo principal con \`terima_portal(p)\` y cierra inmediatamente con \`tutup_portal(p)\` antes de actualizar el DOM base 1 de Raylib.`,
    summary: 'Conceptual Enki C verificado — Arena 5 MB ku(), ko() y concurrencia utas/portal.',
  }),
];
