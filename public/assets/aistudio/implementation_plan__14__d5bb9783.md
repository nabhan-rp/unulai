# Pemulihan Cloudflare R2 Incremental Cache & Regional Cache (`wisatamasalalu`)

Mengaktifkan kembali lapisan caching inkremental OpenNext berbasis Cloudflare R2 dengan Regional Cache pada Worker `wisatamasalalu` menggunakan ulang bucket `ai-studio-applet-opennext-cache`, sekaligus menyelaraskan panduan deployment di dokumentasi portal dan README.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> Seluruh pilihan utama telah dikonfirmasi pada tahap klarifikasi. Rencana ini menjaga keselarasan `WORKER_SELF_REFERENCE -> wisatamasalalu` (bebas error Cloudflare API `10143`) serta binding `UNUL_KV` yang sudah aktif, tanpa memerlukan provisioning D1 atau Durable Objects tambahan.

- **Bucket R2 Tujuan (Terkonfirmasi)**: Menggunakan ulang bucket yang sudah tersedia di akun Cloudflare Anda, yaitu `ai-studio-applet-opennext-cache`, melalui binding resmi OpenNext `NEXT_INC_CACHE_R2_BUCKET`.
- **Strategi Caching OpenNext (Terkonfirmasi)**: Mengaktifkan `r2IncrementalCache` yang dibungkus `withRegionalCache` (`mode: "long-lived"`, `shouldLazilyUpdateOnCacheHit: true`) untuk latensi baca rendah di edge dan penghematan operasi Class B R2.
- **Sinkronisasi Dokumentasi (Terkonfirmasi)**: Memperbarui narasi, tabel platform, dan cuplikan konfigurasi Cloudflare Workers pada halaman panduan Deploy di portal dokumentasi serta berkas README proyek.

---

## 1. Overview & Core Concept

- **Masalah yang Diselesaikan**: Sebelumnya, saat konfigurasi Cloudflare Workers dirapikan untuk memperbaiki galat `WORKER_SELF_REFERENCE` (`code 10143`), binding `NEXT_INC_CACHE_R2_BUCKET` dihapus dan konfigurasi adaptor OpenNext dikembalikan ke mode kosong tanpa R2 cache. Akibatnya, objek cache di bucket `ai-studio-applet-opennext-cache` berhenti bertambah sejak 24 November 2026 dan halaman tidak lagi menulis/memanfaatkan incremental cache R2 seperti proyek saudaranya (`unulai`).
- **Target Pengguna**: Pemilik proyek dan kontributor yang men-deploy portal dokumentasi UNUL ke Cloudflare Workers (`wisatamasalalu` / `wisatamasalalu.kaca.blog`) serta pembaca panduan deployment mandiri.
- **Nilai Utama**:
  - Mengembalikan penyimpanan cache inkremental Next.js ke R2 (`incremental-cache/<BUILD_ID>/...`) secara otomatis pada setiap deploy dan permintaan runtime.
  - Mempercepat waktu respons melalui Cloudflare Regional Cache sambil menekan jumlah bacaan langsung ke R2.
  - Menjaga agar konfigurasi deploy di kode produksi, dokumentasi interaktif, dan README selalu sinkron 100%.

---

## 2. User Experience & Visual Design

Perubahan ini tidak mengubah tata letak visual, palet warna, atau tipografi portal dokumentasi; pembaruan antarmuka terfokus pada akurasi konten di halaman panduan **Deploy & Ekspor**:

- **Alur Membaca Panduan Deploy**:
  - Pengunjung membuka halaman panduan deployment dan langsung melihat penjelasan bahwa integrasi Cloudflare Workers OpenNext kini menyertakan empat binding produksi: aset statis (`ASSETS`), cache & shortlink KV (`UNUL_KV`), referensi mandiri (`WORKER_SELF_REFERENCE`), serta R2 Incremental Cache (`NEXT_INC_CACHE_R2_BUCKET`).
  - Kartu cuplikan konfigurasi Cloudflare Workers menampilkan blok `r2_buckets` dan `kv_namespaces` yang siap disalin dan identik dengan konfigurasi produksi aktif.
  - Callout peringatan menyoroti dua hal penting sebelum deploy ke akun lain: menyamakan nama Worker pada `WORKER_SELF_REFERENCE` dan memastikan nama bucket R2 sudah dibuat di dashboard Cloudflare.
- **Konsistensi Dokumentasi**:
  - Ringkasan deployment di README mencerminkan arsitektur terbaru (Worker `wisatamasalalu`, `UNUL_KV`, dan `NEXT_INC_CACHE_R2_BUCKET` + Regional Cache) serta menjaga kompatibilitas otomatis dengan `bun run build` / `npx wrangler deploy` di Cloudflare Workers Builds.

---

## 3. Key Product Decisions & Trade-Offs

- **Keputusan 1 — Reuse Bucket `ai-studio-applet-opennext-cache`**
  - *Pendekatan Terpilih*: Mengikat `NEXT_INC_CACHE_R2_BUCKET` langsung ke bucket `ai-studio-applet-opennext-cache` yang sudah eksis.
  - *Alasan*: Zero-friction saat deploy berikutnya via Git CI Cloudflare Workers (tidak akan gagal karena bucket belum dibuat), dan OpenNext otomatis mengisolasi cache per build menggunakan prefix `incremental-cache/<BUILD_ID>/` sehingga tidak bentrok dengan objek lama dari 24 November.
  - *Alternatif yang Dipertimbangkan*: Membuat bucket baru `wisatamasalalu-opennext-cache` (memerlukan langkah manual `wrangler r2 bucket create` sebelum deploy pertama).

