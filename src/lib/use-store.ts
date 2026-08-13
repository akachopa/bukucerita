"use client";

import { useSyncExternalStore } from "react";
import { store, subscribeStore, type AppUser } from "@/lib/store";
import type { Story, UserCharacter } from "@/types/story";

export function useUser() {
  return useSyncExternalStore(subscribeStore, () => store.getUser(), () => null as AppUser | null);
}

export function useMyStories() {
  return useSyncExternalStore(subscribeStore, () => store.getMyStories(), () => [] as Story[]);
}

export function useCredits() {
  return useSyncExternalStore(subscribeStore, () => store.getCredits(), () => 12);
}

export function useFavorites() {
  return useSyncExternalStore(subscribeStore, () => store.getFavorites(), () => [] as string[]);
}

export function useCharacters() {
  return useSyncExternalStore(
    subscribeStore,
    () => store.getCharacters(),
    () => [] as UserCharacter[],
  );
}

export function useMyStory(id: string) {
  return useSyncExternalStore(
    subscribeStore,
    () => store.getMyStories().find((item) => item.id === id) ?? null,
    () => null as Story | null,
  );
}

export function useReadingPage(storyId: string) {
  return useSyncExternalStore(
    subscribeStore,
    () => store.getProgress(storyId)?.sceneNumber ?? 0,
    () => 0,
  );
}
