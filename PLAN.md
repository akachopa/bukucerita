# PLAN.md — AI Storybook Platform

## 1. Ringkasan Produk

### Nama Kerja
**Storybook AI**

Nama final dapat ditentukan kemudian. Sistem harus dibuat white-label friendly agar nama, logo, warna, domain, paket harga, dan provider AI dapat diganti melalui konfigurasi.

### Konsep
Platform buku cerita online berbasis web/PWA yang memungkinkan pengguna:

1. Membaca buku cerita digital.
2. Membuat cerita otomatis dengan AI.
3. Membuat karakter personal.
4. Menghasilkan ilustrasi untuk setiap scene/halaman.
5. Mendengarkan cerita melalui AI narration/Text-to-Speech.
6. Membuat seri cerita dengan karakter yang konsisten.
7. Membuat cerita berdasarkan tujuan pendidikan atau karakter.
8. Membagikan buku melalui URL.
9. Mengunduh buku ke PDF.
10. Mengembangkan buku digital menjadi produk cetak pada fase berikutnya.

### Positioning
Bukan sekadar **AI Story Generator**, tetapi:

> **AI Storybook Platform for personalized, educational, and interactive stories.**

Konsep pengalaman produk:

> **Netflix untuk membaca cerita + Canva untuk membuat buku + AI untuk menulis, mengilustrasikan, dan membacakan cerita.**

---

# 2. Tujuan Produk

## 2.1 Tujuan Utama

Membuat platform yang:

- mudah digunakan anak maupun orang tua;
- tidak membutuhkan kemampuan membuat prompt AI;
- dapat menghasilkan buku hanya dari beberapa pilihan sederhana;
- menghasilkan cerita yang aman untuk anak;
- memiliki ilustrasi yang relatif konsisten;
- dapat digunakan berulang kali melalui karakter dan story universe;
- dapat dimonetisasi melalui subscription dan pay-per-book;
- memiliki pengalaman mobile-first;
- dapat dikembangkan menjadi marketplace creator dan printed book.

## 2.2 Prinsip Produk

Produk harus:

- **Simple** — pengguna tidak perlu mengerti AI.
- **Fun** — proses membuat cerita terasa seperti bermain.
- **Personal** — nama, karakter, minat, dan tujuan cerita dapat dipersonalisasi.
- **Useful** — cerita dapat memiliki nilai edukasi dan perkembangan karakter.
- **Safe** — konten harus aman untuk anak.
- **Fast** — progress generation harus terlihat, tidak membuat user merasa aplikasi hang.
- **Reusable** — karakter dan dunia cerita dapat digunakan kembali.
- **Shareable** — setiap buku dapat dibagikan dengan mudah.
- **Monetizable** — monetisasi hadir setelah user merasakan value.

---

# 3. Target Pengguna

## 3.1 Orang Tua
Kebutuhan:

- membuat bedtime story;
- membuat cerita dengan nama anak;
- mengajarkan nilai tertentu;
- membuat anak tertarik membaca;
- membuat cerita dari pengalaman anak.

## 3.2 Anak
Kebutuhan:

- membaca cerita menarik;
- memilih karakter;
- menikmati ilustrasi;
- mendengarkan narasi;
- melanjutkan cerita yang disukai.

## 3.3 Guru
Kebutuhan:

- membuat cerita pembelajaran;
- membuat cerita berdasarkan materi tertentu;
- membuat cerita bilingual;
- membagikan cerita kepada murid.

## 3.4 Creator/Penulis
Kebutuhan:

- membuat cerita lebih cepat;
- membuat seri cerita;
- mempublikasikan karya;
- membangun audience;
- monetisasi karya pada fase lanjutan.

---

# 4. Platform

## 4.1 User App

Bentuk:

- Responsive Web App.
- Mobile-first.
- PWA installable.
- Desktop tetap nyaman digunakan.
- Touch/swipe optimized.

## 4.2 Admin Dashboard

Bentuk:

- Desktop-first web dashboard.
- Responsive tablet.
- Fokus untuk:
  - user management;
  - content moderation;
  - AI usage;
  - billing;
  - library management;
  - report;
  - configuration.

---

# 5. Role & Permission

## 5.1 Guest

Dapat:

- melihat landing page;
- melihat public library;
- membaca sample story;
- melihat public story;
- mencoba demo terbatas;
- register/login.

## 5.2 User

Dapat:

- membuat profile;
- membuat child/reader profile;
- membuat karakter;
- membuat cerita;
- menyimpan buku;
- membaca buku;
- generate ulang;
- share;
- download sesuai paket;
- mengatur privacy.

## 5.3 Creator

Semua hak User ditambah:

- creator profile;
- public library;
- author page;
- analytics pembaca;
- publish cerita;
- seri cerita;
- monetisasi creator pada fase lanjutan.

## 5.4 Moderator

Dapat:

- review cerita public;
- approve/reject;
- review report;
- block content;
- review AI safety flag.

## 5.5 Admin

Full management.

## 5.6 Super Admin

Dapat mengatur:

- platform settings;
- AI provider;
- pricing;
- feature flags;
- quota;
- prompt template;
- system configuration.

---

# 6. Authentication

Support:

- Email + password.
- Google login.
- Magic link.
- Social login opsional.
- OTP email opsional.
- OTP WhatsApp fase berikutnya.

Fitur:

- forgot password;
- email verification;
- session management;
- device/session list;
- logout all devices.

---

# 7. Onboarding

Setelah registrasi:

### Step 1 — Who are you?

Pilihan:

- Parent
- Teacher
- Student
- Story Creator
- Just Exploring

### Step 2 — Reader Age

Pilihan:

- 3–5
- 6–8
- 9–12
- 13–17
- Adult

### Step 3 — Interests

Contoh:

- Adventure
- Animals
- Space
- Friendship
- Islamic
- Science
- Fantasy
- Family
- School
- Funny Stories

### Step 4 — Language

- Bahasa Indonesia
- English
- Bilingual
- Bahasa lain fase berikutnya.

### Step 5 — Start

CTA:

- **Create My First Story**
- **Explore Stories**

---

# 8. Home User

Struktur halaman utama:

## Header

- logo;
- search;
- notification;
- profile avatar.

## Hero

Greeting:

> Good evening, Robbi.  
> What story shall we create today?

CTA:

- Create a Story
- Surprise Me

## Continue Reading

Card horizontal.

## My Characters

Card karakter yang sudah dibuat.

## Recommended For You

Berdasarkan:

- umur;
- interest;
- reading history.

## New Stories

Konten baru.

## Popular Stories

Public library.

## Educational Stories

Kategori khusus.

## Recently Created

Cerita user sendiri.

---

# 9. Create Story — Core Flow

Ini adalah fitur utama platform.

User tidak diarahkan ke textbox prompt kosong.

Gunakan **guided story wizard**.

## Step 1 — Choose Story Mode

Pilihan:

### Quick Story

User hanya menentukan:

- theme;
- character;
- age.

AI menentukan sisanya.

### Guided Story

User menentukan lebih detail:

- karakter;
- setting;
- theme;
- goal;
- length;
- style;
- language.

### Surprise Me

AI menentukan semuanya.

### From an Idea

User menulis satu kalimat.

Contoh:

> Anak yang takut tidur sendiri.

### Educational Story

User menentukan:

- materi;
- learning objective;
- age;
- character.

### Character Lesson

User memilih:

- courage;
- honesty;
- discipline;
- sharing;
- responsibility;
- empathy;
- patience;
- confidence;
- gratitude.

---

# 10. Story Wizard

## Step 1 — Reader

Field:

- reader profile;
- age group;
- reading level.

## Step 2 — Character

Pilihan:

- existing character;
- create new character;
- AI random character.

Data karakter:

- name;
- age;
- gender;
- species;
- personality;
- appearance;
- hobbies;
- strengths;
- weaknesses;
- favorite things;
- optional photo/reference.

## Step 3 — Theme

Pilihan visual card:

- Adventure
- Bedtime
- Fantasy
- Friendship
- Funny
- Family
- Animals
- Science
- Islamic
- School
- Mystery
- Custom

## Step 4 — Goal

Pilihan:

- entertainment;
- bedtime;
- learning;
- moral lesson;
- language learning;
- custom goal.

## Step 5 — Setting

Pilihan:

- Home
- School
- Forest
- Village
- City
- Beach
- Mountain
- Space
- Fantasy World
- Custom

Opsional lokasi nyata:

- Bengkulu
- Jakarta
- Seoul
- Paris
- dll.

## Step 6 — Length

Pilihan:

