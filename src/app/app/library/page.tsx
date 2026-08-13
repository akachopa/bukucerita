"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StoryCard } from "@/components/StoryCard";
import { SAMPLE_STORIES } from "@/data/stories";
import { store } from "@/lib/store";
import type { Story } from "@/types/story";

export default function LibraryPage() {
  const [tab, setTab] = useState<"mine" | "fav" | "public">("mine");
  const [mine, setMine] = useState<Story[]>([]);
  const [fav, setFav] = useState<string[]>([]);

  useEffect(() => {
    setMine(store.getMyStories());
    setFav(store.getFavorites());
  }, []);

  const favorites = SAMPLE_STORIES.filter((story) => fav.includes(story.id));

  return (
    <AppShell>
      <h1 className="font-display text-4xl">Rak buku</h1>
      <div className="mt-4 flex gap-2">
        {[
          ["mine", "Ceritaku"],
          ["fav", "Favorit"],
          ["public", "Publik"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as typeof tab)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              tab === id ? "bg-ink text-paper" : "bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "mine" && mine.length === 0 ? (
        <p className="mt-10 text-muted">Petualangan berikutnya dimulai di sini. Buat cerita pertamamu.</p>
      ) : null}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tab === "mine"
          ? mine.map((story) => (
              <StoryCard key={story.id} story={story} href={`/app/stories/${story.id}`} />
            ))
          : null}
        {tab === "fav"
          ? favorites.map((story) => <StoryCard key={story.id} story={story} />)
          : null}
        {tab === "public"
          ? SAMPLE_STORIES.slice(0, 9).map((story) => <StoryCard key={story.id} story={story} />)
          : null}
      </div>
    </AppShell>
  );
}
