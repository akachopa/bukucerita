import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const plans = [
  {
    name: "Gratis",
    price: "Rp0",
    items: ["Baca perpustakaan publik", "2 cerita AI / bulan", "Maksimal 6 halaman", "Ilustrasi standar"],
  },
  {
    name: "Creator",
    price: "Rp49.000",
    items: ["30 cerita / bulan", "15 halaman", "Narasi", "Ekspor PDF", "Seri cerita"],
    highlight: true,
  },
  {
    name: "Family",
    price: "Rp89.000",
    items: ["Beberapa profil anak", "Kuota lebih besar", "Karakter personal", "Cerita edukasi", "Narasi premium"],
  },
];

export default function PricingPage() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="font-display text-4xl">Paket yang bisa dikonfigurasi</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Monetisasi hadir setelah pengguna merasakan nilai. Harga contoh ini bisa diubah dari panel admin.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[32px] p-6 ${plan.highlight ? "bg-ink text-paper" : "story-card bg-white"}`}
            >
              <p className="text-sm font-bold uppercase tracking-[0.14em]">{plan.name}</p>
              <p className="mt-3 font-display text-4xl">{plan.price}</p>
              <p className="text-sm opacity-70">per bulan</p>
              <ul className="mt-6 grid gap-2 text-sm leading-6">
                {plan.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <Link
                href="/register"
                className={`mt-6 inline-block rounded-full px-5 py-2.5 text-sm font-bold ${
                  plan.highlight ? "bg-brand text-white" : "bg-ink text-paper"
                }`}
              >
                Mulai
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Pay-per-book contoh: Rp9.900 untuk buku premium 12 halaman. Paket sekolah custom.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
