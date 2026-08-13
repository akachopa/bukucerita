import { notFound } from "next/navigation";
import { BookReader } from "@/components/BookReader";
import { SAMPLE_STORIES, getStoryBySlug } from "@/data/stories";

export function generateStaticParams() {
  return SAMPLE_STORIES.map((story) => ({ slug: story.slug }));
}

export default async function ReadPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();
  return <BookReader story={story} />;
}
