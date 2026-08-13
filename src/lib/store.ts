import type { Story, UserCharacter, WizardInput } from "@/types/story";

const KEYS = {
  user: "bukucerita.user",
  stories: "bukucerita.stories",
  characters: "bukucerita.characters",
  progress: "bukucerita.progress",
  favorites: "bukucerita.favorites",
  credits: "bukucerita.credits",
  wizard: "bukucerita.wizard",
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

const memory = new Map<string, unknown>();

function read<T>(key: string, fallback: T): T {
  if (memory.has(key)) return memory.get(key) as T;
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const value = raw ? (JSON.parse(raw) as T) : fallback;
    memory.set(key, value);
    return value;
  } catch {
    memory.set(key, fallback);
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  memory.set(key, value);
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("bukucerita:change"));
}

function seedCharacters(): UserCharacter[] {
  return [
    {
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
      createdAt: "2026-03-01T00:00:00.000Z",
    },
  ];
}

export const store = {
  getUser(): AppUser | null {
    return read<AppUser | null>(KEYS.user, null);
  },
  setUser(user: AppUser | null) {
    if (!user) {
      memory.delete(KEYS.user);
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(KEYS.user);
        window.dispatchEvent(new Event("bukucerita:change"));
      }
      return;
    }
    write(KEYS.user, user);
  },
  getMyStories(): Story[] {
    return read<Story[]>(KEYS.stories, []);
  },
  saveStory(story: Story) {
    write(
      KEYS.stories,
      [story, ...store.getMyStories().filter((item) => item.id !== story.id)],
    );
  },
  deleteStory(id: string) {
    write(
      KEYS.stories,
      store.getMyStories().filter((item) => item.id !== id),
    );
  },
  getCharacters(): UserCharacter[] {
    const existing = read<UserCharacter[]>(KEYS.characters, []);
    if (existing.length) return existing;
    const seeded = seedCharacters();
    memory.set(KEYS.characters, seeded);
    if (typeof window !== "undefined" && !window.localStorage.getItem(KEYS.characters)) {
      window.localStorage.setItem(KEYS.characters, JSON.stringify(seeded));
    }
    return seeded;
  },
  saveCharacter(character: UserCharacter) {
    write(KEYS.characters, [
      character,
      ...store.getCharacters().filter((item) => item.id !== character.id),
    ]);
  },
  getProgress(storyId: string) {
    return read<ReadingProgress[]>(KEYS.progress, []).find(
      (item) => item.storyId === storyId,
    );
  },
  setProgress(storyId: string, sceneNumber: number) {
    write(KEYS.progress, [
      { storyId, sceneNumber, updatedAt: new Date().toISOString() },
      ...read<ReadingProgress[]>(KEYS.progress, []).filter(
        (item) => item.storyId !== storyId,
      ),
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
    return read<WizardInput | null>(KEYS.wizard, null);
  },
  saveWizard(input: WizardInput) {
    write(KEYS.wizard, input);
  },
};

export function subscribeStore(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onChange);
  window.addEventListener("bukucerita:change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("bukucerita:change", onChange);
  };
}
