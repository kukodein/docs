# Kukode Docs

Dokumentasi berbasis **Blume** (`useblume.dev`) dengan integrasi **Sveltia CMS** untuk pengelolaan konten Markdown/MDX melalui antarmuka web..

## Ringkasan Proyek

- **Framework:** [Blume](https://useblume.dev/) (`blume` v2.2.7, berbasis Astro & Vite)
- **CMS:** [Sveltia CMS](https://github.com/sveltia/sveltia-cms) (diakses di `/admin`)
- **Fitur Utama:**
  - Konten dokumentasi di `docs/` (termasuk contoh terjemahan Bahasa Indonesia di `docs/id/`)
  - Logo sidebar (`public/logo.svg`), navbar tabs, language switcher (`English` & `Bahasa Indonesia`), serta tombol Export (PDF & EPUB) di `blume.config.ts`
  - Styling border navbar & sidebar di `theme.css`
  - Output AI-ready bawaan Blume (`llms.txt`, `llms-full.txt`, `.md` per halaman)

## Struktur Direktori

```text
.
├── blume.config.ts       # Konfigurasi utama Blume (judul, logo, navbar, i18n, export)
├── theme.css             # Custom CSS (border navbar & sidebar)
├── docs/                 # Halaman dokumentasi (.mdx / .md)
│   └── id/               # Terjemahan Bahasa Indonesia
├── public/
│   ├── logo.svg          # Logo di sidebar
│   └── admin/            # Sveltia CMS (index.html & config.yml)
└── package.json
```

## Prasyarat

- **Node.js** >= 22.19
- **pnpm** (atau npm / yarn / bun)

## Instalasi

```bash
pnpm install
```

## Menjalankan Proyek

### Mode Development

```bash
pnpm dev
```

Setelah server berjalan:
- **Situs dokumentasi:** `http://localhost:4321`
- **Sveltia CMS (Admin):** `http://localhost:4321/admin/`

> **Tips Testing Lokal Sveltia CMS:** Buka `/admin/` menggunakan browser berbasis Chromium (Chrome/Edge), lalu pilih **"Work with Local Repository"** dan arahkan ke folder root proyek ini.

### Build Produksi

```bash
pnpm build
```

Hasil build statis akan dibuat di folder `dist/`.

### Pemeriksaan Proyek

```bash
pnpm doctor
```

## Troubleshooting

### Error `EMFILE: too many open files, watch` saat `pnpm dev`

Di Linux, batas default `fs.inotify.max_user_instances` (biasanya `128`) sering penuh jika editor/IDE dan dev server berjalan bersamaan.

- **Sudah diatasi di proyek:** Skrip `dev` di `package.json` sudah menggunakan `CHOKIDAR_USEPOLLING=true` sehingga `pnpm dev` tetap berjalan tanpa error `EMFILE`.
- **Opsional (perbaikan permanen di level OS):** Jika ingin memakai file watcher native tanpa polling, naikkan batas inotify Linux:
  ```bash
  sudo sysctl -w fs.inotify.max_user_instances=1024
  ```

## Konfigurasi Produksi (GitHub)

1. Buka `public/admin/config.yml` dan ubah `repo: your-username/your-docs-repo` menjadi repository GitHub Anda.
2. (Opsional) Buka `blume.config.ts`, hapus komentar pada `github: "your-username/your-docs-repo"` untuk mengaktifkan tombol **Edit on GitHub**.
