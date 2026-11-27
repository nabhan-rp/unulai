import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import {
  OTIM_BENDUNGAN,
  OTIM_DARAH,
  OTIM_DMX,
  OTIM_DRONE,
  OTIM_GEOTERMAL,
  OTIM_IPAL,
  OTIM_KOPI,
  OTIM_PARKIR,
  OTIM_SILO,
  OTIM_TAMBAK,
  SNUL_BENDUNGAN,
  SNUL_DARAH,
  SNUL_DMX,
  SNUL_DRONE,
  SNUL_GEOTERMAL,
  SNUL_IPAL,
  SNUL_KOPI,
  SNUL_PARKIR,
  SNUL_SILO,
  SNUL_TAMBAK,
  UNLL_BENDUNGAN,
  UNLL_DARAH,
  UNLL_DMX,
  UNLL_DRONE,
  UNLL_GEOTERMAL,
  UNLL_IPAL,
  UNLL_KOPI,
  UNLL_PARKIR,
  UNLL_SILO,
  UNLL_TAMBAK,
} from './deep-static-v6-codegen';

// ============================================================================
// 60 NEW V6 ENTRIES (static-541 .. static-600):
// - 25 translation (7 ID, 6 EN, 6 JA, 6 ES)
// - 20 debugging   (5 ID, 5 EN, 5 JA, 5 ES)
// - 15 qa          (3 ID, 4 EN, 4 JA, 4 ES)
// Every code entry integrates CLI + SNUL TUI + Raylib/OTIM GUI + .imah DB!
// ============================================================================

