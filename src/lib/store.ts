import type { Story, UserCharacter, WizardInput } from "@/types/story";

const KEYS = {
  user: "bukucerita.user",
  stories: "bukucerita.stories",
  characters: "bukucerita.characters",
  progress: "bukucerita.progress",
  favorites: "bukucerita.favorites",
  credits: "bukucerita.credits",
};

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  childName?: string;
  ageGroup?: string;
  interests?: string[];
};

export type ReadingProgress = {
  storyId: string;
  sceneNumber: number;
  updatedAt: string;
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export const store = {
  getUser(): AppUser | null {
    return read<AppUser | null>(KEYS.user, null);
  },
  setUser(user: AppUser | null) {
    if (!user) window.localStorage.removeItem(KEYS.user);
    else write(KEYS.user, user);
  },
  getMyStories(): Story[] {
    return read<Story[]>(KEYS.stories, []);
  },
  saveStory(story: Story) {
    const stories = store.getMyStories().filter((item) => item.id !== story.id);
    write(KEYS.stories, [story, ...stories]);
  },
  deleteStory(id: string) {
    write(
      KEYS.stories,
      store.getMyStories().filter((item) => item.id !== id),
    );
  },
  getCharacters(): UserCharacter[] {
    return read<UserCharacter[]>(KEYS.characters, []);
  },
  saveCharacter(character: UserCharacter) {
    const characters = store
      .getCharacters()
      .filter((item) => item.id !== character.id);
    write(KEYS.characters, [character, ...characters]);
  },
  getProgress(storyId: string) {
    return read<ReadingProgress[]>(KEYS.progress, []).find(
      (item) => item.storyId === storyId,
    );
  },
  setProgress(storyId: string, sceneNumber: number) {
    const items = read<ReadingProgress[]>(KEYS.progress, []).filter(
      (item) => item.storyId !== storyId,
    );
    write(KEYS.progress, [
      { storyId, sceneNumber, updatedAt: new Date().toISOString() },
      ...items,
    ]);
  },
  getFavorites(): string[] {
    return read<string[]>(KEYS.favorites, []);
  },
  toggleFavorite(storyId: string) {
    const current = store.getFavorites();
    const next = current.includes(storyId)
      ? current.filter((id) => id !== storyId)
      : [storyId, ...current];
    write(KEYS.favorites, next);
    return next;
  },
  getCredits() {
    return read<number>(KEYS.credits, 12);
  },
  spendCredits(amount: number) {
    const next = Math.max(0, store.getCredits() - amount);
    write(KEYS.credits, next);
    return next;
  },
  lastWizard(): WizardInput | null {
    return read<WizardInput | null>("bukucerita.wizard", null);
  },
  saveWizard(input: WizardInput) {
    write("bukucerita.wizard", input);
  },
};
