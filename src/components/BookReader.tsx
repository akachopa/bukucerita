"use client";

import { useEffect, useState } from "react";
import { SceneArt } from "@/components/SceneArt";
import { store } from "@/lib/store";
import { useReadingPage } from "@/lib/use-store";
import { cn } from "@/lib/utils";
import type { Story } from "@/types/story";

export function BookReader({ story }: { story: Story }) {
  const savedPage = useReadingPage(story.id);
  const [override, setOverride] = useState<number | null>(null);
  const page = override ?? savedPage;
  const [bilingual, setBilingual] = useState(story.language === "bilingual");
  const [bedtime, setBedtime] = useState(false);
  const total = story.scenes.length + (story.moralPage ? 2 : 1);

  const setPage = (next: number | ((value: number) => number)) => {
    const value = typeof next === "function" ? next(page) : next;
    setOverride(value);
    store.setProgress(story.id, value);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        const value = Math.min(total - 1, page + 1);
        setOverride(value);
        store.setProgress(story.id, value);
      }
      if (event.key === "ArrowLeft") {
        const value = Math.max(0, page - 1);
        setOverride(value);
        store.setProgress(story.id, value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, total, story.id]);

  const go = (next: number) => setPage(Math.min(total - 1, Math.max(0, next)));

  return (
    <div
      className={cn(
        "mx-auto flex min-h-[100dvh] max-w-3xl flex-col",
        bedtime ? "bg-[#120f1c] text-[#f8f1dd]" : "bg-paper",
      )}
    >
      <div className="flex items-center justify-between px-4 py-3 text-sm">
        <a href={`/story/${story.slug}`} className="font-semibold opacity-80">
          ← Keluar
        </a>
        <div className="flex gap-2">
          {story.language === "bilingual" ? (
            <button
              type="button"
              onClick={() => setBilingual((value) => !value)}
              className="rounded-full border border-line px-3 py-1 text-xs font-bold"
            >
              {bilingual ? "ID + EN" : "ID"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setBedtime((value) => !value)}
            className="rounded-full border border-line px-3 py-1 text-xs font-bold"
          >
            {bedtime ? "Mode biasa" : "Mode tidur"}
          </button>
        </div>
      </div>

      <div
        className="flex flex-1 touch-pan-y px-3 pb-6"
        onTouchStart={(event) => {
          const x = event.changedTouches[0]?.clientX ?? 0;
          const handler = (end: TouchEvent) => {
            const dx = (end.changedTouches[0]?.clientX ?? 0) - x;
            if (dx < -40) go(page + 1);
            if (dx > 40) go(page - 1);
            window.removeEventListener("touchend", handler);
          };
          window.addEventListener("touchend", handler);
        }}
      >
        <article className="page-turn story-card flex w-full flex-col overflow-hidden rounded-[32px]">
          {page === 0 ? (
            <>
              <SceneArt
                palette={story.cover.palette}
                motif={story.cover.motif}
                className="aspect-[4/3] sm:aspect-[16/10]"
              />
              <div className="space-y-3 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">
                  {story.categories.join(" · ")}
                </p>
                <h1 className="font-display text-4xl leading-tight">{story.title}</h1>
                {story.subtitle ? <p className="text-lg text-muted">{story.subtitle}</p> : null}
                <p className="leading-7">{story.description}</p>
                <p className="text-sm text-muted">
                  {story.author} · {story.ageGroup} tahun · {story.readTime}
                </p>
              </div>
            </>
          ) : page <= story.scenes.length ? (
            <>
              <SceneArt
                palette={story.cover.palette}
                motif={story.cover.motif}
                location={story.scenes[page - 1].location}
                emotion={story.scenes[page - 1].emotion}
                title={story.scenes[page - 1].title}
                className="aspect-[4/3] sm:aspect-[16/10]"
              />
              <div className={cn("space-y-4 p-6", bedtime && "text-lg leading-8")}>
                <h2 className="font-display text-2xl">{story.scenes[page - 1].title}</h2>
                <p className="text-lg leading-8">{story.scenes[page - 1].text}</p>
                {bilingual && story.scenes[page - 1].textEn ? (
                  <p className="border-t border-line pt-4 text-base leading-7 text-muted">
                    {story.scenes[page - 1].textEn}
                  </p>
                ) : null}
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col justify-center space-y-4 p-8 text-center">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Halaman pelajaran</p>
              <h2 className="font-display text-3xl">{story.moralPage?.title}</h2>
              <p className="text-lg leading-8">{story.moralPage?.text}</p>
              {bilingual && story.moralPage?.textEn ? (
                <p className="text-base leading-7 text-muted">{story.moralPage.textEn}</p>
              ) : null}
            </div>
          )}
        </article>
      </div>

      <div className="flex items-center justify-between px-4 pb-6">
        <button
          type="button"
          onClick={() => go(page - 1)}
          disabled={page === 0}
          className="rounded-full bg-white px-4 py-2 text-sm font-bold shadow disabled:opacity-30"
        >
          ◀ Sebelumnya
        </button>
        <p className="text-sm font-semibold text-muted">
          {page + 1} / {total}
        </p>
        <button
          type="button"
          onClick={() => go(page + 1)}
          disabled={page === total - 1}
          className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper disabled:opacity-30"
        >
          Lanjut ▶
        </button>
      </div>
    </div>
  );
}