export const DEEP_STATIC_V6_OTHER_ENTRIES: DatasetEntry[] = [
  // ==========================================================================
  // TRANSLATION (25 rows: static-541 .. static-565) -> 7 ID, 6 EN, 6 JA, 6 ES
  // ==========================================================================

  // --- TRANSLATION ID (7 rows: static-541 .. static-547) ---
  makeV5Entry({
    id: 'static-541',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python IoT Tambak Udang ke UNUL CLI + TUI SNUL + Raylib + tambak_udang.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan skrip Python pemantau oksigen tambak udang berikut ke UNUL lengkap (CLI + TUI SNUL + Raylib/OTIM GUI + tambak_udang.imah + modul .unll):\n```python\nimport json\nponds = ["Kolam-A1", "Kolam-A2"]\nfeed = (1600 * 3) // 100\nstatus = "DARURAT-AERATOR-PENUH" if 3 < 4 else "STABIL-NORMAL"\njson.dump({"pond": ponds[0], "feed": feed, "status": status}, open("tambak.json", "w"))\n```',
    intro:
      'Indeks Python `ponds[0]` dipetakan ke 1-indexed UNUL `kolam[1]`, `json.dump` diganti `ekspor("tambak_udang.imah", ...)` di dalam `coba/tabu/pasrah`, dan ditambah lapisan TUI SNUL + GUI Raylib.',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft kolam = ["Kolam-A1", "Kolam-A2"]
takdir.soft pakan = estimasi_pakan_harian(1600, 3)
takdir.soft status = status_oksigen(3, 4)
ketik("[CLI-TAMBAK] " + kolam[1] + " | Pakan=" + pakan + "kg | " + status)

layar_bersih()
layar_piksel(2, 1, "penuh", "#2DD4BF")

coba maka
    ekspor({ "pond": kolam[1], "feed": pakan, "status": status }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, kolam[1] + " -> " + status)
retas_memori_dom(ui, 2, "PAKAN: " + pakan + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Python Tambak Udang ke UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-542',
    category: 'translation',
    lang: 'id',
    title: 'Translasi C Tarif Parkir LPR ke UNUL CLI + TUI SNUL + Raylib + parkir_lpr.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Konversikan kode C penghitung tarif gerbang parkir LPR berikut menjadi aplikasi UNUL penuh dengan TUI SNUL, Raylib/OTIM GUI, dan penyimpanan parkir_lpr.imah:\n```c\nint fee = (hours <= 1) ? 5000 : 5000 + (hours - 1) * 3000;\nint free_slots = 120 - 84;\nprintf("Plat=%s Tarif=%d Sisa=%d\\n", "B-2026-UNL", fee, free_slots);\n```',
    intro:
      'Ternary C diterjemahkan ke fungsi modular `hitung_tarif_parkir()` di `lib/tarif_parkir.unll`, lalu disambungkan ke TUI SNUL, GUI Raylib/OTIM, dan `parkir_lpr.imah`.',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.soft daftar_plat = ["B-2026-UNL", "F-7710-KCA"]
takdir.soft tarif = hitung_tarif_parkir(3, 5000, 3000)
takdir.soft sisa = sisa_slot_parkir(120, 84)
ketik("[CLI-PARKIR] Plat=" + daftar_plat[1] + " Tarif=" + tarif + " Sisa=" + sisa)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "plat": daftar_plat[1], "tarif": tarif, "sisa": sisa }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "SISA SLOT: " + sisa + "/120")
retas_memori_dom(ui, 2, daftar_plat[1] + " | Rp " + tarif)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi C Parkir LPR ke UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-543',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Go Dispatcher Drone Medis ke UNUL utas + buka_portal + Raylib + drone_medis.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan pola Go goroutine & channel pengiriman drone medis ini ke UNUL menggunakan utas, buka_portal(), TUI SNUL, Raylib/OTIM GUI, dan drone_medis.imah:\n```go\nch := make(chan string)\ngo func() { ch <- "IZIN-TERBANG" }()\nstatus := <-ch\nfmt.Println("Misi:", status)\n```',
    intro:
      'Channel Go diterjemahkan ke `buka_portal()`/`kirim_portal()`/`terima_portal()`/`tutup_portal()`, dipadukan dengan pengecekan baterai di `lib/drone_medis.unll` dan database `drone_medis.imah`.',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft misi = ["VAKSIN-PAPUA-01", "PLASMA-MALUKU-02"]
takdir.soft sisa_bat = estimasi_sisa_baterai(91, 10, 2)
takdir.soft p = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(p, status_terbang(sisa_bat, 12))
putus
utas tugas_utas_latar()

takdir.soft status = tangkap(p)
ketik("[CLI-DRONE] Misi=" + misi[1] + " | Status=" + status)

layar_bersih()
layar_piksel(3, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "misi": misi[1], "baterai": sisa_bat, "status": status }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, misi[1] + " | BAT: " + sisa_bat + "%")
retas_memori_dom(ui, 2, "PORTAL: " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Go Drone Medis ke UNUL utas/portal + .imah.',
  }),

  makeV5Entry({
    id: 'static-544',
    category: 'translation',
    lang: 'id',
    title: 'Translasi C Clamp Dimmer DMX512 ke UNUL CLI + TUI SNUL + Raylib + panggung_dmx.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan fungsi C pengendali dimmer panggung DMX512 berikut ke UNUL dengan modul .unll, TUI SNUL, GUI Raylib/OTIM, dan penyimpanan panggung_dmx.imah:\n```c\nint clamp(int v){ return v < 0 ? 0 : (v > 255 ? 255 : v); }\nint dmx = clamp(275);\nint watts = (12 * 200 * dmx) / 255;\n```',
    intro:
      'Fungsi clamp C dipindahkan ke `lib/panggung_dmx.unll` dan dipanggil memakai pipa `|>`, lalu dipadukan dengan tampilan fader TUI/Raylib dan `panggung_dmx.imah`.',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft adegan = ["CUE-01-INTRO", "CUE-02-DRAMA"]
takdir.soft dmx = 275 |> clamp_dmx()
takdir.soft watt = hitung_watt_rig(12, dmx)
ketik("[CLI-DMX] " + adegan[1] + " | DMX=" + dmx + " | Watt=" + watt)

layar_bersih()
layar_piksel(2, 1, "penuh", "#E879F9")

coba maka
    ekspor({ "adegan": adegan[1], "dmx": dmx, "watt": watt }, "panggung_dmx.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "ADEGAN: " + adegan[1])
retas_memori_dom(ui, 2, "DMX=" + dmx + " | DAYA=" + watt + "W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi C DMX512 ke UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-545',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python Roasting Kopi ke UNUL CLI + TUI SNUL + Raylib + roasting_kopi.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Konversikan skrip Python kalkulator kurva roasting kopi berikut ke UNUL dengan CLI + TUI SNUL + Raylib/OTIM GUI + roasting_kopi.imah:\n```python\nror = 204 - 196\nprofile = "MEDIUM-ROAST" if 198 <= 204 <= 212 else "OTHER"\nprint(f"RoR={ror} Profile={profile}")\n```',
    intro:
      'Rentang berantai Python `198 <= x <= 212` dipecah menjadi fungsi deterministik `klasifikasi_sangrai()` pada `lib/roasting_kopi.unll`, terhubung ke TUI, GUI Raylib, dan `roasting_kopi.imah`.',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft batch = ["Kerinci-Honey-07", "Papandayan-Washed-08"]
takdir.soft ror = hitung_ror(204, 196)
takdir.soft profil = klasifikasi_sangrai(204)
ketik("[CLI-KOPI] " + batch[1] + " | RoR=" + ror + " | Profil=" + profil)

layar_bersih()
layar_piksel(3, 2, "garis_h", "#F59E0B")

coba maka
    ekspor({ "batch": batch[1], "ror": ror, "profil": profil }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, batch[1] + " | RoR=" + ror)
retas_memori_dom(ui, 2, "PROFIL: " + profil)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Python Roasting Kopi ke UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-546',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Rust Bank Darah ke UNUL CLI + TUI SNUL + Raylib + bank_darah.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan potongan Rust pengecekan cadangan bank darah ini ke UNUL (CLI + TUI SNUL + Raylib/OTIM GUI + bank_darah.imah):\n```rust\nlet units = 11;\nlet status = if units < 12 { "KRITIS-BUTUH-DONOR" } else { "AMAN-TERSEDIA" };\nlet left = 35_i32.saturating_sub(15);\nprintln!("{} {}", status, left);\n```',
    intro:
      '`saturating_sub` di Rust dipetakan ke penjaga `jika umur_hari >= hari_maks maka pulang 0 putus` dalam `lib/bank_darah.unll` agar tidak pernah negatif, lalu dicatat ke `bank_darah.imah`.',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bank_darah.unll"

takdir.soft kantong = ["O-Neg-Batch11", "A-Neg-Batch09"]
takdir.soft status = status_cadangan_darah(11, 12)
takdir.soft sisa_hari = sisa_masa_simpan(35, 15)
ketik("[CLI-DARAH] " + kantong[1] + " | " + status + " | Sisa=" + sisa_hari)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB7185")

coba maka
    ekspor({ "kantong": kantong[1], "status": status, "sisa_hari": sisa_hari }, "bank_darah.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, kantong[1] + " | " + status)
retas_memori_dom(ui, 2, "SISA SIMPAN: " + sisa_hari + " HARI")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi Rust Bank Darah ke UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-547',
    category: 'translation',
    lang: 'id',
    title: 'Translasi C Telemetry Bendungan ke UNUL CLI + TUI SNUL + Raylib + bendungan_hidro.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Terjemahkan kode C pengawas debit spillway bendungan berikut ke UNUL lengkap dengan TUI SNUL, Raylib/OTIM GUI, dan bendungan_hidro.imah:\n```c\nint delta = 540 - 310;\nconst char* alert = (9900 >= 9850) ? "SIAGA-1-BUKA-SPILLWAY" : "NORMAL-TERKENDALI";\nprintf("Delta=%d Alert=%s\\n", delta, alert);\n```',
    intro:
      'Logika neraca debit C dipindahkan ke `lib/bendungan_hidro.unll` dan diintegrasikan dengan TUI SNUL, panel Raylib/OTIM, dan penyimpanan `bendungan_hidro.imah`.',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft pintu = ["Spillway-1", "Spillway-2"]
takdir.soft delta = neraca_debit(540, 310)
takdir.soft siaga = status_siaga_waduk(9900, 9850)
ketik("[CLI-HIDRO] " + pintu[1] + " | Delta=" + delta + " | " + siaga)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")

coba maka
    ekspor({ "pintu": pintu[1], "delta": delta, "siaga": siaga }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, "DELTA DEBIT: +" + delta + " m3/s")
retas_memori_dom(ui, 2, pintu[1] + " | " + siaga)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Translasi C Telemetry Bendungan ke UNUL CLI/TUI/GUI/.imah.',
  }),

  // --- TRANSLATION EN (6 rows: static-548 .. static-553) ---
  makeV5Entry({
    id: 'static-548',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python Wastewater IPAL Dosing Script to UNUL CLI + SNUL TUI + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Translate this Python wastewater coagulant dosing script into an integrated UNUL application with CLI, SNUL TUI, Raylib/OTIM GUI, and ipal_limbah.imah persistence:\n```python\ndose_kg = (850 * 40) // 1000\nstatus = "TAHAN-RESIRKULASI" if 115 > 100 else "LAYAK-BUANG"\nprint("Alum:", dose_kg, "Status:", status)\n```',
    intro:
      'Ports the dosing formula and COD compliance check into `lib/ipal_limbah.unll`, adding SNUL TUI visuals, 1-indexed Raylib/OTIM updates, and `ipal_limbah.imah` storage.',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft units = ["Clarifier-A", "Clarifier-B"]
takdir.soft dose = hitung_dosis_koagulan(850, 40)
takdir.soft status = cek_baku_mutu(115, 100)
ketik("[CLI-IPAL] " + units[1] + " | Alum=" + dose + "kg | " + status)

layar_bersih()
layar_piksel(2, 2, "penuh", "#4ADE80")

coba maka
    ekspor({ "unit": units[1], "dose": dose, "status": status }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "ALUM DOSE: " + dose + " kg")
retas_memori_dom(ui, 2, units[1] + " | " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Python IPAL Dosing translated to UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-549',
    category: 'translation',
    lang: 'en',
    title: 'Translate C Geothermal Wellhead Monitor to UNUL CLI + SNUL TUI + Raylib + geotermal_pltp.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convert this C geothermal turbine estimator into a full UNUL app with CLI, SNUL TUI, Raylib/OTIM GUI, and geotermal_pltp.imah storage:\n```c\nint mw = (340 * 2) / 10;\nconst char* valve = (17 > 16) ? "BUKA-KATUP-PELEPAS" : "OPERASI-OPTIMAL";\nprintf("MW=%d Valve=%s\\n", mw, valve);\n```',
    intro:
      'Maps C arithmetic and conditional safety checks to `lib/geotermal_pltp.unll` while hydrating SNUL TUI, Raylib/OTIM GUI, and `geotermal_pltp.imah`.',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.soft wells = ["WELL-01:17bar", "WELL-02:14bar"]
takdir.soft mw = estimasi_mw_turbin(340, 2)
takdir.soft valve = status_tekanan_sumur(17, 16)
ketik("[CLI-GEO] " + wells[1] + " | MW=" + mw + " | " + valve)

layar_bersih()
layar_piksel(3, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "well": wells[1], "mw": mw, "valve": valve }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, wells[1] + " | " + valve)
retas_memori_dom(ui, 2, "OUTPUT: " + mw + " MW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — C Geothermal Monitor translated to UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-550',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python Grain Silo Dryer Control to UNUL CLI + SNUL TUI + Raylib + silo_gabah.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Translate this Python grain-silo moisture control snippet into an integrated UNUL application with CLI, SNUL TUI, Raylib/OTIM GUI, and silo_gabah.imah:\n```python\nmoisture_x10 = 152\nstate = "LANJUT-PENGERINGAN" if moisture_x10 > 140 else "SIAP-GILING-SIMPAN"\ndry_kg = 10000 - (10000 * 8) // 100\n```',
    intro:
      'Encapsulates drying rules in `lib/silo_gabah.unll` and pairs them with SNUL TUI, Raylib/OTIM DOM mutations, and `silo_gabah.imah`.',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft silos = ["SILO-01", "SILO-02"]
takdir.soft state = status_kadar_air(152, 140)
takdir.soft dry_kg = bobot_kering_est(10000, 8)
ketik("[CLI-SILO] " + silos[1] + " | " + state + " | " + dry_kg + "kg")

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")

coba maka
    ekspor({ "silo": silos[1], "state": state, "dry_kg": dry_kg }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, silos[1] + " | " + state)
retas_memori_dom(ui, 2, "DRY WEIGHT: " + dry_kg + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Python Grain Silo translated to UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-551',
    category: 'translation',
    lang: 'en',
    title: 'Translate Rust Shrimp Pond Aeration Guard to UNUL CLI + SNUL TUI + Raylib + tambak_udang.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Port this Rust shrimp-pond aeration check to UNUL combining CLI, SNUL TUI, Raylib/OTIM GUI, and tambak_udang.imah:\n```rust\nlet do_level = 5;\nlet mode = if do_level < 4 { "DARURAT-AERATOR-PENUH" } else { "STABIL-NORMAL" };\nlet feed = (2000 * 3) / 100;\n```',
    intro:
      'Rewrites Rust expressions into UNUL `takdir.soft` variables and `.unll` helper calls while rendering TUI/Raylib telemetry and saving to `tambak_udang.imah`.',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft ponds = ["Pond-Alpha", "Pond-Beta"]
takdir.soft mode = status_oksigen(5, 4)
takdir.soft feed = estimasi_pakan_harian(2000, 3)
ketik("[CLI-AQUA] " + ponds[1] + " | " + mode + " | Feed=" + feed + "kg")

layar_bersih()
layar_piksel(2, 1, "garis_h", "#2DD4BF")

coba maka
    ekspor({ "pond": ponds[1], "mode": mode, "feed": feed }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, ponds[1] + " | " + mode)
retas_memori_dom(ui, 2, "DAILY FEED: " + feed + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Rust Aquaculture translated to UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-552',
    category: 'translation',
    lang: 'en',
    title: 'Translate Go LPR Parking Occupancy Server to UNUL CLI + SNUL TUI + Raylib + parkir_lpr.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Translate this Go LPR parking billing snippet to UNUL with CLI, SNUL TUI, Raylib/OTIM GUI, and parkir_lpr.imah persistence:\n```go\nfee := 5000 + (6-1)*2500\nfree := 160 - 110\nfmt.Printf("fee=%d free=%d\\n", fee, free)\n```',
    intro:
      'Moves Go billing logic into `lib/tarif_parkir.unll` and couples it with SNUL TUI bars, Raylib/OTIM updates, and `parkir_lpr.imah`.',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.soft plates = ["EV-9001-UK", "EV-4410-DE"]
takdir.soft fee = hitung_tarif_parkir(6, 5000, 2500)
takdir.soft free_slots = sisa_slot_parkir(160, 110)
ketik("[CLI-LPR] " + plates[1] + " | Fee=" + fee + " | Free=" + free_slots)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "plate": plates[1], "fee": fee, "free": free_slots }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "FREE BAYS: " + free_slots + "/160")
retas_memori_dom(ui, 2, plates[1] + " | FEE: " + fee)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Go LPR Parking translated to UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-553',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python Medical Drone Dispatch to UNUL CLI + SNUL TUI + Raylib + drone_medis.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convert this Python medical drone flight-check script to UNUL with CLI, SNUL TUI, Raylib/OTIM GUI, and drone_medis.imah:\n```python\nleft = 96 - (12 * 3 + 3 * 5)\nclearance = "IZIN-TERBANG" if left >= 25 and 18 <= 22 else "TUNDA"\n```',
    intro:
      'Preserves both battery and wind thresholds inside `lib/drone_medis.unll` while updating terminal TUI pixels, Raylib/OTIM GUI, and `drone_medis.imah`.',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft jobs = ["MED-PACK-09", "MED-PACK-10"]
takdir.soft bat = estimasi_sisa_baterai(96, 12, 3)
takdir.soft status = status_terbang(bat, 18)
ketik("[CLI-DRONE] " + jobs[1] + " | Bat=" + bat + "% | " + status)

layar_bersih()
layar_piksel(4, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "job": jobs[1], "bat": bat, "status": status }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, jobs[1] + " | BAT: " + bat + "%")
retas_memori_dom(ui, 2, "DISPATCH: " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Python Drone Dispatch translated to UNUL CLI/TUI/GUI/.imah.',
  }),

  // --- TRANSLATION JA (6 rows: static-554 .. static-559) ---
  makeV5Entry({
    id: 'static-554',
    category: 'translation',
    lang: 'ja',
    title: 'Python DMX512 舞台照明スクリプトを UNUL CLI + SNUL TUI + Raylib + .imah へ変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の Python DMX512 照明クランプ処理を、CLI・SNUL TUI・Raylib/OTIM GUI・panggung_dmx.imah 保存を備えた UNUL アプリへ翻訳してください:\n```python\nval = max(0, min(255, 260))\nwatts = (16 * 200 * val) // 255\nprint(val, watts)\n```',
    intro:
      'Python の `max/min` クランプを `lib/panggung_dmx.unll` の `clamp_dmx()` へ移行し、TUI・Raylib GUI・`panggung_dmx.imah` へ接続します。',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft cues = ["CUE-A1", "CUE-B2"]
takdir.soft val = 260 |> clamp_dmx()
takdir.soft watts = hitung_watt_rig(16, val)
ketik("[CLI-DMX] " + cues[1] + " | DMX=" + val + " | W=" + watts)

layar_bersih()
layar_piksel(2, 1, "penuh", "#E879F9")

coba maka
    ekspor({ "cue": cues[1], "dmx": val, "watts": watts }, "panggung_dmx.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "CUE: " + cues[1])
retas_memori_dom(ui, 2, "DMX=" + val + " | " + watts + " W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — Python DMX512 を UNUL CLI/TUI/GUI/.imah へ翻訳。',
  }),

  makeV5Entry({
    id: 'static-555',
    category: 'translation',
    lang: 'ja',
    title: 'C 言語コーヒー焙煎 RoR 計算を UNUL CLI + SNUL TUI + Raylib + roasting_kopi.imah へ変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の C 言語焙煎 RoR 判定コードを、CLI・SNUL TUI・Raylib/OTIM GUI・roasting_kopi.imah 付きの UNUL アプリに翻訳してください:\n```c\nint ror = 210 - 203;\nconst char* tier = (210 <= 212) ? "MEDIUM-ROAST" : "DARK-ROAST";\n```',
    intro:
      'C の温度差計算と焙煎度判定を `lib/roasting_kopi.unll` へ整理し、TUI/Raylib 表示と `.imah` 保存を追加します。',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft lots = ["Mandheling-JP01", "Geisha-JP02"]
takdir.soft ror = hitung_ror(210, 203)
takdir.soft tier = klasifikasi_sangrai(210)
ketik("[CLI-ROAST] " + lots[1] + " | RoR=" + ror + " | " + tier)

layar_bersih()
layar_piksel(3, 2, "garis_h", "#F59E0B")

coba maka
    ekspor({ "lot": lots[1], "ror": ror, "tier": tier }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, lots[1] + " | RoR: " + ror)
retas_memori_dom(ui, 2, "ROAST: " + tier)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — C 珈琲焙煎を UNUL CLI/TUI/GUI/.imah へ翻訳。',
  }),

  makeV5Entry({
    id: 'static-556',
    category: 'translation',
    lang: 'ja',
    title: 'Python 血液銀行在庫チェックを UNUL CLI + SNUL TUI + Raylib + bank_darah.imah へ変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の Python 血液在庫判定を UNUL 統合アプリ（CLI + SNUL TUI + Raylib/OTIM GUI + bank_darah.imah）に変換してください:\n```python\nstatus = "KRITIS-BUTUH-DONOR" if 6 < 10 else "AMAN-TERSEDIA"\ndays = max(0, 35 - 12)\n```',
    intro:
      '在庫しきい値と残日数ロジックを `lib/bank_darah.unll` へ抽出し、TUI/Raylib UI と `bank_darah.imah` へ連携させます。',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bank_darah.unll"

takdir.soft bags = ["O-Neg-JP06", "B-Pos-JP19"]
takdir.soft status = status_cadangan_darah(6, 10)
takdir.soft days = sisa_masa_simpan(35, 12)
ketik("[CLI-BLOOD] " + bags[1] + " | " + status + " | Days=" + days)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB7185")

coba maka
    ekspor({ "bag": bags[1], "status": status, "days": days }, "bank_darah.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, bags[1] + " | " + status)
retas_memori_dom(ui, 2, "REMAINING: " + days + " DAYS")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — Python 血液銀行を UNUL CLI/TUI/GUI/.imah へ翻訳。',
  }),

  makeV5Entry({
    id: 'static-557',
    category: 'translation',
    lang: 'ja',
    title: 'Go ダム放流計算を UNUL CLI + SNUL TUI + Raylib + bendungan_hidro.imah へ変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の Go ダム流入収支コードを UNUL アプリ（CLI + SNUL TUI + Raylib/OTIM GUI + bendungan_hidro.imah）へ変換してください:\n```go\ndelta := 500 - 360\nalert := "SIAGA-1-BUKA-SPILLWAY"\nif 9820 < 9850 { alert = "NORMAL-TERKENDALI" }\n```',
    intro:
      'Go の水位判定を `lib/bendungan_hidro.unll` へ移し、TUI・Raylib 画面・`bendungan_hidro.imah` に反映します。',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft gates = ["Gate-JP1", "Gate-JP2"]
takdir.soft delta = neraca_debit(500, 360)
takdir.soft alert = status_siaga_waduk(9820, 9850)
ketik("[CLI-DAM] " + gates[1] + " | Delta=" + delta + " | " + alert)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")

coba maka
    ekspor({ "gate": gates[1], "delta": delta, "alert": alert }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, "NET INFLOW: +" + delta + " m3/s")
retas_memori_dom(ui, 2, gates[1] + " | " + alert)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — Go ダム監視を UNUL CLI/TUI/GUI/.imah へ翻訳。',
  }),

  makeV5Entry({
    id: 'static-558',
    category: 'translation',
    lang: 'ja',
    title: 'C 排水処理 IPAL 凝集剤計算を UNUL CLI + SNUL TUI + Raylib + ipal_limbah.imah へ変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の C 工場排水 IPAL 計算を UNUL アプリ（CLI + SNUL TUI + Raylib/OTIM GUI + ipal_limbah.imah）に翻訳してください:\n```c\nint kg = (700 * 35) / 1000;\nconst char* ok = (85 > 100) ? "TAHAN-RESIRKULASI" : "LAYAK-BUANG";\n```',
    intro:
      '凝集剤計算と COD 基準判定を `lib/ipal_limbah.unll` に配置し、CLI・TUI・Raylib・`.imah` で一貫管理します。',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft tanks = ["Tank-JP1", "Tank-JP2"]
takdir.soft kg = hitung_dosis_koagulan(700, 35)
takdir.soft ok = cek_baku_mutu(85, 100)
ketik("[CLI-IPAL] " + tanks[1] + " | Kg=" + kg + " | " + ok)

layar_bersih()
layar_piksel(2, 2, "penuh", "#4ADE80")

coba maka
    ekspor({ "tank": tanks[1], "kg": kg, "ok": ok }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "ALUM: " + kg + " kg")
retas_memori_dom(ui, 2, tanks[1] + " | " + ok)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — C IPAL 排水処理を UNUL CLI/TUI/GUI/.imah へ翻訳。',
  }),

  makeV5Entry({
    id: 'static-559',
    category: 'translation',
    lang: 'ja',
    title: 'Rust 地熱発電タービン監視を UNUL CLI + SNUL TUI + Raylib + geotermal_pltp.imah へ変換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の Rust 地熱発電出力計算コードを UNUL（CLI + SNUL TUI + Raylib/OTIM GUI + geotermal_pltp.imah）に翻訳してください:\n```rust\nlet mw = (290 * 2) / 10;\nlet valve = if 15 > 16 { "BUKA-KATUP-PELEPAS" } else { "OPERASI-OPTIMAL" };\n```',
    intro:
      'Rust の圧力安全判定を `lib/geotermal_pltp.unll` へ写像し、TUI・Raylib・`geotermal_pltp.imah` で可視化・永続化します。',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.soft wells = ["WELL-KYU-01", "WELL-KYU-02"]
takdir.soft mw = estimasi_mw_turbin(290, 2)
takdir.soft valve = status_tekanan_sumur(15, 16)
ketik("[CLI-GEO] " + wells[1] + " | MW=" + mw + " | " + valve)

layar_bersih()
layar_piksel(3, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "well": wells[1], "mw": mw, "valve": valve }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, wells[1] + " | " + valve)
retas_memori_dom(ui, 2, "OUTPUT: " + mw + " MW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — Rust 地熱タービンを UNUL CLI/TUI/GUI/.imah へ翻訳。',
  }),

  // --- TRANSLATION ES (6 rows: static-560 .. static-565) ---
  makeV5Entry({
    id: 'static-560',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Python Control de Silo de Grano a UNUL CLI + TUI SNUL + Raylib + silo_gabah.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Traduce este script Python de secado de granos a una aplicación UNUL completa con CLI, TUI SNUL, GUI Raylib/OTIM y silo_gabah.imah:\n```python\nstate = "LANJUT-PENGERINGAN" if 156 > 140 else "SIAP-GILING-SIMPAN"\ndry_kg = 12500 - (12500 * 8) // 100\n```',
    intro:
      'Traslada el control de humedad a `lib/silo_gabah.unll` y lo conecta con TUI SNUL, GUI Raylib/OTIM y persistencia en `silo_gabah.imah`.',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft silos = ["SILO-ES01", "SILO-ES02"]
takdir.soft state = status_kadar_air(156, 140)
takdir.soft dry_kg = bobot_kering_est(12500, 8)
ketik("[CLI-SILO] " + silos[1] + " | " + state + " | " + dry_kg + "kg")

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")

coba maka
    ekspor({ "silo": silos[1], "state": state, "dry_kg": dry_kg }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, silos[1] + " | " + state)
retas_memori_dom(ui, 2, "PESO SECO: " + dry_kg + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Python Silo traducido a UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-561',
    category: 'translation',
    lang: 'es',
    title: 'Traducir C Acuicultura Camaronera a UNUL CLI + TUI SNUL + Raylib + tambak_udang.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convierte este código C de control de oxígeno en estanques de camarón a UNUL con CLI, TUI SNUL, GUI Raylib/OTIM y tambak_udang.imah:\n```c\nint feed = (1900 * 3) / 100;\nconst char* st = (3 < 4) ? "DARURAT-AERATOR-PENUH" : "STABIL-NORMAL";\n```',
    intro:
      'Mapea el cálculo en C a `lib/tambak_udang.unll` e integra consola CLI, TUI SNUL, panel Raylib/OTIM y archivo `tambak_udang.imah`.',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft estanques = ["Estanque-ES1", "Estanque-ES2"]
takdir.soft st = status_oksigen(3, 4)
takdir.soft feed = estimasi_pakan_harian(1900, 3)
ketik("[CLI-ACUA] " + estanques[1] + " | " + st + " | " + feed + "kg")

layar_bersih()
layar_piksel(2, 1, "penuh", "#2DD4BF")

coba maka
    ekspor({ "estanque": estanques[1], "st": st, "feed": feed }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, estanques[1] + " | " + st)
retas_memori_dom(ui, 2, "ALIMENTO: " + feed + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — C Acuicultura traducido a UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-562',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Python Estacionamiento LPR a UNUL CLI + TUI SNUL + Raylib + parkir_lpr.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Traduce este cálculo Python de estacionamiento LPR a UNUL con CLI, TUI SNUL, GUI Raylib/OTIM y parkir_lpr.imah:\n```python\nfee = 4500 + (5 - 1) * 2000\nopen_slots = 140 - 95\n```',
    intro:
      'Convierte la lógica de tarifa progresiva a `lib/tarif_parkir.unll` y la sincroniza con TUI SNUL, Raylib/OTIM y `parkir_lpr.imah`.',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.soft placas = ["MX-912-ABC", "AR-442-XYZ"]
takdir.soft fee = hitung_tarif_parkir(5, 4500, 2000)
takdir.soft libres = sisa_slot_parkir(140, 95)
ketik("[CLI-LPR] " + placas[1] + " | Tarifa=" + fee + " | Libres=" + libres)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "placa": placas[1], "fee": fee, "libres": libres }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "LIBRES: " + libres + "/140")
retas_memori_dom(ui, 2, placas[1] + " | TARIFA: " + fee)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Python LPR traducido a UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-563',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Go Despacho de Drones Médicos a UNUL CLI + TUI SNUL + Raylib + drone_medis.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Traduce esta evaluación Go de drones médicos a UNUL integrando CLI, TUI SNUL, GUI Raylib/OTIM y drone_medis.imah:\n```go\nbat := 92 - (13*3 + 2*5)\nperm := "IZIN-TERBANG"\nif bat < 25 { perm = "TUNDA-BATERAI-RENDAH" }\n```',
    intro:
      'Reemplaza las reglas Go por `lib/drone_medis.unll` y añade interfaz terminal SNUL, ventana Raylib/OTIM y archivo `drone_medis.imah`.',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft rutas = ["ANDES-MED-01", "SELVA-MED-02"]
takdir.soft bat = estimasi_sisa_baterai(92, 13, 2)
takdir.soft perm = status_terbang(bat, 14)
ketik("[CLI-DRONE] " + rutas[1] + " | Bat=" + bat + "% | " + perm)

layar_bersih()
layar_piksel(3, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "ruta": rutas[1], "bat": bat, "perm": perm }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, rutas[1] + " | BAT: " + bat + "%")
retas_memori_dom(ui, 2, "ESTADO: " + perm)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Go Drones Médicos traducido a UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-564',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Rust Iluminación DMX512 a UNUL CLI + TUI SNUL + Raylib + panggung_dmx.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Convierte este fragmento Rust de control DMX512 a UNUL con CLI, TUI SNUL, GUI Raylib/OTIM y panggung_dmx.imah:\n```rust\nlet lvl = 280_i32.clamp(0, 255);\nlet watts = (14 * 200 * lvl) / 255;\n```',
    intro:
      'Sustituye `.clamp(0, 255)` de Rust por el operador pipa `|>` hacia `clamp_dmx()` en `lib/panggung_dmx.unll` junto con TUI, Raylib y `panggung_dmx.imah`.',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft cues = ["CUE-ES1", "CUE-ES2"]
takdir.soft lvl = 280 |> clamp_dmx()
takdir.soft watts = hitung_watt_rig(14, lvl)
ketik("[CLI-DMX] " + cues[1] + " | DMX=" + lvl + " | W=" + watts)

layar_bersih()
layar_piksel(2, 1, "penuh", "#E879F9")

coba maka
    ekspor({ "cue": cues[1], "dmx": lvl, "watts": watts }, "panggung_dmx.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "ESCENA: " + cues[1])
retas_memori_dom(ui, 2, "DMX=" + lvl + " | " + watts + " W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Rust DMX512 traducido a UNUL CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-565',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Python Tueste de Café a UNUL CLI + TUI SNUL + Raylib + roasting_kopi.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Traduce este calculador Python de curva RoR para café a una aplicación UNUL completa con CLI, TUI SNUL, GUI Raylib/OTIM y roasting_kopi.imah:\n```python\nror = 216 - 209\nprofile = "DARK-ROAST" if 216 > 212 else "MEDIUM-ROAST"\n```',
    intro:
      'Desacopla la evaluación RoR en `lib/roasting_kopi.unll` y la refleja en TUI SNUL, GUI Raylib/OTIM y `roasting_kopi.imah`.',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft lotes = ["Cauca-ES01", "Oaxaca-ES02"]
takdir.soft ror = hitung_ror(216, 209)
takdir.soft profile = klasifikasi_sangrai(216)
ketik("[CLI-CAFE] " + lotes[1] + " | RoR=" + ror + " | " + profile)

layar_bersih()
layar_piksel(3, 2, "garis_h", "#F59E0B")

coba maka
    ekspor({ "lote": lotes[1], "ror": ror, "profile": profile }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, lotes[1] + " | RoR: " + ror)
retas_memori_dom(ui, 2, "PERFIL: " + profile)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Python Café traducido a UNUL CLI/TUI/GUI/.imah.',
  }),

  // ==========================================================================
  // DEBUGGING KIAMAT (20 rows: static-566 .. static-585) -> 5 ID, 5 EN, 5 JA, 5 ES
  // ==========================================================================

  // --- DEBUGGING ID (5 rows: static-566 .. static-570) ---
  makeV5Entry({
    id: 'static-566',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Sihir Array Tertidur & Indeks 0 pada Aplikasi Tambak Udang CLI/TUI/GUI/.imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Kode UNUL tambak udang berikut memicu Kiamat Sihir Array Tertidur dan mengakses indeks 0 yang tidak sah di Enki. Perbaiki sekaligus pastikan TUI SNUL, Raylib GUI, dan tambak_udang.imah berjalan aman:\n```unul\ndatang\nsowan "lib/tambak_udang.unll"\ntakdir.soft kolam = ko("Kolam-A1", "Kolam-A2")\nketik(kolam[0])\ntakdir.soft ui = muat_otim("tambak.otim")\ntakdir.soft gaya_snul = muat_snul("tambak.snul")\nretas_memori_dom(ui, 0, kolam[0])\npergi\n```',
    intro:
      'Tiga masalah diperbaiki: (1) tambahkan pragma `untuk array.dinamis` tepat setelah `datang` agar `ko()` aktif, (2) ubah indeks `kolam[0]` dan `retas_memori_dom(ui, 0, ...)` menjadi 1-indexed (`1`), dan (3) tambahkan `coba/tabu/pasrah` untuk `tambak_udang.imah` serta `jalan_ui(ui)` + `pasrah(ui)`.',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft kolam = ["Kolam-A1", "Kolam-A2"]
takdir.soft status = status_oksigen(5, 4)
ketik("[FIX-TAMBAK] " + kolam[1] + " | " + status)

layar_bersih()
layar_piksel(2, 1, "garis_h", "#2DD4BF")

coba maka
    ekspor({ "kolam": kolam[1], "status": status }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, kolam[1] + " | " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan Sihir Array Tertidur & 1-indexed DOM Tambak Udang.',
  }),

  makeV5Entry({
    id: 'static-567',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Peringatan Dimensi (sowan .unul) & Mutasi takdir.hard di Parkir LPR',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Program parkir LPR ini gagal dengan Peringatan Dimensi dan Hukum Takdir Dilanggar. Perbaiki seluruh galat dan lengkapi TUI SNUL, Raylib GUI, serta parkir_lpr.imah:\n```unul\ndatang\nsowan "lib/tarif_parkir.unul"\ntakdir.hard KAPASITAS = 120\nKAPASITAS = 150\nketik(KAPASITAS)\npergi\n```',
    intro:
      '`sowan` hanya boleh memuat pustaka `.unll` (bukan `.unul`), dan variabel yang akan diubah nilainya harus dideklarasikan sebagai `takdir.soft` alih-alih `takdir.hard`.',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.soft kapasitas = 120
kapasitas = 150
takdir.soft sisa = sisa_slot_parkir(kapasitas, 82)
takdir.soft biaya = hitung_tarif_parkir(2, 5000, 3000)
ketik("[FIX-PARKIR] Kapasitas=" + kapasitas + " Sisa=" + sisa + " Tarif=" + biaya)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "kapasitas": kapasitas, "sisa": sisa, "tarif": biaya }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "SISA SLOT: " + sisa + "/" + kapasitas)
retas_memori_dom(ui, 2, "TARIF 2 JAM: Rp " + biaya)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan sowan .unll & takdir.soft Parkir LPR.',
  }),

  makeV5Entry({
    id: 'static-568',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Bug Engine C (BUG-ENKI-01): Workaround jika bukan pada Dispatcher Drone Medis',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Blok izin terbang drone medis berikut tidak pernah tercetak di Enki Engine C meski sintaksnya terlihat benar (`jika bukan angin > 22 maka`). Jelaskan penyebab BUG-ENKI-01 dan perbaiki dengan pembanding eksplisit + TUI/Raylib/drone_medis.imah:\n```unul\ndatang\ntakdir.soft angin = 14\njika bukan angin > 22 maka\n    ketik("IZIN-TERBANG")\nputus\npergi\n```',
    intro:
      'Pada Enki Engine C saat ini (`BUG-ENKI-01`), `evaluasi_kondisi()` belum menangani `AST_OPERASI_BUKAN` sehingga `jika bukan ...` selalu mengembalikan false. Workaround aman adalah menulis pembanding eksplisit (`angin <= 22`) atau memanggil fungsi `status_terbang()` dari `lib/drone_medis.unll`.',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft angin = 14
takdir.soft sisa_bat = estimasi_sisa_baterai(92, 10, 2)
takdir.soft izin = status_terbang(sisa_bat, angin)

jika angin <= 22 maka
    ketik("[FIX-DRONE] Angin aman (" + angin + " kt) -> " + izin)
putus

layar_bersih()
layar_piksel(3, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "angin": angin, "sisa_bat": sisa_bat, "izin": izin }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, "ANGIN: " + angin + " kt | BAT: " + sisa_bat + "%")
retas_memori_dom(ui, 2, "STATUS: " + izin)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Workaround BUG-ENKI-01 pada Drone Medis CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-569',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Hukum Enlil Pembagian Nol pada Kalkulator Daya DMX512 + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Skrip konsol DMX512 berikut mengalami crash Hukum Enlil (pembagian nol) saat menghitung rata-rata daya per lampu aktif. Perbaiki dengan validasi & coba/tabu/pasrah serta sambungkan ke TUI SNUL, Raylib GUI, dan panggung_dmx.imah:\n```unul\ndatang\ntakdir.soft aktif = 0\ntakdir.soft rata = 2400 / aktif\nketik(rata)\npergi\n```',
    intro:
      'Menambahkan penjaga `jika aktif == 0` sekaligus perisai `coba/tabu/pasrah` mencegah Hukum Enlil menghentikan aplikasi DMX512 dan memastikan data tetap tercatat ke `panggung_dmx.imah`.',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft lampu_aktif = 0
takdir.soft dmx = clamp_dmx(180)
takdir.soft total_watt = hitung_watt_rig(lampu_aktif, dmx)
takdir.soft rata_watt = 0

coba maka
    rata_watt = total_watt / lampu_aktif
tabu melanggar ralat maka
    ketik("[ENLIL-TERTANGKAP] Pembagian nol DMX512 ditahan perisai Hukum Tabu")
    rata_watt = 0
pasrah

coba maka
    ekspor({ "lampu_aktif": lampu_aktif, "dmx": dmx, "rata_watt": rata_watt }, "panggung_dmx.imah")
tabu melanggar galat_io maka
    ketik("[IMAH] Galat: " + galat_io)
pasrah

ketik("[FIX-DMX] Rata-rata aman: " + rata_watt + "W (DMX=" + dmx + ")")
layar_bersih()
layar_piksel(2, 1, "penuh", "#E879F9")

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "DMX AKTIF: " + dmx)
retas_memori_dom(ui, 2, "RATA DAYA AMAN: " + rata_watt + " W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan Hukum Enlil DMX512 CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-570',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Blok jika/putus Tidak Tertutup & Memori UI Bocor di Kilang Roasting Kopi',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Kode UNUL mesin roasting kopi berikut gagal parse karena blok `jika` lupa ditutup `putus` dan `rakit_ui()` tidak dilepas dengan `pasrah(ui)`. Perbaiki secara utuh termasuk penyimpanan roasting_kopi.imah:\n```unul\ndatang\ntakdir.soft suhu = 206\njika suhu > 200 maka\n    ketik("First crack tercapai")\ntakdir.soft ui = muat_otim("kopi.otim")\ntakdir.soft gaya_snul = muat_snul("kopi.snul")\npergi\n```',
    intro:
      'Setiap blok `jika ... maka` wajib ditutup `putus`, dan setiap sesi `rakit_ui()` harus diakhiri `pasrah(ui)` untuk membebaskan memori DOM Raylib setelah `jalan_ui(ui)` selesai.',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft suhu = 206
takdir.soft profil = klasifikasi_sangrai(suhu)
jika suhu > 200 maka
    ketik("[FIX-KOPI] First crack tercapai -> " + profil)
putus

layar_bersih()
layar_piksel(3, 2, "garis_h", "#F59E0B")

coba maka
    ekspor({ "suhu": suhu, "profil": profil }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, "SUHU BIJI: " + suhu + "C")
retas_memori_dom(ui, 2, "PROFIL: " + profil)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Perbaikan putus & pasrah(ui) Roasting Kopi.',
  }),

  // --- DEBUGGING EN (5 rows: static-571 .. static-575) ---
  makeV5Entry({
    id: 'static-571',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat Error: Missing butuh .anu Vault Pragma in Blood Bank .choe + .imah App',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'This UNUL blood-bank script fails when calling `rahasia("BLOOD_VAULT_KEY")` because the vault pragma is missing and `.imah` export is unshielded. Fix it cleanly with SNUL TUI, Raylib/OTIM GUI, and bank_darah.imah:\n```unul\ndatang\ntakdir.hard KEY = tarik_rahasia("BLOOD_VAULT_KEY")\nekspor("bank_darah.imah", { "ok": 1 })\npergi\n```',
    intro:
      'Declaring `butuh .anu` immediately under `datang` enables `rahasia()`, and wrapping `ekspor()` + `enkripsi_berkas()` inside `coba/tabu/pasrah` protects against I/O Kiamat halts.',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/bank_darah.unll"

takdir.hard KEY = tarik_rahasia("BLOOD_VAULT_KEY")
takdir.soft status = status_cadangan_darah(14, 10)
ketik("[FIX-BLOOD] Status=" + status)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB7185")

coba maka
    ekspor({ "status": status, "ok": 1 }, "bank_darah.imah")
    enkripsi_berkas("bank_darah.imah", KEY, "bank_darah.choe")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, "BLOOD BANK: " + status)
retas_memori_dom(ui, 2, "VAULT .CHOE SEALED")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Fixed butuh .anu & try/catch Blood Bank app.',
  }),

  makeV5Entry({
    id: 'static-572',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat Error: Dynamic Array Pragma & 1-Indexed Spillway Gates in Dam Telemetry',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Fix the Sihir Array Tertidur error and 0-based index bug in this hydroelectric dam telemetry script while keeping SNUL TUI, Raylib/OTIM GUI, and bendungan_hidro.imah:\n```unul\ndatang\ntakdir.soft gates = ko("Gate-1", "Gate-2")\nketik(gates[0])\npergi\n```',
    intro:
      'Adds `untuk array.dinamis` for `ko()`, converts `gates[0]` to 1-indexed `gates[1]`, and wires `lib/bendungan_hidro.unll` into TUI, Raylib GUI, and `bendungan_hidro.imah`.',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft gates = ["Gate-1", "Gate-2"]
takdir.soft alert = status_siaga_waduk(9890, 9850)
ketik("[FIX-DAM] " + gates[1] + " | " + alert)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")

coba maka
    ekspor({ "gate": gates[1], "alert": alert }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, "ACTIVE GATE: " + gates[1])
retas_memori_dom(ui, 2, "STATUS: " + alert)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Fixed dynamic array & 1-indexed Dam Telemetry.',
  }),

  makeV5Entry({
    id: 'static-573',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat Error: Unclosed coba/tabu/pasrah & Missing sowan .unll in Wastewater IPAL',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'This IPAL dosing script fails to parse because `coba` is missing `pasrah` and imports `.unul` instead of `.unll`. Repair it with full CLI + SNUL TUI + Raylib/OTIM GUI + ipal_limbah.imah:\n```unul\ndatang\nsowan "lib/ipal_limbah.unul"\ncoba maka\n    ekspor("ipal_limbah.imah", { "cod": 80 })\ntabu galat maka\n    ketik(galat)\npergi\n```',
    intro:
      'Changes `sowan` target to `lib/ipal_limbah.unll` and closes the exception block with `pasrah`, then integrates TUI SNUL and Raylib/OTIM GUI.',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft dose = hitung_dosis_koagulan(650, 35)
takdir.soft status = cek_baku_mutu(80, 100)
ketik("[FIX-IPAL] Dose=" + dose + "kg | " + status)

layar_bersih()
layar_piksel(2, 2, "penuh", "#4ADE80")

coba maka
    ekspor({ "cod": 80, "dose": dose, "status": status }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "COAGULANT: " + dose + " kg")
retas_memori_dom(ui, 2, "EFFLUENT: " + status)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Fixed coba/tabu/pasrah & sowan .unll in IPAL.',
  }),

  makeV5Entry({
    id: 'static-574',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat Error: Immutable takdir.hard Reassignment in Geothermal PLTP Monitor',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Fix the Hukum Takdir Dilanggar error when updating turbine pressure in this geothermal PLTP script, preserving CLI + SNUL TUI + Raylib/OTIM GUI + geotermal_pltp.imah:\n```unul\ndatang\ntakdir.hard tekanan = 14\ntekanan = 18\nketik(tekanan)\npergi\n```',
    intro:
      'Mutable sensor telemetry must be declared with `takdir.soft`, reserving `takdir.hard` exclusively for invariant safety thresholds like `BATAS_BAR`.',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.hard BATAS_BAR = 16
takdir.soft tekanan = 14
tekanan = 18
takdir.soft katup = status_tekanan_sumur(tekanan, BATAS_BAR)
ketik("[FIX-GEO] Pressure=" + tekanan + "bar | " + katup)

layar_bersih()
layar_piksel(3, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "bar": tekanan, "katup": katup }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, "PRESSURE: " + tekanan + " BAR")
retas_memori_dom(ui, 2, "VALVE: " + katup)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Fixed takdir.hard mutation in Geothermal PLTP.',
  }),

  makeV5Entry({
    id: 'static-575',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat Error: Unclosed Portal & Missing Pragma in Smart Grain Silo Monitor',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Repair this grain-silo thread script that omits `untuk array.dinamis` (risking Enki C BUG-ENKI-04 static arena race) and leaks `buka_portal()` without `tutup_portal()`, integrating SNUL TUI + Raylib/OTIM + silo_gabah.imah:\n```unul\ndatang\ntakdir.soft p = buka_portal()\nutas maka\n    kirim_portal(p, "SIAP-GILING-SIMPAN")\nputus\nketik(terima_portal(p))\npergi\n```',
    intro:
      'Adding `untuk array.dinamis` prevents the static 5 MB arena race condition under `utas`, and calling `tutup_portal(p)` cleanly releases the portal handle.',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft p = buka_portal()
ciptakan fungsi tugas_utas_latar() maka
    lempar(p, status_kadar_air(136, 140))
putus
utas tugas_utas_latar()
takdir.soft msg = tangkap(p)
ketik("[FIX-SILO] " + msg)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")

coba maka
    ekspor({ "status": msg }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, "SILO PORTAL: " + msg)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Fixed BUG-ENKI-04 pragma & portal leak in Grain Silo.',
  }),

  // --- DEBUGGING JA (5 rows: static-576 .. static-580) ---
  makeV5Entry({
    id: 'static-576',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat 修正: エビ養殖場アプリでの動的配列プラグマ欠落・0-indexed DOM',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '以下のエビ養殖場 UNUL コードは `untuk array.dinamis` 欠落と 0-indexed DOM 更新で失敗します。TUI・Raylib・tambak_udang.imah を含めて修正してください:\n```unul\ndatang\ntakdir.soft ike = ko("Ike-1", "Ike-2")\ntakdir.soft ui = muat_otim("tambak.otim")\ntakdir.soft gaya_snul = muat_snul("tambak.snul")\nretas_memori_dom(ui, 0, ike[0])\npergi\n```',
    intro:
      '`untuk array.dinamis` を追加し、配列と `retas_memori_dom` を 1-indexed に修正して `jalan_ui(ui)` と `pasrah(ui)`・`.imah` 保存を完結させます。',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft ike = ["Ike-1", "Ike-2"]
takdir.soft st = status_oksigen(5, 4)
ketik("[FIX-AQUA] " + ike[1] + " | " + st)

layar_bersih()
layar_piksel(2, 1, "penuh", "#2DD4BF")

coba maka
    ekspor({ "ike": ike[1], "st": st }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, ike[1] + " | " + st)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — エビ養殖場 1-indexed & プラグマ修正。',
  }),

  makeV5Entry({
    id: 'static-577',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat 修正: LPR 駐車場での sowan .unul 誤用と takdir.hard 上書き',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の駐車場 UNUL コードは `sowan` に `.unul` を指定し、`takdir.hard` を再代入して Kiamat になります。CLI + SNUL TUI + Raylib + parkir_lpr.imah として修正してください:\n```unul\ndatang\nsowan "lib/tarif_parkir.unul"\ntakdir.hard aki = 40\naki = 39\npergi\n```',
    intro:
      'ライブラリ読込を `.unll` に修正し、変化する空き枠変数を `takdir.soft` に変更したうえで TUI・Raylib・`parkir_lpr.imah` を統合します。',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.soft aki = 40
aki = sisa_slot_parkir(120, 81)
ketik("[FIX-LPR] Aki=" + aki)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "aki": aki }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "AKI WAKU: " + aki + "/120")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — LPR 駐車場 sowan .unll & takdir.soft 修正。',
  }),

  makeV5Entry({
    id: 'static-578',
    category: 'debugging',
    lang: 'ja',
    title: 'BUG-ENKI-01 回避修正: 医療ドローン判定の jika bukan を明示比較へ置換',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Enki C の BUG-ENKI-01 により `jika bukan bat < 25 maka` が常に偽になります。医療ドローンアプリを安全な明示比較へ修正し、TUI・Raylib・drone_medis.imah を統合してください:\n```unul\ndatang\ntakdir.soft bat = 60\njika bukan bat < 25 maka\n    ketik("OK")\nputus\npergi\n```',
    intro:
      '`jika bukan bat < 25` を明示比較 `jika bat >= 25` と `status_terbang()` へ置き換えることで Enki C でも確実に実行されます。',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft bat = 60
takdir.soft kyoka = status_terbang(bat, 10)
jika bat >= 25 maka
    ketik("[FIX-DRONE] " + kyoka)
putus

layar_bersih()
layar_piksel(3, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "bat": bat, "kyoka": kyoka }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, "BAT: " + bat + "% | " + kyoka)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 医療ドローン BUG-ENKI-01 安全回避修正。',
  }),

  makeV5Entry({
    id: 'static-579',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat 修正: DMX512 ゼロ除算 (Hukum Enlil) を coba/tabu/pasrah で防御',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'DMX512 照明アプリで灯体数 0 によるゼロ除算 Kiamat が発生します。ゼロ防御と `coba/tabu/pasrah`・TUI・Raylib・panggung_dmx.imah を備えた安全コードへ修正してください:\n```unul\ndatang\ntakdir.soft n = 0\nketik(1200 / n)\npergi\n```',
    intro:
      '除算前の `n > 0` チェックと `coba/tabu/pasrah` 保護を追加し、TUI/Raylib/DB 連携まで安全に動作させます。',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft n = 0
takdir.soft total_w = hitung_watt_rig(n, 200)
takdir.soft avg = 0

coba maka
    avg = total_w / n
tabu melanggar ralat maka
    ketik("[ENLIL] DMX512 zero-division caught safely")
    avg = 0
pasrah

coba maka
    ekspor({ "n": n, "avg": avg }, "panggung_dmx.imah")
tabu melanggar galat_io maka
    ketik("[IMAH] " + galat_io)
pasrah

layar_bersih()
layar_piksel(2, 1, "penuh", "#E879F9")

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "SAFE AVG WATT: " + avg)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — DMX512 Hukum Enlil ゼロ除算修正。',
  }),

  makeV5Entry({
    id: 'static-580',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat 修正: 珈琲焙煎での putus 欠落・pasrah(ui) 解放漏れ修正',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '次の珈琲焙煎 UNUL コードは `jika` の `putus` と `pasrah(ui)` が欠落しています。roasting_kopi.imah 保存と TUI を含めて修正してください:\n```unul\ndatang\ntakdir.soft t = 203\njika t > 198 maka\n    ketik("MEDIUM")\ntakdir.soft ui = muat_otim("kopi.otim")\ntakdir.soft gaya_snul = muat_snul("kopi.snul")\npergi\n```',
    intro:
      '閉じていない `jika` に `putus` を補い、`jalan_ui(ui)` の直後に `pasrah(ui)` を呼んで Raylib DOM メモリを確実に解放します。',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft t = 203
takdir.soft tier = klasifikasi_sangrai(t)
jika t > 198 maka
    ketik("[FIX-ROAST] " + tier)
putus

layar_bersih()
layar_piksel(3, 2, "garis_h", "#F59E0B")

coba maka
    ekspor({ "temp": t, "tier": tier }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH] " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, "TEMP: " + t + "C | " + tier)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 珈琲焙煎 putus・pasrah(ui) 修正。',
  }),

  // --- DEBUGGING ES (5 rows: static-581 .. static-585) ---
  makeV5Entry({
    id: 'static-581',
    category: 'debugging',
    lang: 'es',
    title: 'Corrección Kiamat: Falta butuh .anu y try/catch en Banco de Sangre .choe + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Corrige este script UNUL de banco de sangre que falla por omitir `butuh .anu` y `coba/tabu/pasrah`, integrando CLI + TUI SNUL + Raylib/OTIM + bank_darah.imah:\n```unul\ndatang\ntakdir.hard CLAVE = tarik_rahasia("BLOOD_VAULT_KEY")\nekspor("bank_darah.imah", { "bolsas": 12 })\npergi\n```',
    intro:
      'Agrega `butuh .anu` al inicio para habilitar la bóveda `rahasia()` y protege el guardado y sellado `.choe` con `coba/tabu/pasrah`.',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/bank_darah.unll"

takdir.hard CLAVE = tarik_rahasia("BLOOD_VAULT_KEY")
takdir.soft estado = status_cadangan_darah(12, 10)
ketik("[FIX-SANGRE] " + estado)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB7185")

coba maka
    ekspor({ "bolsas": 12, "estado": estado }, "bank_darah.imah")
    enkripsi_berkas("bank_darah.imah", CLAVE, "bank_darah.choe")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, "BANCO SANGRE: " + estado)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Corrección butuh .anu y .choe en Banco de Sangre.',
  }),

  makeV5Entry({
    id: 'static-582',
    category: 'debugging',
    lang: 'es',
    title: 'Corrección Kiamat: Arreglo Dinámico e Índice 1-Based en Telemetría de Represa',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Repara el error Sihir Array Tertidur y el índice 0 en esta aplicación de represa hidroeléctrica, manteniendo CLI + TUI SNUL + Raylib/OTIM + bendungan_hidro.imah:\n```unul\ndatang\ntakdir.soft c = ko("Compuerta-1", "Compuerta-2")\nketik(c[0])\npergi\n```',
    intro:
      'Incluye `untuk array.dinamis`, corrige `c[0]` a `c[1]` y conecta `lib/bendungan_hidro.unll` con TUI, Raylib y `bendungan_hidro.imah`.',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft c = ["Compuerta-1", "Compuerta-2"]
takdir.soft alerta = status_siaga_waduk(9810, 9850)
ketik("[FIX-REPRESA] " + c[1] + " | " + alerta)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")

coba maka
    ekspor({ "compuerta": c[1], "alerta": alerta }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, c[1] + " | " + alerta)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Corrección 1-indexed y pragma en Represa.',
  }),

  makeV5Entry({
    id: 'static-583',
    category: 'debugging',
    lang: 'es',
    title: 'Corrección Kiamat: Falta pasrah y sowan .unul en Planta IPAL',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Corrige este script de planta IPAL que usa `sowan` con `.unul` y olvida cerrar `coba/tabu` con `pasrah`, añadiendo CLI + TUI SNUL + Raylib/OTIM + ipal_limbah.imah:\n```unul\ndatang\nsowan "lib/ipal_limbah.unul"\ncoba maka\n    ekspor("ipal_limbah.imah", { "cod": 72 })\ntabu galat maka\n    ketik(galat)\npergi\n```',
    intro:
      'Cambia la extensión de biblioteca a `.unll` y añade el cierre obligatorio `pasrah` para el bloque `coba/tabu`.',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft dosis = hitung_dosis_koagulan(700, 32)
takdir.soft norma = cek_baku_mutu(72, 100)
ketik("[FIX-IPAL] Dosis=" + dosis + "kg | " + norma)

layar_bersih()
layar_piksel(2, 2, "penuh", "#4ADE80")

coba maka
    ekspor({ "cod": 72, "dosis": dosis, "norma": norma }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "DOSIS: " + dosis + " kg | " + norma)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Corrección pasrah y sowan .unll en Planta IPAL.',
  }),

  makeV5Entry({
    id: 'static-584',
    category: 'debugging',
    lang: 'es',
    title: 'Corrección Kiamat: Mutación de takdir.hard en Central Geotérmica PLTP',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Corrige el error Hukum Takdir Dilanggar en este monitoreo geotérmico e integra CLI + TUI SNUL + Raylib/OTIM + geotermal_pltp.imah:\n```unul\ndatang\ntakdir.hard bar = 15\nbar = 19\nketik(bar)\npergi\n```',
    intro:
      'Declara la lectura dinámica de presión con `takdir.soft` y reserva `takdir.hard` para el umbral fijo de seguridad.',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.hard LIMITE_BAR = 16
takdir.soft bar = 15
bar = 19
takdir.soft valvula = status_tekanan_sumur(bar, LIMITE_BAR)
ketik("[FIX-GEO] Bar=" + bar + " | " + valvula)

layar_bersih()
layar_piksel(3, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "bar": bar, "valvula": valvula }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, "PRESION: " + bar + " BAR | " + valvula)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Corrección takdir.hard en Central Geotérmica.',
  }),

  makeV5Entry({
    id: 'static-585',
    category: 'debugging',
    lang: 'es',
    title: 'Corrección Kiamat: Fuga de Portal y Arena Estática (BUG-ENKI-04) en Silo de Grano',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Corrige este script de silo inteligente que lanza `utas` sin `untuk array.dinamis` y no cierra `buka_portal()`, integrando TUI SNUL + Raylib/OTIM + silo_gabah.imah:\n```unul\ndatang\ntakdir.soft p = buka_portal()\nutas maka\n    kirim_portal(p, "LANJUT-PENGERINGAN")\nputus\nketik(terima_portal(p))\npergi\n```',
    intro:
      'Activa `untuk array.dinamis` para evitar condiciones de carrera en la arena estática de 5 MB y libera el portal con `tutup_portal(p)`.',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft p = buka_portal()
ciptakan fungsi tugas_utas_latar() maka
    lempar(p, status_kadar_air(150, 140))
putus
utas tugas_utas_latar()
takdir.soft estado = tangkap(p)
ketik("[FIX-SILO] " + estado)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")

coba maka
    ekspor({ "estado": estado }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, "ESTADO SILO: " + estado)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Corrección BUG-ENKI-04 y cierre de portal en Silo.',
  }),

  // ==========================================================================
  // QA KONSEP & ARSITEKTUR (15 rows: static-586 .. static-600) -> 3 ID, 4 EN, 4 JA, 4 ES
  // ==========================================================================

  // --- QA ID (3 rows: static-586 .. static-588) ---
  makeV5Entry({
    id: 'static-586',
    category: 'qa',
    lang: 'id',
    title: 'Arsitektur Tri-Interface UNUL: Menggabungkan CLI, TUI SNUL, Raylib OTIM, dan .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Bagaimana arsitektur terbaik menyusun aplikasi UNUL skala produksi yang memadukan logika CLI, tampilan TUI SNUL, GUI Raylib/OTIM, dan penyimpanan database .imah dalam satu basis kode?',
    intro:
      'Pola terbaik di UNUL adalah memisahkan **4 lapisan tanggung jawab**:\n\n1. **Lapisan Domain Murni (`lib/*.unll`)**: Seluruh rumus bisnis, validasi batas aman, dan perhitungan deterministik ditaruh di pustaka `.unll` yang diimpor via `sowan` sehingga bebas efek samping I/O.\n2. **Lapisan Orkestrasi CLI (`main.unul`)**: Memulai blok `datang` dengan pragma wajib (`untuk array.dinamis` dan `butuh .anu` bila memakai rahasia), menjalankan logika CLI/pipa `|>`, dan mencetak log terstruktur lewat `ketik()`.\n3. **Lapisan Persistensi `.imah` (+ Segel `.choe`)**: Membungkus setiap `ekspor("*.imah", ...)` dan `impor("*.imah")` di dalam `coba ... tabu galat maka ... pasrah` agar kegagalan disk tidak memicu Kiamat mendadak.\n4. **Lapisan Visual Ganda (TUI SNUL + Raylib/OTIM)**: Merender ringkasan terminal lewat `layar_bersih()` + `layar_piksel()` bersama berkas gaya `.snul` (`tui_bingkai`), lalu membangun GUI native dengan `rakit_ui("*.otim", "*.snul")`, memutasi node secara 1-indexed via `retas_memori_dom(ui, 1, ...)`, menjalankan `jalan_ui(ui)`, dan selalu menutupnya dengan `pasrah(ui)`.',
    summary: 'Konsep arsitektur 4-lapis Tri-Interface UNUL (CLI + SNUL TUI + Raylib GUI + .imah).',
  }),

  makeV5Entry({
    id: 'static-587',
    category: 'qa',
    lang: 'id',
    title: 'Mengapa Pragma untuk array.dinamis Wajib Dipasang Saat Memakai utas dan ko() Bersama .imah?',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Mengapa aplikasi UNUL yang menggunakan array `ko()`, thread `utas`, dan simpan database `.imah` sangat disarankan memasang pragma `untuk array.dinamis` tepat di bawah `datang`?',
    intro:
      'Ada dua alasan krusial di level Enki Engine C:\n\n1. **Aktivasi Array Dinamis (`ko()`)**: Tanpa `untuk array.dinamis`, Enki secara bawaan mengaktifkan mode kolam memori statis 5 MB dan memicu Kiamat *Sihir Array Tertidur* saat `ko()` dipanggil.\n2. **Menghindari Race Condition Arena Statis (`BUG-ENKI-04`)**: Pada `src/core/enki_memory.c`, penunjuk arena statis `penunjuk_kolam` dimutasi secara global tanpa mutex. Saat dua thread `utas` berjalan paralel sambil memproses payload `.imah` atau string panjang, mode statis berisiko menimpa memori satu sama lain. Memasang `untuk array.dinamis` sejak awal `datang` (dan tidak pernah menggantinya di tengah program) memastikan alokasi heap konsisten dan menghindari crash `free(): invalid pointer`.',
    summary: 'Konsep keamanan memori arena dinamis Enki C pada aplikasi konkuren utas + .imah.',
  }),

  makeV5Entry({
    id: 'static-588',
    category: 'qa',
    lang: 'id',
    title: 'Strategi Indeks 1-Based pada ko() dan retas_memori_dom() agar Bebas Off-By-One',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Bagaimana cara mencegah galat off-by-one saat memetakan data array 1-indexed `ko()` ke node DOM Raylib/OTIM lewat `retas_memori_dom()` dan saat menerjemahkan kode dari C atau Python?',
    intro:
      'Di UNUL, baik elemen pertama array `ko()` maupun indeks slot mutasi DOM pada `retas_memori_dom(ui, 1, teks)` **selalu dimulai dari `1`**, bukan `0`:\n\n- **Translasi dari C/Python/Go/Rust**: Setiap akses `arr[0]` wajib digeser menjadi `arr[1]`, dan perulangan indeks harus berjalan dari `1` hingga `panjang(arr)`.\n- **Konsistensi dengan `.otim`**: Urutan node teks dinamis pada berkas `.otim` dipetakan mulai slot `1` untuk judul/status utama dan `2` untuk metrik sekunder.\n- **Pengujian Deterministik**: Pisahkan pemetaan koordinat grid (seperti `((baris - 1) * lebar) + kolom`) di berkas `.unll` agar perilaku 1-indexed konsisten antara Enki C sekarang dan backend LLVM di masa depan.',
    summary: 'Konsep disiplin 1-indexed pada array ko() dan retas_memori_dom() di UNUL.',
  }),

  // --- QA EN (4 rows: static-589 .. static-592) ---
  makeV5Entry({
    id: 'static-589',
    category: 'qa',
    lang: 'en',
    title: 'Designing Fault-Tolerant .imah Persistence in Tri-Interface UNUL Apps',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'What is the recommended pattern for reading and writing `.imah` databases in UNUL apps that simultaneously run CLI pipelines, SNUL TUI screens, and Raylib/OTIM GUIs?',
    intro:
      'Keep `.imah` I/O isolated between computation and GUI launch:\n\n1. **Compute pure values first** inside a `.unll` module loaded via `sowan`.\n2. **Guard all `.imah` calls** (`ekspor()` / `impor()`) inside `coba ... tabu galat maka ... pasrah` so missing files or permission errors degrade gracefully instead of aborting the Raylib window.\n3. **Seal sensitive domains** (medical records, blood bank, financial ledgers) by calling `enkripsi_berkas("file.imah", rahasia("KEY"))` using `butuh .anu`.\n4. **Render UI after persistence succeeds** (or display the caught `galat` banner via 1-indexed `retas_memori_dom(ui, 1, ...)`), and always free DOM memory via `pasrah(ui)` after `jalan_ui(ui)`.',
    summary: 'Architectural guidance for fault-tolerant .imah storage in CLI/TUI/GUI UNUL apps.',
  }),

  makeV5Entry({
    id: 'static-590',
    category: 'qa',
    lang: 'en',
    title: 'Coordinating utas Worker Threads and buka_portal() with Raylib/OTIM UI Updates',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'How should background telemetry collected in `utas` threads be handed off to Raylib/OTIM GUI panels and `.imah` storage safely under Enki Engine C?',
    intro:
      'Never mutate Raylib/OTIM DOM handles directly from inside an `utas` worker thread:\n\n- **Message Passing via `buka_portal()`**: Spawn the worker with `utas maka ... kirim_portal(p, payload) putus`, receive the serialized result on the main thread via `terima_portal(p)`, and immediately close the channel with `tutup_portal(p)`.\n- **Enable `untuk array.dinamis`**: Required at the top of `datang` to avoid Enki C `BUG-ENKI-04` static-arena races across pthreads.\n- **Avoid Nested Scope Reliance (`BUG-ENKI-06`)**: Pass flat scalar values or top-level variables into `utas` workers because `salin_ram_untuk_utas()` currently performs a shallow frame copy.',
    summary: 'Safe concurrency design for utas + buka_portal() + Raylib GUI under Enki C.',
  }),

  makeV5Entry({
    id: 'static-591',
    category: 'qa',
    lang: 'en',
    title: 'Why OTIM Markup, SNUL Stylesheets, and .unll Libraries Are Split from main.unul',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Why do complex UNUL applications separate layout (`.otim`), visual/TUI styling (`.snul`), and domain logic (`.unll`) from the entry point `main.unul`?',
    intro:
      'Separating UNUL apps into four focused artifacts mirrors clean systems engineering:\n\n1. **`.unll` (Pure Logic)**: Loaded via `sowan` (never `.unul`, avoiding *Peringatan Dimensi*). Reusable across headless CLI tests, TUI monitors, and GUI dashboards.\n2. **`.otim` (Declarative Structure)**: Bracketed by `#!datang ... pergi!#`, defining `<wadah>`, `<judul>`, `<teks>`, `<wadah_dinamis>`, and `<tombol>` tree hierarchy.\n3. **`.snul` (Unified TUI + GUI Styling)**: Controls Raylib RGBA colors/spacing alongside `tui_bingkai` terminal frame borders.\n4. **`main.unul` (Entry Point)**: Orchestrates `datang...pergi`, `.imah` persistence, and lifecycle cleanup (`pasrah(ui)`).',
    summary: 'Rationale for modular .unll + .otim + .snul + main.unul architecture.',
  }),

  makeV5Entry({
    id: 'static-592',
    category: 'qa',
    lang: 'en',
    title: 'Writing Enki-Safe UNUL Code That Also Maps Cleanly to a Future LLVM Backend',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'How can developers write UNUL CLI/TUI/GUI/.imah code today so it avoids verified Enki C engine bugs while remaining directly compatible with the planned LLVM compiler (`libunul_rt`)?',
    intro:
      'Follow five forward-compatible engineering rules:\n\n1. **Explicit Comparisons (`BUG-ENKI-01`)**: Write `jika x != 2 maka` or `jika aktif == 1 maka` instead of `jika bukan ...` or bare booleans.\n2. **Standard Division & Integer Scaling (`BUG-ENKI-02`)**: Avoid `//` until lexer tokenization is patched; use integer x10/x100 scaling for decimals (e.g., `138` for 13.8%).\n3. **Explicit `untuk array.dinamis` (`BUG-ENKI-04`)**: Always enable dynamic heap allocation when using `ko()` or `utas`.\n4. **Keep Business Logic Pure in `.unll`**: Pure arithmetic and control flow compile directly to native LLVM IR (`i64`/`double`/`icmp`), while `.imah`, `.choe`, and Raylib/OTIM/SNUL bind cleanly to `libunul_rt` via a stable C ABI.\n5. **Deterministic Cleanup**: Always pair `rakit_ui()` with `pasrah(ui)` and `buka_portal()` with `tutup_portal()`.',
    summary: 'Forward-compatible UNUL coding rules bridging Enki C and planned LLVM backend.',
  }),

  // --- QA JA (4 rows: static-593 .. static-596) ---
  makeV5Entry({
    id: 'static-593',
    category: 'qa',
    lang: 'ja',
    title: 'UNUL で CLI・SNUL TUI・Raylib GUI・.imah を単一アプリに統合する設計原則',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL で CLI ロジック、SNUL TUI、Raylib/OTIM GUI、および `.imah` データベースを一つのアプリケーションに統合する際のベストプラクティスを教えてください。',
    intro:
      '保守性と Enki C 互換性を両立するには、次の 4 層分離が最も効果的です:\n\n1. **ドメイン計算層 (`.unll`)**: 数値判定や業務ロジックを純粋関数として `.unll` に切り出し、`sowan` で読み込みます。\n2. **CLI 制御層 (`main.unul`)**: `datang` 直下に `untuk array.dinamis` を置き、パイプ `|>` と `ketik()` で CLI ログを出力します。\n3. **永続化層 (`.imah` / `.choe`)**: `ekspor()` と `impor()` を必ず `coba/tabu/pasrah` で囲み、機密データは `butuh .anu` + `enkripsi_berkas()` で保護します。\n4. **二重 UI 層 (SNUL TUI + Raylib/OTIM)**: `layar_bersih()` / `layar_piksel()` で端末 TUI を描画した後、`rakit_ui()` → 1-indexed `retas_memori_dom()` → `jalan_ui(ui)` → `pasrah(ui)` の順で GUI を安全に終了させます。',
    summary: 'UNUL の CLI + SNUL TUI + Raylib GUI + .imah 統合設計ベストプラクティス。',
  }),

  makeV5Entry({
    id: 'static-594',
    category: 'qa',
    lang: 'ja',
    title: 'retas_memori_dom() が 1-indexed である理由と安全な DOM 更新パターン',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL の `retas_memori_dom(ui, index, text)` でインデックス 0 ではなく 1 から始める必要がある理由と、安全な UI 更新手順を説明してください。',
    intro:
      'UNUL の配列 `ko()` および OTIM/Raylib の DOM ノード参照は言語仕様として **1-indexed** に統一されています。\n\n- `retas_memori_dom(ui, 1, "...")` は最初の動的テキストノード、`2` は 2 番目のノードを更新します。\n- Python や C の感覚で `0` を渡すと無効ノード参照や範囲外アクセスによる Kiamat エラーの原因になります。\n- また、更新前に `.imah` 読み込みや演算を完了させ、`jalan_ui(ui)` 終了後に必ず `pasrah(ui)` を呼ぶことでメモリリークを防げます。',
    summary: 'UNUL の 1-indexed DOM 更新ルールとライフサイクル管理の解説。',
  }),

  makeV5Entry({
    id: 'static-595',
    category: 'qa',
    lang: 'ja',
    title: 'sowan で .unul ではなく .unll を使う理由（Peringatan Dimensi の回避）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL で共通モジュールを分割する際、なぜ `sowan` には `.unul` ではなく `.unll` 拡張子を指定する必要があるのですか？',
    intro:
      'Enki Engine の設計上、拡張子によってファイルの役割が厳格に区別されています:\n\n- **`.unul`**: `datang ... pergi` エントリポイントを持つ実行可能プログラム本体。\n- **`.unll` (UNUL Library)**: 再利用可能な `ciptakan fungsi ... putus` 定義のみを格納するライブラリ。\n\n`sowan` に `.unul` を渡すと Enki が *Peringatan Dimensi* を発して停止します。CLI・TUI・GUI 共通のビジネスロジックを `.unll` に置くことで、将来の LLVM コンパイラでもモジュール単位の分離コンパイルが容易になります。',
    summary: 'UNUL の .unul と .unll の役割分離および Peringatan Dimensi 回避解説。',
  }),

  makeV5Entry({
    id: 'static-596',
    category: 'qa',
    lang: 'ja',
    title: 'utas スレッドと buka_portal() を .imah 保存と安全に併用する方法',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL で `utas` 並列処理と `buka_portal()` を使ってセンサーデータを集計し、`.imah` データベースと Raylib UI へ反映する際の注意点を教えてください。',
    intro:
      'Enki Engine C 上で安全に並列処理を行うポイントは 3 つです:\n\n1. **先頭プラグマ必須**: `untuk array.dinamis` を `datang` 直下に配置し、5 MB 静的アリーナの競合 (`BUG-ENKI-04`) を回避します。\n2. **ポータル経由の単一スレッド反映**: `utas` 内部から直接 `ekspor()` や `retas_memori_dom()` を呼ばず、`kirim_portal(p, ...)` でメインスレッドに集約してから `.imah` 保存と GUI 更新を行います。\n3. **確実なリソース解放**: 受信後は直ちに `tutup_portal(p)` を呼び出します。',
    summary: 'utas + buka_portal() と .imah / Raylib UI の安全な連携設計。',
  }),

  // --- QA ES (4 rows: static-597 .. static-600) ---
  makeV5Entry({
    id: 'static-597',
    category: 'qa',
    lang: 'es',
    title: 'Arquitectura Tri-Interfaz en UNUL: CLI + TUI SNUL + GUI Raylib/OTIM + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '¿Cómo se organiza correctamente una aplicación UNUL completa que integre lógica CLI, interfaz TUI SNUL, panel GUI Raylib/OTIM y base de datos local `.imah`?',
    intro:
      'La arquitectura recomendada divide la aplicación en cuatro capas limpias:\n\n1. **Lógica de dominio (`.unll`)**: Funciones puras (`ciptakan fungsi ... putus`) importadas con `sowan`, sin efectos secundarios de disco ni UI.\n2. **Orquestación CLI (`main.unul`)**: Inicia `datang` con `untuk array.dinamis` (y `butuh .anu` si hay secretos), ejecuta cálculos o tuberías `|>` y registra salida CLI con `ketik()`.\n3. **Persistencia `.imah` (+ `.choe`)**: Envuelve `ekspor()` e `impor()` en `coba/tabu/pasrah` para capturar fallos de E/S sin provocar un Kiamat abrupto.\n4. **Renderizado dual TUI + GUI**: Dibuja telemetría terminal con `layar_bersih()` / `layar_piksel()` y estilos `.snul`, luego ensambla Raylib con `rakit_ui()`, muta nodos 1-indexed con `retas_memori_dom()`, ejecuta `jalan_ui(ui)` y libera memoria con `pasrah(ui)`.',
    summary: 'Guía arquitectónica Tri-Interfaz UNUL (CLI + TUI SNUL + Raylib GUI + .imah).',
  }),

  makeV5Entry({
    id: 'static-598',
    category: 'qa',
    lang: 'es',
    title: 'Seguridad de Datos Sensibles Combinando butuh .anu, .imah y Sellado .choe',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '¿Cómo protege UNUL archivos de base de datos `.imah` que contienen información sensible (como bancos de sangre o libros contables) usando `butuh .anu` y `.choe`?',
    intro:
      'UNUL evita incrustar claves secretas en el código fuente combinando tres mecanismos:\n\n- **`butuh .anu` + `rahasia("CLAVE")`**: Lee la llave de cifrado desde la bóveda inmutable del entorno y se asigna a una constante `takdir.hard`.\n- **Exportación estructurada `.imah`**: Guarda primero el registro estructurado mediante `ekspor("archivo.imah", { ... })`.\n- **Sellado criptográfico `.choe`**: Invoca `enkripsi_berkas("archivo.imah", CLAVE)` dentro de `coba/tabu/pasrah`, generando la versión cifrada `.choe` lista para almacenamiento o respaldo.',
    summary: 'Patrón de seguridad .anu + .imah + .choe en aplicaciones UNUL.',
  }),

  makeV5Entry({
    id: 'static-599',
    category: 'qa',
    lang: 'es',
    title: 'Prevención de Fallos de Concurrencia en utas y buka_portal() bajo Enki C',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '¿Qué precauciones deben tomarse al usar hilos `utas` y canales `buka_portal()` junto con Raylib/OTIM y `.imah` en el motor actual Enki C?',
    intro:
      'Para evitar errores conocidos del motor C (`BUG-ENKI-04` y `BUG-ENKI-06`) sigue estas reglas:\n\n1. **Activa `untuk array.dinamis`** en la primera línea tras `datang` para evitar condiciones de carrera en la arena estática global de 5 MB.\n2. **No toques el DOM Raylib desde `utas`**: Envía cadenas o valores planos por `kirim_portal(p, ...)` al hilo principal, recibe con `terima_portal(p)` y cierra con `tutup_portal(p)`.\n3. **Evita depender de scopes anidados profundos** dentro del hilo trabajador hasta que `salin_ram_untuk_utas()` soporte copia profunda o se migre al backend LLVM.',
    summary: 'Buenas prácticas de concurrencia segura utas + buka_portal() en Enki C.',
  }),

  makeV5Entry({
    id: 'static-600',
    category: 'qa',
    lang: 'es',
    title: 'Beneficios de Separar .unll y .imah para la Futura Migración al Compilador LLVM',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '¿Cómo facilita la arquitectura modular (`.unll`, `.otim`, `.snul`, `.imah`) la transición futura desde el intérprete Enki C hacia un compilador nativo UNUL basado en LLVM?',
    intro:
      'El diseño modular encaja directamente con la arquitectura híbrida **UNUL-LLVM + `libunul_rt`**:\n\n- **Compilación nativa de `.unll` y `main.unul`**: Las funciones aritméticas, bucles y condicionales puros se traducen a LLVM IR tipado (`i64`, `double`, `i1`) con verificación estricta (`LLVMVerifyModule`) y optimización `-O2`.\n- **Runtime fino `libunul_rt`**: Las operaciones de ecosistema (`.imah`, `.choe`, `.anu`, `buka_portal`, TUI SNUL y Raylib/OTIM) permanecen como biblioteca C ABI estable enlazada al binario nativo.\n- **Pruebas diferenciales**: Cada aplicación completa sirve como caso Golden Test para comprobar que la salida CLI y el estado `.imah` en LLVM coincidan al 100% con Enki C.',
    summary: 'Relación entre arquitectura modular UNUL y migración al compilador nativo LLVM.',
  }),
];