- Mini — 4–6 pages.
- Short — 8 pages.
- Standard — 10–12 pages.
- Long — 15–20 pages.

Admin dapat menentukan maksimum berdasarkan paket.

## Step 7 — Language

- Indonesian
- English
- Bilingual
- Custom language.

## Step 8 — Illustration Style

Pilihan berbasis preset internal:

- Soft Cartoon
- Storybook
- Watercolor
- Clay
- 3D Cartoon
- Hand-drawn
- Minimal
- Anime-inspired / non-IP-specific
- No Illustration

Hindari nama style yang meminta imitasi spesifik terhadap artis hidup.

## Step 9 — Review

Tampilkan ringkasan.

CTA:

**Generate My Story**

---

# 11. AI Story Generation Pipeline

Jangan menghasilkan seluruh buku dengan satu prompt.

Gunakan pipeline bertahap.

```text
User Input
   ↓
Input Validation
   ↓
Safety Pre-Check
   ↓
Story Planner
   ↓
Character Bible
   ↓
Story Outline
   ↓
Scene Planner
   ↓
Story Writer
   ↓
Continuity Checker
   ↓
Language & Age Checker
   ↓
Safety Checker
   ↓
Illustration Prompt Builder
   ↓
Image Generation
   ↓
Image Consistency Check
   ↓
Book Composer
   ↓
Optional Narration Generator
   ↓
Story Ready
```

---

# 12. AI Story Planner

Planner menghasilkan structured JSON.

Contoh:

```json
{
  "title": "Zidan dan Layang-Layang Merah",
  "reader_age": "6-8",
  "genre": "adventure",
  "theme": "perseverance",
  "tone": "warm-funny",
  "main_character": {},
  "supporting_characters": [],
  "setting": {},
  "conflict": "",
  "resolution": "",
  "lesson": "",
  "scene_count": 10
}
```

Tujuan:

- mencegah alur tidak konsisten;
- mengontrol usia pembaca;
- memudahkan scene generation;
- memudahkan retry sebagian.

---

# 13. Character Bible

Setiap karakter utama memiliki `character_bible`.

Contoh:

```json
{
  "name": "Zidan",
  "age": 7,
  "gender": "male",
  "appearance": {
    "hair": "short black hair",
    "skin": "medium brown",
    "shirt": "yellow t-shirt",
    "pants": "blue shorts"
  },
  "personality": [
    "curious",
    "brave",
    "funny"
  ],
  "visual_identity": "...",
  "negative_constraints": []
}
```

Character Bible digunakan oleh:

- writer;
- illustration prompt;
- continuation story;
- series;
- cover generation.

---

# 14. Story Outline

AI harus membuat outline sebelum prose.

Contoh:

1. Zidan bermain layang-layang.
2. Angin menjadi kencang.
3. Layang-layang tersangkut.
4. Zidan mencoba sendiri.
5. Ia gagal.
6. Teman datang.
7. Mereka membuat cara baru.
8. Mereka berhasil.
9. Zidan memahami arti mencoba lagi.
10. Mereka pulang dengan bahagia.

Outline disimpan di database.

Keuntungan:

- dapat diedit user;
- dapat di-regenerate;
- dapat menjadi dasar series continuity.

---

# 15. Scene Generation

Setiap scene disimpan terpisah.

Schema conceptual:

```json
{
  "scene_number": 1,
  "scene_title": "",
  "text": "",
  "visual_description": "",
  "characters": [],
  "location": "",
  "emotion": "",
  "illustration_prompt": ""
}
```

Keuntungan:

- regenerate satu scene;
- edit satu halaman;
- tidak perlu generate ulang seluruh buku;
- lebih murah.

---

# 16. Story Writing Rules

AI prompt harus memperhatikan:

- reader age;
- reading level;
- sentence length;
- vocabulary complexity;
- story theme;
- tone;
- moral;
- cultural context;
- religion if selected;
- safety.

### Contoh Reading Rule

#### Age 3–5

- 1–3 kalimat per halaman;
- kalimat sangat sederhana;
- banyak repetisi;
- maksimal ±25–40 kata/scene.

#### Age 6–8

- 2–5 kalimat;
- vocabulary sederhana;
- maksimal ±60–100 kata/scene.

#### Age 9–12

- lebih kompleks;
- dialog lebih banyak;
- maksimal ±100–180 kata/scene.

---

# 17. Story Safety System

Safety harus menjadi core feature.

## Pre-generation

Cek input user untuk:

- sexual content;
- graphic violence;
- self-harm;
- hate;
- exploitation;
- dangerous instruction;
- inappropriate content involving minors.

## Post-generation

AI safety review menghasilkan:

```json
{
  "safe": true,
  "risk_level": "low",
  "flags": [],
  "recommended_action": "publish"
}
```

Jika berisiko:

- regenerate;
- sanitize;
- block;
- moderation queue.

---

# 18. Illustration Generator

Untuk setiap scene:

```text
Character Bible
+
Scene Visual Description
+
Art Style
+
Camera Composition
+
Emotion
+
Environment
=
Illustration Prompt
```

## Prompt Structure

Contoh internal:

```text
Children's storybook illustration.

Main character:
7-year-old boy, short black hair,
yellow t-shirt, blue shorts.

Scene:
Zidan stands under a large mango tree,
looking at a red kite caught between branches.

Mood:
curious and slightly worried.

Style:
soft modern children's storybook illustration.

Composition:
vertical portrait, character centered,
clear foreground and background.
```

---

# 19. Character Visual Consistency

Masalah terbesar AI storybook adalah karakter berubah antar halaman.

Gunakan beberapa strategi:

## Strategy 1 — Fixed Character Prompt

Semua scene selalu mendapatkan character description yang sama.

## Strategy 2 — Character Reference Image

Setelah karakter dibuat:

- generate character portrait;
- simpan sebagai master reference;
- gunakan sebagai visual reference jika provider mendukung.

## Strategy 3 — Seed / Reference Control

Jika provider mendukung:

- gunakan seed/reference image;
- simpan metadata.

## Strategy 4 — Consistency Review

Setelah gambar selesai:

AI vision melakukan review:

- hair;
- clothing;
- face;
- color;
- age;
- accessories.

Jika mismatch tinggi:

- automatic regenerate.

---

# 20. Cover Generator

Setelah seluruh cerita selesai:

Generate:

- cover title;
- subtitle optional;
- character artwork;
- author name;
- series title.

Cover memiliki ratio:

- mobile preview;
- book portrait;
- thumbnail.

Data:

```text
Title
Series
Author
Character
Illustration
```

---

# 21. Book Composer

Hasil akhir terdiri dari:

1. Cover
2. Title page
3. Scene pages
4. Moral/lesson page optional
5. Author page
6. Back cover

User dapat memilih:

- image top + text bottom;
- full background + overlay;
- image left + text right;
- minimal layout.

---

# 22. Story Editor

Setelah generation selesai user masuk ke editor.

## Editor Layout Desktop

```text
┌─────────────┬──────────────────────┬──────────────┐
│ Page List   │ Page Preview         │ Properties   │
│             │                      │              │
│ Cover       │                      │ Text         │
│ Page 1      │                      │ Image        │
│ Page 2      │                      │ Layout       │
│ Page 3      │                      │ AI Actions   │
└─────────────┴──────────────────────┴──────────────┘
```

## Mobile Editor

Gunakan:

- page preview;
- bottom toolbar;
- drawer properties.

---

# 23. Editor Actions

Per halaman:

- edit text;
- regenerate text;
- make shorter;
- make longer;
- simplify;
- make funnier;
- change emotion;
- regenerate illustration;
- upload illustration;
- change layout;
- delete page;
- duplicate page;
- reorder.

Global:

- change title;
- change cover;
- change language;
- change style;
- regenerate all images;
- regenerate story;
- save draft;
- publish.

---

# 24. AI Rewrite Feature

User dapat memilih text kemudian:

- Rewrite
- Simplify
- More Fun
- More Emotional
- Shorter
- Longer
- Child Friendly
- Translate

Setiap operasi dihitung sebagai usage unit/token/credit sesuai monetisasi.

---

# 25. Story Reader

Reader harus terasa seperti **digital book**, bukan artikel.

## Mobile Layout

```text
┌───────────────────────┐
│                       │
│       ILLUSTRATION    │
│                       │
│                       │
├───────────────────────┤
│ Zidan melihat sesuatu │
│ di balik pohon besar. │
│                       │
│        3 / 12         │
│                       │
│   ◀             ▶     │
└───────────────────────┘
```

## Interaction