- **Keputusan 2 — R2 + Regional Cache (`long-lived`) Tanpa Durable Object Queue**
  - *Pendekatan Terpilih*: Membungkus `r2IncrementalCache` dengan `withRegionalCache` dalam mode `long-lived` dan `shouldLazilyUpdateOnCacheHit: true`.
  - *Alasan*: Mayoritas halaman portal dokumentasi UNUL bersifat SSG/statis dan jarang berubah di luar siklus deploy. Regional Cache menyajikan respons langsung dari lapisan cache regional Cloudflare dengan latensi minimal dan mengurangi operasi baca R2, tanpa menambah kompleksitas Durable Objects atau D1.
  - *Alternatif yang Dipertimbangkan*: R2 standar tanpa Regional Cache (latensi baca lebih tinggi dan lebih banyak Class B read) atau penambahan DO Queue + D1 Tag Cache (berlebihan untuk portal dokumentasi statis/SSG).

- **Keputusan 3 — Pengujian Regresi Konfigurasi Binding**
  - *Pendekatan Terpilih*: Menambahkan pengujian unit otomatis yang memverifikasi struktur binding Cloudflare (keselarasan nama Worker dengan `WORKER_SELF_REFERENCE`, keberadaan `UNUL_KV`, keberadaan `NEXT_INC_CACHE_R2_BUCKET -> ai-studio-applet-opennext-cache`, serta aktivasi `withRegionalCache(r2IncrementalCache)`).
  - *Alasan*: Mencegah perubahan di sesi pengembangan mendatang secara tidak sengaja menghapus kembali binding R2 atau merusak nama service.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Caching Data Flow

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    Pengguna (wisatamasalalu.kaca.blog)                  │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │ HTTPS Request
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│             Cloudflare Worker: wisatamasalalu (OpenNext)                │
│                                                                         │
│  ┌──────────────────────┐        ┌───────────────────────────────────┐  │
│  │  ASSETS Binding      │        │  Next.js Server Runtime           │  │
│  │  (.open-next/assets) │        │  + WORKER_SELF_REFERENCE          │  │
│  └──────────────────────┘        └──────────────┬────────────────────┘  │
│                                                 │                       │
│                    ┌────────────────────────────┴────────────────────┐  │
│                    ▼                                                 ▼  │
│  ┌───────────────────────────────────────┐    ┌──────────────────────┐  │
│  │ OpenNext Incremental Cache            │    │ UNUL_KV Namespace    │  │
│  │  1. Cloudflare Regional Cache (Edge)  │    │  • Shortlink /p/[id] │  │
│  │     mode: "long-lived"                │    │  • Cache Chat/Img AI │  │
│  │     shouldLazilyUpdateOnCacheHit:true │    └──────────────────────┘  │
│  │  2. Fallback / Write-Through to R2    │                              │
│  └──────────────────┬────────────────────┘                              │
└─────────────────────┼───────────────────────────────────────────────────┘
                      │ NEXT_INC_CACHE_R2_BUCKET
                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│        Cloudflare R2 Bucket: ai-studio-applet-opennext-cache            │
│        └── incremental-cache/<BUILD_ID>/*.cache                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### Configuration & Build Compatibility Strategy

- **Adaptor OpenNext Cloudflare**: Mengimpor `r2IncrementalCache` dan `withRegionalCache` dari jalur override resmi `@opennextjs/cloudflare` dengan mode `long-lived` dan lazy background refresh saat cache hit. Karena konfigurasi OpenNext dikecualikan dari `tsc` lokal (seperti saat ini), build Next.js standar di AI Studio, Vercel, maupun GitHub Pages tetap berjalan normal tanpa harus memasang paket Cloudflare secara lokal.
- **Bindings Wrangler**: Menambahkan blok `r2_buckets` (`NEXT_INC_CACHE_R2_BUCKET` -> `ai-studio-applet-opennext-cache`) berdampingan dengan `assets`, `services` (`WORKER_SELF_REFERENCE` -> `wisatamasalalu`), `kv_namespaces` (`UNUL_KV`), dan `observability`.
- **Verifikasi Pasca-Implementasi**:
  1. Memastikan seluruh pengujian unit (termasuk tes regresi binding Cloudflare R2/KV/Self-Reference) lolos 100%.
  2. Memastikan `npm run build` / `compile_applet`, `npm run typecheck`, dan `eslint .` lolos tanpa error atau warning.
  3. Setelah Anda push ke GitHub dan Cloudflare Workers Builds menjalankan `bun run build` + `npx wrangler deploy`, binding `NEXT_INC_CACHE_R2_BUCKET -> ai-studio-applet-opennext-cache` akan langsung tampil di tab **Overview > Bindings** Worker `wisatamasalalu`, dan folder `incremental-cache/<BUILD_ID>/` baru akan otomatis terisi di R2.
