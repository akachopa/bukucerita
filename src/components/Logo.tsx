import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-lg text-white shadow-md">
        📖
      </span>
      {compact ? null : (
        <span className="leading-tight">
          <span className="block font-display text-lg font-semibold tracking-tight">
            BukuCerita
          </span>
          <span className="block text-[11px] uppercase tracking-[0.16em] text-muted">
            Storybook AI
          </span>
        </span>
      )}
    </Link>
  );
}