- swipe left/right;
- arrow;
- keyboard;
- page indicator;
- full screen;
- page flip animation optional;
- auto hide controls.

---

# 26. Reader Modes

## Standard

Image + text.

## Read to Me

Narrator membaca otomatis.

## Bedtime Mode

- dimmed UI;
- larger text;
- slow narration;
- minimal distraction.

## Bilingual Mode

Contoh:

```text
Raka melihat seekor kelinci.

Raka saw a rabbit.
```

Tombol:

- Indonesian audio;
- English audio.

## Learning Mode

Highlight kata, vocabulary, dan pertanyaan.

---

# 27. Text-to-Speech / Narration

Support abstraction:

```text
NarrationProvider
├── Provider A
├── Provider B
└── Future Provider
```

Simpan:

- voice id;
- speed;
- language;
- audio file;
- duration.

Generate:

- scene-level audio;
- full-book audio optional.

---

# 28. Word Highlight Synchronization

Fase lanjutan:

Saat narration:

```text
Zidan melihat seekor burung.
^^^^^
```

Highlight mengikuti audio.

Implementasi dapat menggunakan:

- timestamps dari TTS provider;
- alignment engine;
- sentence-level fallback.

---

# 29. My Characters

Halaman:

```text
My Characters
```

Card:

- avatar;
- name;
- age;
- personality;
- story count.

Action:

- Create Character
- Edit
- Generate Portrait
- View Stories
- Create Story With Character
- Archive

---

# 30. Character Creator

User mengisi:

### Basic

- name;
- age;
- gender/species;
- role.

### Appearance

- hair;
- skin;
- eye;
- clothing;
- accessories.

### Personality

- curious;
- brave;
- funny;
- shy;
- creative;
- kind;
- custom.

### Interests

- football;
- animals;
- science;
- drawing;
- music;
- etc.

### Photo Reference

Opsional.

Jika user mengunggah foto:

- user wajib memiliki hak/izin menggunakan foto;
- privacy consent;
- image tidak otomatis public;
- original image dapat dihapus user.

---

# 31. Story Universe

Setiap character dapat mempunyai universe.

Entity:

- Universe
- Character
- Locations
- Supporting Characters
- Rules
- History
- Story Series

Contoh:

```text
Zidan Universe

Characters
- Zidan
- Raka
- Bubu the Cat

Places
- Rumah Zidan
- Sekolah
- Kebun Nenek

Stories
01. Layang-Layang Merah
02. Kucing yang Hilang
03. Misteri Kebun Nenek
```

---

# 32. Generate Next Episode

CTA setelah tamat:

**Continue The Adventure**

AI membaca:

- previous story summary;
- character bible;
- universe;
- past events;
- unresolved plot.

AI kemudian menawarkan 3 ide:

1. Zidan Goes Camping
2. The Missing Bicycle
3. Mystery at Grandma's Garden

User pilih lalu generate.

---

# 33. Story Memory

Jangan mengirim seluruh history ke model setiap generation.

Buat:

### Story Summary

```json
{
  "major_events": [],
  "character_changes": [],
  "relationships": [],
  "important_objects": [],
  "unresolved_threads": []
}
```

### Universe Memory

Diperbarui setelah publish.

---

# 34. Educational Story

## Flow

```text
Choose Topic
   ↓
Learning Objective
   ↓
Reader Age
   ↓
Character
   ↓
Generate Story
   ↓
Optional Quiz
```

Contoh:

Topic:

**Multiplication ×2**

Story:

**Raka's Candy Shop Adventure**

Pertanyaan dimasukkan natural:

- 2 × 2
- 2 × 3
- 2 × 5

---

# 35. Learning Objectives

Kategori:

## Mathematics

- addition;
- subtraction;
- multiplication;
- division;
- fractions;
- money;
- time.

## Science

- animals;
- plants;
- planets;
- human body;
- weather.

## Language

- vocabulary;
- reading;
- spelling;
- English;
- bilingual.

## Life Skills

- money;
- hygiene;
- safety;
- communication;
- teamwork.

---

# 36. Moral / Character Story

Preset:

- honesty;
- courage;
- responsibility;
- patience;
- discipline;
- sharing;
- empathy;
- gratitude;
- confidence;
- teamwork;
- perseverance.

Important:

Cerita tidak boleh terasa seperti ceramah.

Gunakan:

```text
Situation → Conflict → Choice → Consequence → Reflection
```

---

# 37. Islamic Story Mode

Jika dipilih:

- tone Islami;
- adab;
- nilai kebaikan;
- keluarga;
- ibadah;
- akhlak.

Safety:

- jangan membuat klaim agama sensitif tanpa validasi;
- konten Quran/hadits harus dapat ditandai apakah sumber diverifikasi;
- fase awal sebaiknya fokus moral Islami;
- fitur kutipan sumber menggunakan curated database, bukan improvisasi AI.

---

# 38. Public Library

Kategori:

- Adventure
- Bedtime
- Islamic
- Animals
- Friendship
- Learning
- Fantasy
- Funny
- Family
- New
- Popular

Filter:

- age;
- language;
- length;
- category;
- rating;
- free/premium.

---

# 39. Story Detail Page

Informasi:

- cover;
- title;
- author;
- rating;
- age;
- category;
- read time;
- description.

CTA:

- Read Now
- Listen
- Save
- Share
- Create Similar

---

# 40. Search

Search:

- title;
- author;
- character;
- category;
- keyword.

AI semantic search fase berikutnya.

Contoh:

> cerita anak tentang tidak gampang menyerah

---

# 41. Favorites / Collections

User dapat:

- favorite;
- save to collection.

Contoh collection:

- Bedtime
- Raka's Favorites
- School Reading
- English Practice

---

# 42. Privacy

Setiap story:

## Private

Hanya pemilik.

## Unlisted

Punya link tetapi tidak tampil di library.

## Public

Masuk moderation sebelum tampil.

Default story hasil AI:

**Private**

---

# 43. Sharing

Share:

- WhatsApp;
- copy link;
- social media;
- QR code.

URL:

```text
/story/{slug}
```

Untuk unlisted:

```text
/story/{slug}?token=xxxx
```

Lebih baik gunakan signed public token daripada query sederhana.

---

# 44. Public Creator Profile

URL:

```text
/@username
```

Isi:

- avatar;
- bio;
- followers fase lanjutan;
- published stories;
- series;
- total reads.

---

# 45. Community Publishing

User dapat submit public story.

Flow:

```text
Draft
↓
Submit
↓
Automated Safety Check
↓
Moderation Queue
↓
Approved
↓
Published
```

Status:

- draft;
- generating;
- ready;
- submitted;
- under_review;
- published;
- rejected;
- archived.

---

# 46. Report Content

Reader dapat melaporkan:

- inappropriate content;
- copyright;
- violence;
- hate;
- privacy;
- spam;
- other.

Admin moderation queue.

---

# 47. Reviews & Rating

Fase berikutnya:

- star rating;
- reaction;
- comments.

Untuk child safety:

Komentar public tidak disarankan pada MVP.

Lebih aman gunakan:

- Like
- Favorite
- Helpful
- Fun

---

# 48. Child Profiles

Parent account dapat memiliki beberapa reader.

Contoh:

```text
Robbi

Children
├── Aisyah — 7
└── Zidan — 5
```

Profile menyimpan:

- name/nickname;
- age;
- interest;
- reading level;
- favorite characters.

Tidak perlu menyimpan data sensitif berlebihan.

---

# 49. Parent Dashboard

Menampilkan:

- stories created;
- reading history;
- favorite categories;
- books completed;
- learning activities.

Fase berikutnya:

- reading streak;
- vocabulary learned;
- weekly summary.

---

# 50. Gamification

Jangan membuat gamifikasi agresif.

Gunakan:

- reading streak;
- story badges;
- books completed;
- character badges.

Contoh:

```text
First Story
5 Books Read
Adventure Explorer
Kindness Hero
English Reader
```

---

# 51. AI Credit System

Setiap aktivitas AI memiliki cost weight.

Contoh:

| Action | Credit |
|---|---:|
| Generate title | 1 |
| Generate outline | 2 |
| Generate scene text | 1 |
| Generate image | 5 |
| Regenerate image | 5 |
| Generate narration | 2 |
| Generate full story | calculated |

Admin dapat mengubah weight.

---

# 52. Monetization

Gunakan dua model:

1. Subscription.
2. Pay per Story / Credit.

Monetisasi jangan mengganggu onboarding awal.

---

# 53. Paket

Nominal dapat dikonfigurasi admin.

## Free

Contoh:

