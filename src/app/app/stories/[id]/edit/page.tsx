"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { SceneArt } from "@/components/SceneArt";
import { store } from "@/lib/store";
import { useMyStory } from "@/lib/use-store";
import type { Story } from "@/types/story";

export default function EditStoryPage() {
  const params = useParams<{ id: string }>();
  const stored = useMyStory(params.id);
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState("Tersimpan");

  if (!stored) {
    return (
      <AppShell>
        <p>Cerita tidak ditemukan.</p>
      </AppShell>
    );
  }

  const story = stored;
  const scene = story.scenes[index];

  function persist(next: Story) {
    store.saveStory(next);
    setSaved("Tersimpan");
  }

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-3xl">Editor</h1>
        <p className="text-sm text-muted">{saved}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[220px_1fr_280px]">
        <aside className="grid h-fit gap-2">
          {story.scenes.map((item, sceneIndex) => (
            <button
              key={item.sceneNumber}
              type="button"
              onClick={() => setIndex(sceneIndex)}
              className={`rounded-2xl px-3 py-2 text-left text-sm ${
                index === sceneIndex ? "bg-ink text-paper" : "bg-white"
              }`}
            >
              {item.sceneNumber}. {item.title}
            </button>
          ))}
        </aside>
        <div className="story-card overflow-hidden rounded-[28px]">
          <SceneArt
            palette={story.cover.palette}
            motif={story.cover.motif}
            location={scene.location}
            emotion={scene.emotion}
            className="aspect-[16/10]"
          />
          <div className="p-5">
            <input
              value={scene.title}
              onChange={(event) => {
                setSaved("Menyimpan...");
                const scenes = story.scenes.map((item, sceneIndex) =>
                  sceneIndex === index ? { ...item, title: event.target.value } : item,
                );
                persist({ ...story, scenes, outline: scenes.map((item) => item.title) });
              }}
              className="w-full font-display text-2xl outline-none"
            />
            <textarea
              value={scene.text}
              onChange={(event) => {
                setSaved("Menyimpan...");
                const scenes = story.scenes.map((item, sceneIndex) =>
                  sceneIndex === index ? { ...item, text: event.target.value } : item,
                );
                persist({ ...story, scenes });
              }}
              className="mt-3 min-h-40 w-full leading-8 outline-none"
            />
          </div>
        </div>
        <aside className="grid h-fit gap-3">
          <button
            type="button"
            className="rounded-2xl bg-white px-4 py-3 text-left text-sm font-bold"
            onClick={() => {
              const scenes = story.scenes.map((item, sceneIndex) =>
                sceneIndex === index
                  ? { ...item, text: `${item.text.split(". ").slice(0, 2).join(". ")}.` }
                  : item,
              );
              persist({ ...story, scenes });
            }}
          >
            Persingkat
          </button>
          <button
            type="button"
            className="rounded-2xl bg-white px-4 py-3 text-left text-sm font-bold"
            onClick={() => {
              const scenes = story.scenes.map((item, sceneIndex) =>
                sceneIndex === index
                  ? {
                      ...item,
                      text: `${item.text} ${story.characters[0]?.name ?? "Tokoh"} menarik napas, lalu tersenyum pada langkah berikutnya.`,
                    }
                  : item,
              );
              persist({ ...story, scenes });
            }}
          >
            Panjangkan
          </button>
          <button
            type="button"
            className="rounded-2xl bg-white px-4 py-3 text-left text-sm font-bold"
            onClick={() => {
              const scenes = [...story.scenes];
              if (index < scenes.length - 1) {
                const current = scenes[index];
                const next = scenes[index + 1];
                if (current && next) {
                  scenes[index] = next;
                  scenes[index + 1] = current;
                }
                persist({
                  ...story,
                  scenes: scenes.map((item, sceneIndex) => ({
                    ...item,
                    sceneNumber: sceneIndex + 1,
                  })),
                });
                setIndex(index + 1);
              }
            }}
          >
            Geser ke bawah
          </button>
          <p className="text-xs leading-6 text-muted">
            Lokasi: {scene.location}. Emosi: {scene.emotion}. Prompt ilustrasi tersimpan per halaman
            agar regenerate tidak menulis ulang seluruh buku.
          </p>
        </aside>
      </div>
    </AppShell>
  );
}
