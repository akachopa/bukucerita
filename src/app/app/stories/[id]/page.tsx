"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { BookReader } from "@/components/BookReader";
import { SceneArt } from "@/components/SceneArt";
import { useMyStory } from "@/lib/use-store";

export default function MyStoryPage() {
  const params = useParams<{ id: string }>();
  const story = useMyStory(params.id);
  const [read, setRead] = useState(false);

  if (!story) {
    return (
      <AppShell>
        <p>Cerita tidak ditemukan di perangkat ini.</p>
      </AppShell>
    );
  }

  if (read) return <BookReader story={story} />;

  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
        <div className="story-card overflow-hidden rounded-[32px]">
          <SceneArt palette={story.cover.palette} motif={story.cover.motif} className="aspect-[4/3]" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-muted">{story.visibility}</p>
          <h1 className="font-display text-4xl">{story.title}</h1>
          <p className="mt-3 leading-7 text-muted">{story.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setRead(true)}
              className="rounded-full bg-brand px-5 py-3 font-bold text-white"
            >
              Baca
            </button>
            <Link href={`/app/stories/${story.id}/edit`} className="rounded-full bg-white px-5 py-3 font-bold shadow">
              Edit
            </Link>
          </div>
          <ol className="mt-6 grid gap-2 text-sm">
            {story.outline.map((item, index) => (
              <li key={item} className="rounded-2xl bg-white px-3 py-2">
                {index + 1}. {item}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AppShell>
  );
}