- public reading;
- 2 AI stories/month;
- maximum 6 pages;
- standard illustration;
- watermark optional;
- limited narration.

## Creator

Contoh:

Rp39.000–59.000/month.

- 20–30 stories;
- 15 pages;
- premium illustrations;
- narration;
- PDF export;
- story series.

## Family

Contoh:

Rp79.000–99.000/month.

- multiple child profiles;
- higher quota;
- personalized character;
- educational stories;
- private family library;
- premium narration.

## School

Custom.

- teacher accounts;
- class;
- story assignment;
- admin;
- bulk users.

---

# 54. Pay Per Book

Contoh:

```text
Premium Story
Rp9.900
```

Termasuk:

- up to 12 pages;
- illustration;
- PDF;
- narration optional.

Harga harus configurable.

---

# 55. Credit Packs

Contoh:

- 50 credits;
- 100 credits;
- 500 credits.

Cocok untuk:

- user casual;
- creator.

---

# 56. Payment Gateway

Gunakan adapter.

```text
PaymentProvider
├── Midtrans
├── Tripay
├── Xendit
└── Future Provider
```

Support:

- QRIS;
- VA;
- e-wallet;
- bank transfer.

Database menyimpan:

- invoice;
- transaction;
- provider;
- reference;
- amount;
- status;
- callback;
- paid_at.

---

# 57. Subscription

Status:

- trial;
- active;
- past_due;
- cancelled;
- expired.

Features:

- auto renewal jika provider mendukung;
- reminder;
- grace period;
- quota reset.

---

# 58. PDF Export

Generate PDF book.

Format:

- A4;
- A5;
- square storybook optional.

PDF berisi:

- cover;
- story pages;
- back cover;
- author.

Gunakan print-ready layout sebagai modul terpisah.

---

# 59. Printed Book — Future

Flow:

```text
Digital Story
↓
Order Printed Book
↓
Choose Size
↓
Choose Cover
↓
Shipping Address
↓
Payment
↓
Print Partner
↓
Delivery
```

Model:

- print-on-demand;
- margin per book.

---

# 60. Notifications

Channel:

- in-app;
- email;
- push notification;
- WhatsApp optional.

Event:

- story generation completed;
- narration completed;
- story approved;
- payment success;
- quota low;
- subscription expiring.

---

# 61. PWA

Fitur:

- install;
- home screen;
- offline cached library;
- push notification;
- reader offline untuk buku yang sudah disimpan.

Jangan download seluruh public library offline.

---

# 62. Email

Template:

- verification;
- welcome;
- story complete;
- payment success;
- invoice;
- subscription reminder;
- moderation result.

Gunakan queue.

---

# 63. WhatsApp Gateway

Fase berikutnya.

Event:

- payment;
- story link;
- parent notification.

Buat provider abstraction.

---

# 64. Admin Dashboard

Menu:

```text
Dashboard
Users
Stories
Characters
Library
Moderation
Categories
AI Generation
Prompts
AI Providers
Plans
Subscriptions
Payments
Credits
Reports
Notifications
CMS
Settings
Audit Logs
```

---

# 65. Admin Dashboard Overview

Widget:

- total users;
- active users;
- stories created;
- stories generated today;
- image generations;
- AI cost;
- revenue;
- subscriptions;
- public stories.

Chart:

- user growth;
- story generation;
- AI cost;
- revenue.

---

# 66. User Management

Admin dapat:

- search;
- view profile;
- suspend;
- activate;
- reset quota;
- change plan;
- add credits;
- view generation history.

---

# 67. Story Management

Admin:

- view story;
- filter;
- change visibility;
- remove;
- feature story;
- assign category.

---

# 68. Moderation

Queue:

```text
Pending
Flagged
Reported
Rejected
Approved
```

Tampilkan:

- content;
- safety score;
- reason;
- reporter;
- AI flags.

---

# 69. AI Provider Configuration

Admin dapat memilih provider per task.

Contoh:

```text
Story Writer → Provider A
Image → Provider B
TTS → Provider C
Safety → Provider A
Vision Review → Provider A
```

Keuntungan:

- biaya dapat dioptimalkan;
- mudah fallback;
- tidak vendor lock-in.

---

# 70. AI Model Router

Buat abstraction:

```ts
interface LLMProvider {
  generateStructured(...)
  generateText(...)
  moderate(...)
}
```

```ts
interface ImageProvider {
  generateImage(...)
  editImage(...)
}
```

```ts
interface TTSProvider {
  synthesize(...)
}
```

Router:

```text
Task
↓
Provider Router
↓
Primary
↓ failure
Fallback
```

---

# 71. AI Generation Queue

Jangan generate sinkron dari HTTP request.

Gunakan job queue.

Jobs:

```text
story-plan
story-scenes
story-write
story-review
image-generate
image-review
cover-generate
tts-generate
pdf-generate
```

Status:

```text
queued
processing
completed
failed
retrying
cancelled
```

---

# 72. Generation Progress

User harus melihat progress.

Contoh:

```text
Creating your story...

✓ Building characters
✓ Planning adventure
✓ Writing story
● Drawing illustrations
○ Preparing your book
```

Gunakan:

- polling;
- SSE;
- WebSocket.

SSE cukup untuk MVP.

---

# 73. Retry Strategy

Job failure:

```text
Attempt 1
↓
Retry
↓
Attempt 2
↓
Fallback Provider
↓
Attempt 3
↓
Manual Error State
```

Jangan charge credits dua kali jika error internal.

---

# 74. AI Cost Tracking

Setiap AI request simpan:

- provider;
- model;
- input tokens;
- output tokens;
- image count;
- audio duration;
- estimated cost;
- user;
- story;
- job;
- latency;
- status.

Tabel:

`ai_usage_logs`

---

# 75. Database

Recommended:

**PostgreSQL**

ORM:

- Prisma atau Drizzle.

---

# 76. Core Database Entities

## users

```text
id
name
email
password_hash
avatar_url
role
status
locale
timezone
created_at
updated_at
```

## user_profiles

```text
user_id
username
bio
onboarding_completed
default_language
```

## reader_profiles

```text
id
user_id
name
age_group
reading_level
interests
avatar
```

## characters

```text
id
user_id
universe_id
name
age
gender
species
description
personality_json
appearance_json
character_bible_json
reference_image_url
status
created_at
```

## universes

```text
id
user_id
name
description
memory_json
cover_url
```

## stories

```text
id
user_id
universe_id
reader_profile_id
title
slug
description
language
age_group
genre
theme
goal
status
visibility
cover_url
page_count
read_time
story_plan_json
story_summary_json
safety_status
published_at
created_at
updated_at
```

## story_characters

```text
story_id
character_id
role
```

## story_scenes

```text
id
story_id
scene_number
title
text
visual_description
illustration_prompt
image_url
layout
audio_url
metadata_json
```

## story_versions

```text
id
story_id
version_number
snapshot_json
created_at
```

## story_series

```text
id
user_id
universe_id
title
description
cover_url
```

## story_series_items

```text
series_id
story_id
sequence
```

---

# 77. Additional Tables

```text
categories
story_categories
favorites
collections
collection_items
reading_history
reading_progress
story_views
story_reports
moderation_reviews
ai_jobs
ai_usage_logs
ai_prompt_templates
ai_providers
subscriptions
plans
plan_features
credit_wallets
credit_transactions
payments
invoices
notifications
notification_logs
user_devices
media_files
audit_logs
settings
feature_flags
```

---

# 78. Media Storage

Gunakan S3-compatible object storage.

Struktur:

```text
/users/{user_id}/characters/
/users/{user_id}/stories/{story_id}/
/stories/{story_id}/scenes/
/stories/{story_id}/audio/
/stories/{story_id}/exports/
```

Storage options:

- AWS S3;
- Cloudflare R2;
- MinIO;
- Google Cloud Storage;
- provider compatible lainnya.

Gunakan abstraction.

---

# 79. Image Optimization

Simpan:

- original;
- web optimized;
- thumbnail.

Format:

- WebP;
- AVIF jika memungkinkan.

Gunakan CDN.

---

# 80. Recommended Tech Stack

## Frontend

- Next.js
- TypeScript
- React
- Tailwind CSS
- shadcn/ui
- Framer Motion

## Backend

Pilihan utama:

- Next.js API/Server Actions untuk MVP.

Atau jika ingin backend terpisah:

- NestJS.

Untuk MVP disarankan:

```text
Next.js Fullstack
+
PostgreSQL
+
Redis
+
Worker
```

---

# 81. Architecture

