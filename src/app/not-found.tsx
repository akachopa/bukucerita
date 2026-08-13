import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-muted">404</p>
        <h1 className="mt-2 font-display text-4xl">Halaman ini belum tertulis.</h1>
        <Link href="/" className="mt-6 inline-block rounded-full bg-brand px-5 py-3 font-bold text-white">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
