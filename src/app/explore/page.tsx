"use client";

import { useMemo, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StoryCard } from "@/components/StoryCard";
import { CATEGORIES, SAMPLE_STORIES, searchStories } from "@/data/stories";

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [age, setAge] = useState("Semua");

  const stories = useMemo(() => {
    return searchStories(query).filter((story) => {
      const catOk = category === "Semua" || story.categories.includes(category);
      const ageOk = age === "Semua" || story.ageGroup === age;
      return catOk && ageOk;
    });
  }, [query, category, age]);

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-4xl">Perpustakaan</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {SAMPLE_STORIES.length} cerita kurasi siap dibaca tanpa biaya AI. Campuran bedtime,
          petualangan, Islami, belajar, persahabatan, dan misteri.
        </p>
        <div className="mt-6 flex flex-col gap-3 md:flex-row">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari judul, karakter, atau tema..."
            className="h-12 flex-1 rounded-full border border-line bg-white px-5"
          />
          <select
            value={age}
            onChange={(event) => setAge(event.target.value)}
            className="h-12 rounded-full border border-line bg-white px-4"
          >
            {["Semua", "3-5", "6-8", "9-12"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          {["Semua", ...CATEGORIES].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                category === item ? "bg-ink text-paper" : "bg-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
        {stories.length === 0 ? (
          <p className="py-16 text-center text-muted">Tidak ada cerita dengan filter itu.</p>
        ) : null}
      </main>
      <SiteFooter />
    </div>
  );
}