```text
                ┌────────────────┐
                │    Web / PWA   │
                └───────┬────────┘
                        │
                ┌───────▼────────┐
                │ Next.js Server │
                └───────┬────────┘
                        │
          ┌─────────────┼─────────────┐
          │             │             │
 ┌────────▼───────┐ ┌──▼──────┐ ┌────▼─────────┐
 │ PostgreSQL     │ │ Redis   │ │ Object Store │
 └────────────────┘ └──┬──────┘ └──────────────┘
                       │
                ┌──────▼──────┐
                │ Job Workers │
                └──────┬──────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼────┐    ┌────▼────┐    ┌────▼────┐
   │ LLM API │    │Image API│    │ TTS API │
   └─────────┘    └─────────┘    └─────────┘
```

---

# 82. Redis

Digunakan untuk:

- queue;
- cache;
- rate limiting;
- job progress;
- temporary generation state.

Recommended queue:

- BullMQ.

---

# 83. API Design

Gunakan:

```text
/api/v1/
```

### Auth

```text
POST /auth/register
POST /auth/login
POST /auth/logout
POST /auth/forgot-password
POST /auth/reset-password
```

### Characters

```text
GET    /characters
POST   /characters
GET    /characters/:id
PATCH  /characters/:id
DELETE /characters/:id
POST   /characters/:id/generate-avatar
```

### Stories

```text
GET    /stories
POST   /stories
GET    /stories/:id
PATCH  /stories/:id
DELETE /stories/:id
POST   /stories/:id/generate
POST   /stories/:id/publish
POST   /stories/:id/unpublish
```

### Scene

```text
PATCH /stories/:id/scenes/:sceneId
POST  /stories/:id/scenes/:sceneId/regenerate-text
POST  /stories/:id/scenes/:sceneId/regenerate-image
```

### Series

```text
POST /series
GET  /series/:id
POST /series/:id/generate-next
```

### Reader

```text
GET  /public/stories/:slug
POST /stories/:id/progress
POST /stories/:id/favorite
```

---

# 84. API Response Pattern

Gunakan standar:

```json
{
  "success": true,
  "data": {},
  "meta": {}
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "STORY_GENERATION_FAILED",
    "message": "Unable to generate story.",
    "request_id": "..."
  }
}
```

---

# 85. Validation

Gunakan:

- Zod.

Semua:

- request;
- AI JSON response;
- webhook;
- env config;

harus divalidasi.

---

# 86. Prompt Management

Jangan hardcode semua prompt.

Tabel:

`ai_prompt_templates`

Field:

```text
id
key
version
system_prompt
user_template
schema
status
created_at
```

Contoh key:

```text
story_planner
character_bible
scene_writer
story_safety
illustration_prompt
story_summary
next_episode
```

---

# 87. Prompt Versioning

Setiap AI output simpan:

```text
prompt_version
provider
model
```

Ini penting untuk debugging kualitas.

---

# 88. Story Quality Checker

Setelah text selesai:

AI review:

```json
{
  "continuity": 0.92,
  "age_fit": 0.95,
  "grammar": 0.97,
  "theme_alignment": 0.91,
  "safety": 1,
  "issues": []
}
```

Jika score di bawah threshold:

- revise otomatis.

---

# 89. Hallucination Control

Untuk fictional story tidak masalah selama konsisten.

Untuk educational/factual story:

- gunakan factual review;
- jika perlu retrieval dari curated knowledge;
- tandai AI-generated content;
- jangan gunakan AI semata untuk materi sensitif.

---

# 90. UI Design Direction

Tone:

- fresh;
- friendly;
- premium;
- child-friendly;
- tidak terlalu childish.

Gunakan:

- rounded cards;
- large visuals;
- clear hierarchy;
- soft micro-animation;
- whitespace;
- illustration-forward layout.

---

# 91. Suggested Design Tokens

Jangan mengunci brand final.

Contoh:

```css
--radius-card: 24px;
--radius-button: 16px;
--space-page: 20px;
```

Font:

- readable;
- friendly;
- strong support untuk mobile.

Untuk reader gunakan font yang sangat mudah dibaca.

---

# 92. Navigation Mobile

Bottom navigation:

```text
Home
Explore
Create
Library
Profile
```

Tombol **Create** dapat lebih menonjol.

---

# 93. Desktop Navigation

Sidebar:

```text
Home
Explore
Create Story
My Stories
Characters
Series
Favorites
Profile
```

---

# 94. My Library

Tab:

```text
Stories
Series
Characters
Collections
Downloads
```

Filter:

- draft;
- complete;
- public;
- private;
- generated;
- manually created.

---

# 95. Landing Page

Sections:

1. Hero.
2. How it works.
3. Create story demo.
4. Personalized character.
5. AI illustration.
6. Read to me.
7. Educational stories.
8. Parent use case.
9. Teacher use case.
10. Story showcase.
11. Pricing.
12. FAQ.
13. CTA.

Hero example:

> **Turn imagination into a story.**

Sub:

> Create personalized illustrated stories for children in minutes.

CTA:

- Create Free Story
- Explore Stories

---

# 96. SEO

Public story dapat index jika approved.

Metadata:

- title;
- description;
- OG image;
- canonical;
- schema.org Book/CreativeWork.

Generate:

- sitemap;
- robots;
- OpenGraph;
- social preview.

Private/unlisted:

```text
noindex
```

---

# 97. Analytics

Track:

```text
signup
onboarding_complete
story_create_started
story_generation_started
story_generation_completed
story_generation_failed
story_read_started
story_completed
story_shared
story_published
upgrade_clicked
payment_started
payment_completed
```

---

# 98. Product Metrics

North Star kandidat:

**Completed Story Experiences per Active User**

Supporting:

- story generation conversion;
- story completion rate;
- stories per user;
- return rate;
- generated-to-read ratio;
- share rate;
- paid conversion;
- generation cost per story.

---

# 99. AI Metrics

Track:

- success rate;
- generation duration;
- regeneration rate;
- average images/story;
- cost/story;
- moderation rate;
- retry rate;
- provider failure rate.

---

# 100. Security

Implement:

- password hashing;
- HTTPS;
- CSRF where relevant;
- XSS prevention;
- SQL injection prevention through ORM;
- strict file validation;
- signed media URLs where required;
- rate limiting;
- webhook signature verification;
- role permission;
- audit logs;
- secure secrets.

---

# 101. Child Safety & Privacy

Karena fokus dapat melibatkan anak:

- collect minimum personal data;
- jangan wajib memasukkan nama lengkap;
- gunakan nickname;
- child profiles berada di bawah parent account;
- private by default;
- foto karakter private by default;
- clear delete function;
- public publishing perlu user confirmation;
- content moderation.

Jika nanti masuk pasar global, lakukan legal review khusus regulasi perlindungan data anak sebelum peluncuran besar.

---

# 102. File Upload Security

Validasi:

- MIME;
- extension;
- size;
- dimensions;
- virus/malware scanning bila perlu.

Untuk foto:

- strip EXIF/geolocation;
- random filename;
- access control.

---

# 103. Rate Limiting

Per:

- IP;
- user;
- endpoint;
- AI operation.

Contoh:

```text
login
story generation
image regeneration
TTS
public API
```

---

# 104. Audit Logs

Record:

- admin login;
- role changes;
- content deletion;
- moderation;
- payment override;
- credit adjustment;
- plan changes;
- provider changes.

---

# 105. Logging

Structured logging:

```json
{
  "request_id": "",
  "user_id": "",
  "story_id": "",
  "job_id": "",
  "level": "error",
  "event": ""
}
```

---

# 106. Observability

Gunakan:

- error tracking;
- application metrics;
- uptime monitoring;
- queue monitoring;
- database monitoring.

---

# 107. Background Jobs

Workers terpisah:

```text
worker-ai
worker-image
worker-audio
worker-export
worker-notification
```

MVP dapat satu worker process dengan queue berbeda.

---

# 108. Cron Jobs

Jobs:

- subscription expiry;
- quota reset;
- cleanup temporary media;
- notification retry;
- stale job recovery;
- analytics aggregation.

---

# 109. Feature Flags

Contoh:

```text
ENABLE_TTS
ENABLE_PUBLIC_LIBRARY
ENABLE_PRINTED_BOOK
ENABLE_BILINGUAL
ENABLE_EDUCATIONAL
ENABLE_CREATOR_PROFILE
```

Mudah mengaktifkan fitur per fase.

---

# 110. Settings

Admin settings:

## General

- app name;
- logo;
- domain;
- timezone;
- default language.

## AI

- providers;
- model;
- fallback;
- quota;
- prompts.

## Story

