import Link from "next/link";
import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-[#f3eadc]">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            Platform buku cerita bergambar untuk orang tua, anak, dan guru.
            Buat cerita personal, baca, dengarkan, lalu simpan di perpustakaan keluarga.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold">Jelajah</p>
          <div className="mt-3 grid gap-2 text-sm text-muted">
            <Link href="/explore">Perpustakaan</Link>
            <Link href="/pricing">Paket</Link>
            <Link href="/app/create">Buat cerita</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold">Untuk</p>
          <div className="mt-3 grid gap-2 text-sm text-muted">
            <span>Orang tua</span>
            <span>Guru</span>
            <span>Anak 3–12 tahun</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
