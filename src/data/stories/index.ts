import type { AgeGroup, Story } from "@/types/story";
import { adventureStories } from "./adventure";
import { bedtimeStories } from "./bedtime";
import { friendStories } from "./friends";
import { learningStories } from "./learning";
import { mysteryStories } from "./mystery";

export const SAMPLE_STORIES: Story[] = [
  ...adventureStories,
  ...bedtimeStories,
  ...learningStories,
  ...friendStories,
  ...mysteryStories,
];

export const CATEGORIES = [
  "Adventure",
  "Bedtime",
  "Islamic",
  "Animals",
  "Friendship",
  "Learning",
  "Fantasy",
  "Funny",
  "Family",
  "Science",
  "Mystery",
  "School",
] as const;

export function getStoryBySlug(slug: string) {
  return SAMPLE_STORIES.find((story) => story.slug === slug);
}

export function getStoryById(id: string) {
  return SAMPLE_STORIES.find((story) => story.id === id);
}

export function getFeaturedStories() {
  return SAMPLE_STORIES.filter((story) => story.featured);
}

export function getStoriesByCategory(category: string) {
  return SAMPLE_STORIES.filter((story) =>
    story.categories.some((item) => item.toLowerCase() === category.toLowerCase()),
  );
}

export function getStoriesByAge(ageGroup: AgeGroup) {
  return SAMPLE_STORIES.filter((story) => story.ageGroup === ageGroup);
}

export function searchStories(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return SAMPLE_STORIES;
  return SAMPLE_STORIES.filter((story) => {
    const hay = [
      story.title,
      story.description,
      story.theme,
      story.genre,
      story.author,
      ...story.categories,
      ...story.characters.map((character) => character.name),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
