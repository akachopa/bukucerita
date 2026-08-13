import Link from "next/link";
import { SAMPLE_STORIES } from "@/data/stories";

const menus = [
  "Pengguna",
  "Cerita",
  "Moderasi",
  "Kategori",
  "AI & prompt",
  "Paket",
  "Pembayaran",
  "Pengaturan",
];

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[#f4efe6] md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-r border-line bg-[#fffaf2] p-5">
        <p className="font-display text-xl">Admin BukuCerita</p>
        <nav className="mt-6 grid gap-2 text-sm font-semibold">
          {menus.map((item) => (
            <span key={item} className="rounded-xl px-3 py-2 hover:bg-white">
              {item}
            </span>
          ))}
          <Link href="/app" className="rounded-xl px-3 py-2 text-brand">
            Kembali ke aplikasi
          </Link>
        </nav>
      </aside>
      <main className="p-6">
        <h1 className="font-display text-3xl">Ringkasan</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            ["Pengguna", "1.284"],
            ["Cerita publik", String(SAMPLE_STORIES.length)],
            ["Generate hari ini", "46"],
            ["Biaya AI (contoh)", "Rp182.000"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-3xl bg-white p-4 story-card">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
              <p className="mt-2 font-display text-3xl">{value}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-10 font-display text-2xl">Antrian moderasi</h2>
        <div className="mt-4 overflow-hidden rounded-3xl bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f7f1e6] text-muted">
              <tr>
                <th className="px-4 py-3">Cerita</th>
                <th>Usia</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_STORIES.slice(0, 6).map((story) => (
                <tr key={story.id} className="border-t border-line">
                  <td className="px-4 py-3">{story.title}</td>
                  <td>{story.ageGroup}</td>
                  <td>Disetujui</td>
                  <td>
                    <Link href={`/story/${story.slug}`} className="font-bold text-brand">
                      Lihat
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