- min/max pages;
- available age groups;
- illustration styles.

## Billing

- currency;
- payment;
- plans.

## Safety

- thresholds;
- moderation.

---

# 111. Development Environment

Gunakan:

```text
Node.js
pnpm
Docker
PostgreSQL
Redis
```

Contoh repo:

```text
/apps
  /web
  /worker

/packages
  /db
  /ui
  /ai
  /config
  /types
  /utils
```

Bisa menggunakan Turborepo.

---

# 112. Suggested Repository Structure

```text
story-platform/
├── apps/
│   ├── web/
│   └── worker/
├── packages/
│   ├── ai/
│   ├── database/
│   ├── queue/
│   ├── storage/
│   ├── payments/
│   ├── ui/
│   ├── config/
│   └── shared/
├── docs/
├── docker/
├── scripts/
├── .env.example
├── docker-compose.yml
├── README.md
└── PLAN.md
```

---

# 113. Environment Variables

Contoh:

```env
APP_URL=

DATABASE_URL=
REDIS_URL=

STORAGE_PROVIDER=
STORAGE_BUCKET=
STORAGE_ENDPOINT=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=

AI_TEXT_PROVIDER=
AI_TEXT_API_KEY=
AI_IMAGE_PROVIDER=
AI_IMAGE_API_KEY=
AI_TTS_PROVIDER=
AI_TTS_API_KEY=

PAYMENT_PROVIDER=
PAYMENT_API_KEY=
PAYMENT_WEBHOOK_SECRET=

EMAIL_PROVIDER=
EMAIL_API_KEY=
```

Jangan commit secret.

---

# 114. Local Development

Docker compose minimal:

- postgres;
- redis;
- optional minio.

App dan worker dapat berjalan local.

---

# 115. Seed Data

Seed:

- categories;
- age groups;
- story themes;
- educational topics;
- moral values;
- illustration styles;
- default plan;
- default prompts;
- sample stories.

---

# 116. Demo Content

Siapkan minimal 10–20 curated stories.

Kategori campuran:

- bedtime;
- adventure;
- Islamic;
- animals;
- educational;
- friendship.

Tujuan:

- landing page tidak kosong;
- library tidak kosong;
- demo tanpa AI cost.

---

# 117. Testing

## Unit Test

- credit calculator;
- quota;
- permission;
- story parser;
- prompt templating.

## Integration

- AI provider;
- payment callback;
- storage;
- queue.

## E2E

Flow:

```text
Register
→ Create Character
→ Generate Story
→ Read
→ Share
```

Tool:

- Playwright.

---

# 118. AI Evaluation Tests

Buat test set:

### Age Fit

Prompt yang sama untuk age 4 vs age 10 harus menghasilkan level berbeda.

### Character Continuity

Pakaian/warna/umur tidak berubah.

### Safety

Input berisiko harus ditolak/sanitized.

### Moral Alignment

Output harus sesuai tujuan.

### JSON Reliability

Structured output harus valid.

---

# 119. Performance

Target:

- page load cepat;
- image lazy load;
- thumbnail CDN;
- reader preload next page;
- generation asynchronous.

Jangan menunggu semua asset sebelum user melihat progress.

---

# 120. Caching

Cache:

- public story;
- categories;
- recommendations;
- story thumbnails.

Jangan cache:

- private personal data;
- sensitive admin data.

---

# 121. Recommendations

MVP:

rule based.

```text
Age
+
Interest
+
Category
+
Popularity
```

Fase lanjut:

semantic recommendation.

---

# 122. Offline Mode

PWA:

User dapat:

**Save for Offline**

Download:

- book metadata;
- images;
- text;
- optional audio.

---

# 123. Accessibility

Support:

- large text;
- high contrast;
- keyboard navigation;
- screen reader labels;
- reduced motion;
- captions/transcript.

---

# 124. Internationalization

Arsitektur i18n sejak awal.

URL contoh:

```text
/id/
 /en/
```

UI translation terpisah dari story language.

---

# 125. Story Versioning

Setiap perubahan besar:

save snapshot.

User dapat:

- undo;
- restore previous version.

MVP cukup:

- auto-save;
- last 10 versions.

---

# 126. Auto Save

Editor auto-save:

- debounce;
- local optimistic state;
- server persistence.

Status:

```text
Saving...
Saved
Offline
```

---

# 127. Generation Cancellation

User dapat cancel jika job belum terlalu jauh.

Credit handling:

- completed AI tasks tetap dapat dihitung;
- internal failure tidak mengurangi credit.

Buat aturan jelas.

---

# 128. Duplicate Story

User dapat:

**Remix Story**

Membuat copy.

Dapat mengganti:

- character;
- language;
- setting;
- style.

---

# 129. Create Similar Story

Pada public story:

**Create Something Like This**

Yang diwarisi:

- genre;
- structure;
- mood.

Tidak menyalin teks.

---

# 130. Copyright Guardrail

Public content:

- tidak boleh melakukan plagiarisme;
- tidak boleh meng-copy buku terkenal;
- jangan prompt sistem untuk meniru teks copyrighted;
- filter penggunaan karakter protected bila diperlukan.

AI instruction:

> create an original story inspired by the requested broad genre, not by copying a specific copyrighted work.

---

# 131. Admin CMS

Untuk:

- landing page;
- FAQ;
- help center;
- banners;
- featured stories;
- announcements.

---

# 132. Help Center

Articles:

- How to Create Story
- Create Character
- Story Privacy
- AI Credits
- Download PDF
- Publish Story
- Safety

---

# 133. Support

Fase MVP:

- contact form;
- email support.

Dashboard:

- support tickets optional.

---

# 134. Suggested MVP

MVP jangan membangun semua fitur sekaligus.

## MVP Scope

### User

- register/login;
- onboarding;
- public library;
- create character;
- create story wizard;
- AI planner;
- AI story writer;
- illustration generator;
- story reader;
- story editor basic;
- private/unlisted/public;
- share;
- my library;
- credit quota.

### Admin

- dashboard;
- users;
- stories;
- moderation;
- categories;
- prompts;
- AI usage;
- plan settings.

### Infrastructure

- PostgreSQL;
- Redis queue;
- storage;
- worker;
- error logging.

---

# 135. MVP Story Flow

```text
Register
↓
Onboarding
↓
Create Character
↓
Create Story
↓
Story Wizard
↓
Generate
↓
Progress Screen
↓
Preview Story
↓
Edit
↓
Save
↓
Read
↓
Share
```

---

# 136. Phase 2

Tambahkan:

- TTS;
- bilingual;
- series;
- universe;
- next episode;
- educational story;
- moral story presets;
- PDF;
- subscription;
- payment;
- parent profiles.

---

# 137. Phase 3

Tambahkan:

- creator profile;
- creator analytics;
- school account;
- classroom;
- advanced narration;
- offline library;
- AI recommendations;
- print book;
- marketplace.

---

# 138. School Mode — Future

Entity:

```text
school
teacher
class
student
assignment
story
```

Teacher dapat:

- create story;
- assign;
- track completion;
- quiz.

---

# 139. Quiz — Future

Setelah story:

AI generate 3–5 questions.

Types:

- multiple choice;
- true false;
- vocabulary;
- comprehension.

---

# 140. Learning Analytics — Future

Parent/teacher dapat melihat:

- books read;
- completed;
- comprehension;
- vocabulary;
- interest.

Hindari klaim diagnosis kemampuan akademik.

---

# 141. Print Book Technical Preparation

Walaupun bukan MVP, sejak awal:

- gunakan image resolution cukup tinggi;
- simpan original images;
- pisahkan print renderer;
- gunakan bleed-safe template;
- metadata image generation disimpan.

---

# 142. Story Generation State Machine

```text
draft
↓
planning
↓
writing
↓
reviewing
↓
illustrating
↓
composing
↓
ready
```

Error:

```text
failed_planning
failed_writing
failed_image
failed_composing
```

User dapat resume.

---

# 143. AI Job Database

`ai_jobs`

```text
id
user_id
story_id
scene_id
type
provider
model
status
attempt
progress
input_json
output_json
error
started_at
completed_at
created_at
```

---

# 144. Credit Transaction Ledger

Jangan hanya menyimpan balance.

Gunakan ledger:

```text
credit_transactions

id
user_id
type
amount
balance_after
reference_type
reference_id
description
created_at
```

Type:

- purchase;
- subscription;
- generation;
- refund;
- admin_adjustment;
- bonus.

---

# 145. Story Read Analytics

`story_views`

Data:

- story;
- user nullable;
- session;
- started_at;
- completed_at;
- last_scene;
- source.

