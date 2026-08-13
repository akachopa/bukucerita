"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { SceneArt } from "@/components/SceneArt";
import { store } from "@/lib/store";
import type { UserCharacter } from "@/types/story";

export default function CharactersPage() {
  const [characters, setCharacters] = useState<UserCharacter[]>([]);

  useEffect(() => {
    const existing = store.getCharacters();
    if (existing.length) {
      setCharacters(existing);
      return;
    }
    const seed: UserCharacter = {
      id: "char-zidan",
      userId: "user-demo",
      name: "Zidan",
      age: 7,
      gender: "male",
      species: "human",
      role: "main",
      personality: ["penasaran", "pemberani", "lucu"],
      appearance: {
        hair: "rambut hitam pendek",
        skin: "sawo matang",
        eyes: "cokelat",
        shirt: "kaos kuning",
        pants: "celana pendek biru",
      },
      hobbies: ["layang-layang"],
      storyCount: 4,
      createdAt: new Date().toISOString(),
    };
    store.saveCharacter(seed);
    setCharacters([seed]);
  }, []);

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
