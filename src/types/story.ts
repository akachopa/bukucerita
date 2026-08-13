export type AgeGroup = "3-5" | "6-8" | "9-12" | "13-17" | "adult";
export type Language = "id" | "en" | "bilingual";
export type Visibility = "private" | "unlisted" | "public";
export type StoryGoal =
  | "entertainment"
  | "bedtime"
  | "learning"
  | "moral"
  | "language"
  | "custom";

export type CharacterBible = {
  id: string;
  name: string;
  age: number;
  gender: string;
  species: string;
  role: "main" | "supporting";
  personality: string[];
  appearance: {
    hair: string;
    skin: string;
    eyes: string;
    shirt: string;
    pants: string;
    extra?: string;
  };
  hobbies: string[];
  strengths?: string[];
  weaknesses?: string[];
};

export type Scene = {
  sceneNumber: number;
  title: string;
  text: string;
  textEn?: string;
  visualDescription: string;
  characters: string[];
  location: string;
  emotion: string;
  illustrationPrompt: string;
};

export type Story = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  author: string;
  language: Language;
  ageGroup: AgeGroup;
  genre: string;
  theme: string;
  tone: string;
  goal: StoryGoal;
  categories: string[];
  description: string;
  lesson?: string;
  readTime: string;
  visibility: Visibility;
  featured?: boolean;
  createdAt: string;
  cover: {
    palette: Palette;
    motif: Motif;
  };
  characters: CharacterBible[];
  outline: string[];
  scenes: Scene[];
  moralPage?: {
    title: string;
    text: string;
    textEn?: string;
  };
};

export type Palette =
  | "sunset"
  | "ocean"
  | "forest"
  | "night"
  | "candy"
  | "sand"
  | "berry"
  | "mint"
  | "honey"
  | "ink"
  | "peach"
  | "lilac"
  | "coral"
  | "sky"
  | "amber"
  | "meadow";

export type Motif =
  | "kite"
  | "star"
  | "candy"
  | "cat"
  | "tree"
  | "garden"
  | "moon"
  | "school"
  | "boat"
  | "rain"
  | "bread"
  | "bike"
  | "prayer"
  | "planet"
  | "vase"
  | "bag"
  | "cake"
  | "mountain";

export type ReaderProfile = {
  id: string;
  name: string;
  ageGroup: AgeGroup;
  interests: string[];
};

export type UserCharacter = CharacterBible & {
  userId: string;
  storyCount: number;
  createdAt: string;
};

export type WizardInput = {
  mode:
    | "quick"
    | "guided"
    | "surprise"
    | "idea"
    | "educational"
    | "character-lesson";
  readerName: string;
  ageGroup: AgeGroup;
  characterName: string;
  characterLook: string;
  theme: string;
  goal: StoryGoal;
  setting: string;
  length: "mini" | "short" | "standard";
  language: Language;
  style: string;
  idea?: string;
  lesson?: string;
  topic?: string;
};