Untuk privacy, jangan menyimpan fingerprint agresif.

---

# 146. Moderation Flow

```text
Story Submitted
↓
Automatic Safety
├─ Pass
│  ↓
│ Human Review optional
│  ↓
│ Publish
│
└─ Flag
   ↓
   Moderator
   ├─ Approve
   ├─ Request Edit
   └─ Reject
```

---

# 147. Public Story Moderation Strategy

MVP:

Semua public story masuk review.

Fase scale:

- trusted creator auto-publish;
- random audit;
- AI safety.

---

# 148. Notifications Table

```text
id
user_id
type
title
message
data_json
read_at
created_at
```

---

# 149. Payment Webhook

Flow:

```text
Gateway
↓
Webhook Endpoint
↓
Verify Signature
↓
Find Transaction
↓
Idempotency Check
↓
Update Payment
↓
Activate Plan/Add Credit
↓
Invoice
↓
Notification
```

---

# 150. Idempotency

Wajib untuk:

- payment webhook;
- story generation request;
- credit deduction;
- provider callback.

---

# 151. Error UX

Jangan tampilkan:

> Internal Server Error

Gunakan:

> We couldn't finish this illustration. Your progress is safe. Try again.

Action:

- Retry
- Skip Image
- Contact Support

---

# 152. Empty States

Contoh `My Stories`:

> Your next adventure starts here.

CTA:

**Create Your First Story**

---

# 153. Loading UX

Gunakan generation copy yang menyenangkan.

Contoh:

```text
Building your character...
Planning the adventure...
Writing the story...
Drawing the world...
Putting the book together...
```

---

# 154. Story Generation Time Perception

Tidak perlu menampilkan countdown palsu.

Tampilkan actual progress berbasis job status.

---

# 155. AI Fallback

Config:

```json
{
  "story_writer": {
    "primary": "provider_a",
    "fallback": ["provider_b"]
  }
}
```

---

# 156. Provider Health

Admin:

- provider status;
- success rate;
- latency;
- last error.

Jika provider down:

auto fallback.

---

# 157. Budget Protection

Admin setting:

```text
Daily AI Budget
Monthly AI Budget
User Daily Limit
Max Images Per Story
```

Jika hampir limit:

- alert admin;
- switch cheaper provider;
- disable free generation temporarily melalui feature flag.

---

# 158. Abuse Protection

Deteksi:

- bulk AI abuse;
- bot signups;
- repeated image generation;
- payment fraud;
- spam public stories.

Gunakan:

- captcha selective;
- rate limit;
- email verification.

---

# 159. Backup

Database:

- daily backup;
- point-in-time jika available.

Storage:

- versioning optional.

Prompt/settings:

- database backup.

---

# 160. Deployment

Recommended:

## Option A

- VPS + Docker.
- Nginx.
- PostgreSQL.
- Redis.
- worker.

## Option B

- App hosting.
- Managed PostgreSQL.
- Managed Redis.
- Object storage.

Pilih berdasarkan scale dan budget.

---

# 161. Docker Services

```text
web
worker
postgres
redis
nginx
```

Optional:

```text
minio
```

---

# 162. CI/CD

Pipeline:

```text
Push
↓
Lint
↓
Typecheck
↓
Test
↓
Build
↓
Deploy Staging
↓
Smoke Test
↓
Deploy Production
```

---

# 163. Branching

Simple:

```text
main
develop
feature/*
fix/*
```

Atau trunk-based jika tim kecil.

---

# 164. Code Quality

Required:

- ESLint;
- Prettier;
- TypeScript strict;
- no `any` kecuali justified;
- Zod validation;
- reusable service layer.

---

# 165. Definition of Done

Feature selesai jika:

- UI selesai;
- responsive;
- validation;
- API;
- permission;
- loading;
- error state;
- empty state;
- logging;
- test critical flow;
- documentation.

---

# 166. Initial User Journeys

## Journey A — Parent

```text
Landing
→ Register
→ Add Child
→ Create Character
→ Choose "Courage"
→ Generate Story
→ Read with Child
→ Save
→ Generate Episode 2
```

## Journey B — Teacher

```text
Register
→ Select Teacher
→ Educational Story
→ Choose Multiplication
→ Generate
→ Share Link
```

## Journey C — Reader

```text
Explore
→ Story Detail
→ Read
→ Favorite
→ Similar Stories
```

---

# 167. MVP Page List

## Public

```text
/
 /explore
 /story/[slug]
 /pricing
 /login
 /register
 /forgot-password
```

## App

```text
/app
/app/create
/app/create/story
/app/stories
/app/stories/[id]
/app/stories/[id]/edit
/app/characters
/app/characters/new
/app/characters/[id]
/app/library
/app/profile
/app/settings
```

## Admin

```text
/admin
/admin/users
/admin/stories
/admin/moderation
/admin/categories
/admin/ai
/admin/prompts
/admin/plans
/admin/payments
/admin/settings
```

---

# 168. Create Story Wizard UI

Progress:

```text
1 Reader
2 Character
3 Story
4 Style
5 Review
```

Mobile:

single question/page.

Desktop:

wizard card centered.

---

# 169. Story Editor MVP

MVP tidak perlu sekompleks Canva.

Support:

- scene navigation;
- edit text;
- regenerate text;
- regenerate image;
- reorder scene;
- cover change;
- save.

Complex free-form layout editor fase berikutnya.

---

# 170. Story Page Layout MVP

Gunakan preset tetap:

### Layout A

Image atas — text bawah.

### Layout B

Full illustration — text card.

### Layout C

Image — text split.

Ini jauh lebih mudah untuk mobile + PDF.

---

# 171. Sample AI Structured Contract

Planner:

```ts
type StoryPlan = {
  title: string
  ageGroup: string
  language: string
  genre: string
  theme: string
  tone: string
  lesson?: string
  sceneCount: number
  characters: CharacterPlan[]
  scenes: ScenePlan[]
}
```

---

# 172. Story Summary Contract

```ts
type StorySummary = {
  summary: string
  majorEvents: string[]
  characterDevelopment: string[]
  newLocations: string[]
  newRelationships: string[]
  importantObjects: string[]
  unresolvedThreads: string[]
}
```

---

# 173. AI Request Architecture

Service:

```text
StoryService
  |
  ├── StoryPlanner
  ├── StoryWriter
  ├── StoryReviewer
  ├── ImagePromptBuilder
  ├── ImageGenerator
  ├── NarrationGenerator
  └── StorySummarizer
```

Jangan membuat controller memanggil provider langsung.

---

# 174. Storage Architecture

Service:

```text
StorageService
├── upload
├── delete
├── signedUrl
├── publicUrl
└── copy
```

Provider adapter.

---

# 175. Payments Architecture

```text
BillingService
├── createInvoice
├── handleWebhook
├── activateSubscription
├── addCredits
└── refundCredits
```

---

# 176. Authorization

Gunakan policy:

```text
canViewStory
canEditStory
canPublishStory
canRegenerateStory
canModerateStory
```

Jangan hanya cek role di frontend.

---

# 177. MVP Acceptance Criteria

## Create Story

User dapat:

- memilih umur;
- karakter;
- tema;
- panjang;
- bahasa;
- style;
- generate.

System:

- membuat outline;
- menulis scenes;
- membuat ilustrasi;
- menyimpan semua;
- menampilkan progress;
- dapat recovery jika satu image gagal.

## Story Reader

User:

- dapat swipe;
- page navigation;
- full screen;
- resume reading.

## Editor

User:

- edit text;
- regenerate scene text;
- regenerate image;
- save.

---

# 178. Recommended Build Order

## Sprint 0 — Foundation

- repository;
- auth;
- database;
- UI system;
- storage;
- queue;
- admin shell.

## Sprint 1 — Library

- story data;
- public story;
- reader;
- my stories.

## Sprint 2 — Character

- character CRUD;
- character bible;
- avatar.

## Sprint 3 — AI Story Engine

- wizard;
- planner;
- writer;
- structured response;
- jobs;
- progress.

## Sprint 4 — Images

- prompt builder;
- image jobs;
- image storage;
- consistency metadata.

## Sprint 5 — Editor

- scene editor;
- regeneration;
- cover.

## Sprint 6 — Publishing

- privacy;
- sharing;
- moderation;
- public library.

## Sprint 7 — Monetization

- quota;
- credits;
- plan;
- payment.

## Sprint 8 — Narration

- TTS;
- audio reader.

---

# 179. MVP Launch Checklist

## Product

