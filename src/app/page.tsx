import Link from "next/link";
import { SceneArt } from "@/components/SceneArt";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StoryCard } from "@/components/StoryCard";
import { SAMPLE_STORIES, getFeaturedStories } from "@/data/stories";

const steps = [
  { title: "Pilih anak & karakter", text: "Tanpa prompt kosong. Cukup nama, umur, dan wajah karakter." },
  { title: "Pilih tema", text: "Petualangan, tidur, nilai, belajar, atau kejutan dari AI." },
  { title: "Baca bukunya", text: "Halaman bergambar, bisa dibagikan, bisa dilanjutkan jadi seri." },
];

export default function HomePage() {
  const featured = getFeaturedStories().slice(0, 6);

  return (
    <div>
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Netflix untuk baca + Canva untuk buat
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[1.05] md:text-6xl">
              Ubah imajinasi jadi buku cerita.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              Platform buku cerita bergambar untuk orang tua dan anak. Buat cerita personal
              dalam hitungan menit — lengkap dengan karakter, halaman, dan pesan yang aman.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="rounded-full bg-brand px-6 py-3 font-bold text-white">
                Buat cerita gratis
              </Link>
              <Link href="/explore" className="rounded-full bg-white px-6 py-3 font-bold shadow">
                Jelajah perpustakaan
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">
              {SAMPLE_STORIES.length} cerita contoh siap dibaca · tanpa kartu kredit
            </p>
          </div>
          <div className="relative">
            <div className="story-card floaty overflow-hidden rounded-[36px]">
              <SceneArt palette="sunset" motif="kite" className="aspect-[4/3]" title="Petualangan" />
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Contoh buku</p>
                <h2 className="font-display text-2xl">Zidan dan Layang-Layang Merah</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  10 halaman · usia 6–8 · tidak mudah menyerah
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="font-display text-3xl">Cara kerjanya</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="story-card rounded-[28px] p-5">
                <p className="text-sm font-bold text-brand">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl">Cerita pilihan</h2>
            <Link href="/explore" className="text-sm font-bold text-brand">
              Lihat semua
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
          {[
            ["Untuk orang tua", "Bedtime story dengan nama anak, nilai, dan karakter yang bisa dipakai lagi."],
            ["Untuk guru", "Cerita pembelajaran, bilingual, lalu dibagikan ke murid lewat tautan."],
            ["Untuk anak", "Baca, geser halaman, pilih karakter, dan minta petualangan berikutnya."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[28px] bg-white p-6 story-card">
              <h3 className="font-display text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="overflow-hidden rounded-[36px] bg-ink px-6 py-12 text-paper md:px-12">
            <h2 className="font-display text-4xl">Siap membuat buku pertama?</h2>
            <p className="mt-3 max-w-xl text-paper/70">
              Dua cerita AI gratis untuk merasakan produk. Tidak perlu mengerti prompt.
            </p>
            <Link href="/app/create" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-bold text-white">
              Mulai sekarang
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
