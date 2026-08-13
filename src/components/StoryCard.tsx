import Link from "next/link";
import { SceneArt } from "@/components/SceneArt";
import type { Story } from "@/types/story";

export function StoryCard({
  story,
  href,
}: {
  story: Story;
  href?: string;
}) {
  const to = href ?? `/story/${story.slug}`;
  return (
    <Link
      href={to}
      className="story-card group block overflow-hidden rounded-[28px] transition duration-300 hover:-translate-y-1"
    >
      <SceneArt
        palette={story.cover.palette}
        motif={story.cover.motif}
        title={story.categories[0]}
        className="aspect-[4/3]"
      />
      <div className="space-y-2 p-4">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted">
          <span>{story.ageGroup} th</span>
          <span>•</span>
          <span>{story.readTime}</span>
          {story.language === "bilingual" ? (
            <>
              <span>•</span>
              <span>Bilingual</span>
            </>
          ) : null}
        </div>
        <h3 className="font-display text-xl leading-tight group-hover:text-brand">
          {story.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-6 text-muted">{story.description}</p>
      </div>
    </Link>
  );
}