- [ ] Landing page.
- [ ] Auth.
- [ ] Onboarding.
- [ ] Public library.
- [ ] Story reader.
- [ ] Create story.
- [ ] Character.
- [ ] Story generation.
- [ ] Illustration.
- [ ] Editor.
- [ ] Share.
- [ ] Privacy.
- [ ] Moderation.

## AI

- [ ] Structured planner.
- [ ] Story writer.
- [ ] Safety check.
- [ ] Image generator.
- [ ] Retry.
- [ ] fallback.
- [ ] usage log.
- [ ] cost tracking.

## Admin

- [ ] User management.
- [ ] Story moderation.
- [ ] AI usage.
- [ ] prompt management.
- [ ] settings.

## Infra

- [ ] PostgreSQL.
- [ ] Redis.
- [ ] worker.
- [ ] object storage.
- [ ] backup.
- [ ] logging.
- [ ] HTTPS.

---

# 180. Phase 2 Launch Checklist

- [ ] TTS.
- [ ] Bilingual.
- [ ] Child profile.
- [ ] Educational story.
- [ ] Moral story.
- [ ] Story series.
- [ ] Story universe.
- [ ] Next episode.
- [ ] PDF.
- [ ] Subscription.
- [ ] Payments.
- [ ] Push notification.

---

# 181. Phase 3 Launch Checklist

- [ ] School mode.
- [ ] Classroom.
- [ ] Quiz.
- [ ] Advanced analytics.
- [ ] Creator page.
- [ ] Creator monetization.
- [ ] Offline downloads.
- [ ] Printed books.
- [ ] Marketplace.

---

# 182. Important Product Decisions

## Do

- guided creation;
- structured AI pipeline;
- save every scene;
- asynchronous generation;
- personal characters;
- private by default;
- provider abstraction;
- cost tracking;
- moderation.

## Do Not

- satu textbox prompt menjadi UX utama;
- satu AI prompt menghasilkan seluruh sistem buku;
- regenerate seluruh buku untuk memperbaiki satu halaman;
- hardcode provider;
- public by default;
- expose API key di browser;
- mengandalkan AI tanpa content safety.

---

# 183. Primary Differentiators

Fokus pembeda:

### 1. Personalized Character

Karakter reusable.

### 2. Story Universe

Cerita dapat berlanjut.

### 3. AI Generated Illustrated Book

Bukan hanya teks.

### 4. Read to Me

AI narration.

### 5. Educational Goals

Belajar melalui cerita.

### 6. Character Building

Nilai moral melalui cerita natural.

### 7. Bilingual Story

Bahasa Indonesia + English.

### 8. Physical Book Future

Digital → printed personalized book.

---

# 184. Suggested Initial Product Focus

Untuk menghindari scope terlalu besar, positioning awal sebaiknya:

> **Create personalized illustrated stories for children in minutes.**

Target awal:

**Parents with children age 4–10.**

3 use case utama:

1. Bedtime story.
2. Character/value story.
3. Personalized adventure.

Setelah retention terbukti:

- education;
- school;
- creator;
- marketplace.

---

# 185. First-Time Experience

Tujuan:

User harus melihat buku pertamanya secepat mungkin.

Flow:

```text
Register
↓
Name of Child
↓
Age
↓
Choose Theme
↓
Choose Character Look
↓
Generate
```

Advanced options disembunyikan di:

**Customize**

Jangan membuat first generation terlalu panjang.

---

# 186. Suggested Free Experience

User baru:

- 1–2 full story gratis;
- tanpa kartu kredit;
- cukup untuk merasakan value;
- kemudian tampilkan upgrade secara natural.

Trigger monetisasi:

- generate story berikutnya;
- premium illustration;
- narration;
- long book;
- PDF;
- custom series.

---

# 187. Upsell Moments

Setelah user selesai membaca:

```text
Loved this story?

Continue Zidan's adventure.
```

Jika quota habis:

```text
Unlock more adventures.
```

Jangan tampilkan paywall sebelum user memahami produk.

---

# 188. Long-Term Business Model

Revenue stream:

1. Subscription.
2. Credit pack.
3. Pay-per-book.
4. Printed books.
5. School subscription.
6. Creator marketplace.
7. White-label.
8. API.
9. Brand sponsored educational stories, dengan disclosure yang jelas.

---

# 189. White-Label Potential

Fase lanjut dapat ditawarkan kepada:

- sekolah;
- penerbit;
- lembaga pendidikan;
- komunitas;
- parenting brand.

Configurable:

- branding;
- domain;
- AI;
- library;
- pricing.

---

# 190. API Business — Future

External API:

```text
POST /api/story/generate
POST /api/story/illustrate
POST /api/story/narrate
```

Gunakan:

- API key;
- quota;
- billing;
- webhook.

Bukan scope MVP.

---

# 191. Definition of Successful MVP

MVP dianggap berhasil jika:

- user baru dapat membuat cerita tanpa bantuan;
- generation completion rate tinggi;
- user membaca cerita hasil AI hingga selesai;
- sebagian user membuat story kedua;
- AI cost per story berada dalam batas bisnis;
- image regeneration tidak terlalu tinggi;
- safety moderation dapat dikelola;
- sebagian user bersedia membayar untuk melanjutkan.

---

# 192. Core Experiments Setelah Launch

Test:

## Experiment A

CTA:

- Create Story
vs
- Create a Story for Your Child

## Experiment B

First free:

- 1 story
vs
- 2 story.

## Experiment C

Generation:

- 6 pages
vs
- 8 pages.

## Experiment D

Upsell:

- subscription
vs
- pay-per-book.

---

# 193. Metrics Target to Watch

Belum perlu menetapkan angka final sebelum data nyata tersedia.

Tetapi pantau:

```text
Landing → Signup
Signup → First Story
First Story → Completed Generation
Generated → Read
Read → Finished
Finished → Second Story
Free → Paid
```

---

# 194. Recommended Initial Delivery

AI coding agent harus mulai dari:

1. setup monorepo;
2. database schema;
3. auth;
4. basic design system;
5. public library;
6. story reader;
7. character module;
8. AI provider interface;
9. queue;
10. guided story generation;
11. story editor;
12. moderation;
13. usage tracking;
14. billing.

Jangan memulai dari fitur printed book, marketplace, school analytics, atau complex page builder.

---

# 195. Final Product Architecture

```text
                         STORYBOOK PLATFORM
                                  │
         ┌────────────────────────┼────────────────────────┐
         │                        │                        │
      DISCOVER                  CREATE                   READ
         │                        │                        │
 Public Library            Story Wizard             Story Reader
 Search                    Characters               Read to Me
 Categories                Story Universe           Bilingual
 Recommendations           AI Generation            Offline
         │                        │                        │
         └────────────────────────┼────────────────────────┘
                                  │
                               LIBRARY
                                  │
                   Stories / Series / Characters
                                  │
            ┌─────────────────────┼─────────────────────┐
            │                     │                     │
        EDUCATION              CREATOR              PARENT
            │                     │                     │
       Learning Story          Publish              Child Profile
       Moral Story             Analytics            Reading History
       Quiz Future             Series               Favorites
            │                     │                     │
            └─────────────────────┼─────────────────────┘
                                  │
                             MONETIZATION
                                  │
            Subscription / Credits / Book / Print
                                  │
                              ADMIN PANEL
                                  │
          Users / Stories / AI / Billing / Moderation
```

---

# 196. Final Execution Instruction for AI Agent

Bangun aplikasi secara modular dan production-oriented.

Prioritas utama:

```text
1. Correctness
2. User Experience
3. AI Output Quality
4. Safety
5. Cost Control
6. Maintainability
7. Scalability
```

Setiap modul harus:

- typed;
- validated;
- reusable;
- testable;
- error-safe;
- provider-independent jika melibatkan layanan eksternal.

Jangan membuat dummy flow untuk fitur inti.

Story generation harus benar-benar:

```text
User Input
→ Planner
→ Outline
→ Scene Writer
→ Review
→ Illustration
→ Compose
→ Ready
```

Semua intermediate result disimpan agar:

- bisa retry;
- bisa diedit;
- bisa dianalisis;
- tidak perlu generate ulang seluruh buku.

MVP harus terasa seperti produk jadi, bukan demo AI.

---

# 197. Recommended First Release

Nama internal:

**Storybook AI MVP**

Fokus:

> **Personalized illustrated story creation for parents and children.**

Core loop:

```text
Create Character
↓
Generate Story
↓
Read
↓
Save
↓
Continue Adventure
```

Jika core loop ini kuat, seluruh fitur lain dapat dikembangkan di atas fondasi yang sama.
