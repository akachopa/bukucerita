# BukuCerita

Platform buku cerita bergambar berbasis web/PWA. Bukan sekadar generator teks AI, melainkan **AI Storybook Platform** untuk cerita personal, edukatif, dan interaktif.

> Netflix untuk membaca + Canva untuk membuat buku + AI untuk menulis, mengilustrasikan, dan membacakan cerita.

## Yang sudah jalan di MVP ini

- Landing, perpustakaan publik, detail cerita, reader digital (geser/keyboard, mode tidur, bilingual)
- Onboarding, login demo, beranda aplikasi, wizard buat cerita
- Mesin cerita terstruktur (planner → outline → halaman → pelajaran)
- Editor per halaman, karakter, rak buku, profil, panel admin
- **18 cerita contoh lengkap** siap dibaca tanpa biaya AI

## Cerita contoh

Campuran bedtime, petualangan, Islami, hewan, edukasi, persahabatan, misteri, dan nilai karakter. Teks mengikuti aturan usia:

- 3–5 tahun: 1–3 kalimat, sangat sederhana
- 6–8 tahun: 2–5 kalimat
- 9–12 tahun: lebih kompleks, dialog lebih banyak

Dua judul bilingual: **Toko Permen Raka** dan **Teman Baru di Sekolah**.

Daftar lengkap ada di `docs/SAMPLE_STORIES.md`.

## Menjalankan

```bash
pnpm install
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000).

Akun demo:

- Orang tua: masuk dari `/login`
- Admin: tombol “Masuk sebagai admin”

Cerita buatan pengguna disimpan di `localStorage` perangkat.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Mesin cerita lokal (siap diganti provider LLM)
- Konten kurasi untuk demo tanpa kunci API

## Struktur penting

```text
src/app/                 halaman publik, aplikasi, admin
src/components/          reader, kartu, shell
src/data/stories/        18 cerita contoh + character bible
src/lib/story-engine.ts  pipeline generate terstruktur
src/types/story.ts       kontrak Story / Scene / Character
```

Rencana produk lengkap ada di `PLAN.md`.
