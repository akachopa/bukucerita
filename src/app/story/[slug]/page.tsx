import Link from "next/link";
import { notFound } from "next/navigation";
import { SceneArt } from "@/components/SceneArt";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StoryCard } from "@/components/StoryCard";
import { SAMPLE_STORIES, getStoryBySlug } from "@/data/stories";

export function generateStaticParams() {
  return SAMPLE_STORIES.map((story) => ({ slug: story.slug }));
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();
  const related = SAMPLE_STORIES.filter(
    (item) => item.id !== story.id && item.categories.some((cat) => story.categories.includes(cat)),
  ).slice(0, 3);

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="story-card overflow-hidden rounded-[32px]">
          <SceneArt
            palette={story.cover.palette}
            motif={story.cover.motif}
            className="aspect-[4/3]"
          />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            {story.categories.join(" · ")} · {story.ageGroup} tahun
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight">{story.title}</h1>
          {story.subtitle ? <p className="mt-2 text-lg text-muted">{story.subtitle}</p> : null}
          <p className="mt-4 leading-8 text-muted">{story.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white p-3">
              <dt className="text-muted">Penulis</dt>
              <dd className="font-bold">{story.author}</dd>
            </div>
            <div className="rounded-2xl bg-white p-3">
              <dt className="text-muted">Durasi</dt>
              <dd className="font-bold">{story.readTime}</dd>
            </div>
            <div className="rounded-2xl bg-white p-3">
              <dt className="text-muted">Halaman</dt>
              <dd className="font-bold">{story.scenes.length + 1}</dd>
            </div>
            <div className="rounded-2xl bg-white p-3">
              <dt className="text-muted">Bahasa</dt>
              <dd className="font-bold">
                {story.language === "bilingual" ? "Indonesia + English" : "Bahasa Indonesia"}
              </dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/story/${story.slug}/read`}
              className="rounded-full bg-brand px-6 py-3 font-bold text-white"
            >
              Baca sekarang
            </Link>
            <Link
              href={`/app/create?like=${story.slug}`}
              className="rounded-full bg-white px-6 py-3 font-bold shadow"
            >
              Buat yang serupa
            </Link>
          </div>
          {story.lesson ? (
            <p className="mt-6 rounded-3xl bg-[#fff7e8] p-4 text-sm leading-7">
              <strong>Pesan cerita: </strong>
              {story.lesson}
            </p>
          ) : null}
        </div>
      </main>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-display text-2xl">Tokoh</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {story.characters.map((character) => (
            <div key={character.id} className="story-card rounded-3xl p-4">
              <p className="font-display text-xl">{character.name}</p>
              <p className="text-sm text-muted">
                {character.age} tahun · {character.species} · {character.role}
              </p>
              <p className="mt-2 text-sm leading-6">
                {character.appearance.shirt}, {character.appearance.hair}. Sifat:{" "}
                {character.personality.join(", ")}.
              </p>
            </div>
          ))}
        </div>
        <h2 className="mt-10 font-display text-2xl">Kerangka cerita</h2>
        <ol className="mt-3 grid gap-2">
          {story.outline.map((item, index) => (
            <li key={item} className="rounded-2xl bg-white px-4 py-3 text-sm">
              {index + 1}. {item}
            </li>
          ))}
        </ol>
        {related.length ? (
          <>
            <h2 className="mt-10 font-display text-2xl">Cerita serupa</h2>
            <div className="mt-4 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <StoryCard key={item.id} story={item} />
              ))}
            </div>
          </>
        ) : null}
      </section>
      <SiteFooter />
    </div>
  );
}
