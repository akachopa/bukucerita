"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StoryCard } from "@/components/StoryCard";
import { SAMPLE_STORIES, getFeaturedStories } from "@/data/stories";
import { store } from "@/lib/store";
import type { Story } from "@/types/story";

export default function AppHomePage() {
  const [mine, setMine] = useState<Story[]>([]);
  const [name, setName] = useState("Robbi");

  useEffect(() => {
    setMine(store.getMyStories());
    setName(store.getUser()?.name ?? "Robbi");
  }, []);

  return (
    <AppShell>
      <section className="overflow-hidden rounded-[32px] bg-ink px-6 py-8 text-paper">
        <p className="text-sm text-paper/60">Selamat datang kembali</p>
        <h1 className="mt-1 font-display text-4xl">Hai, {name}. Cerita apa hari ini?</h1>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/app/create" className="rounded-full bg-brand px-5 py-2.5 font-bold">
            Buat cerita
          </Link>
          <Link href="/app/create?mode=surprise" className="rounded-full bg-white/10 px-5 py-2.5 font-bold">
            Kejutkan aku
          </Link>
        </div>
      </section>

      {mine.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl">Baru dibuat</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mine.slice(0, 3).map((story) => (
              <StoryCard key={story.id} story={story} href={`/app/stories/${story.id}`} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl">Rekomendasi</h2>
          <Link href="/explore" className="text-sm font-bold text-brand">
            Semua
          </Link>
        </div>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {getFeaturedStories()
            .slice(0, 6)
            .map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl">Cerita edukasi</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_STORIES.filter((story) => story.goal === "learning")
            .slice(0, 3)
            .map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
        </div>
      </section>
    </AppShell>
  );
}
