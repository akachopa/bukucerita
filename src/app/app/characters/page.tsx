"use client";

import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { SceneArt } from "@/components/SceneArt";
import { useCharacters } from "@/lib/use-store";

export default function CharactersPage() {
  const characters = useCharacters();

  return (
    <AppShell>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl">Karakterku</h1>
        <Link href="/app/characters/new" className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white">
          Karakter baru
        </Link>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {characters.map((character) => (
          <div key={character.id} className="story-card overflow-hidden rounded-[28px]">
            <SceneArt palette="sunset" motif="kite" className="aspect-[4/3]" />
            <div className="p-4">
              <h2 className="font-display text-2xl">{character.name}</h2>
              <p className="text-sm text-muted">
                {character.age} tahun · {character.personality.join(", ")}
              </p>
              <p className="mt-2 text-sm">{character.storyCount} cerita</p>
              <Link
                href={`/app/create?character=${character.name}`}
                className="mt-3 inline-block text-sm font-bold text-brand"
              >
                Buat cerita dengan {character.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
