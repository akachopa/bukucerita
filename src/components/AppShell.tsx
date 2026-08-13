"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { store } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/app", label: "Beranda", icon: "🏠" },
  { href: "/explore", label: "Jelajah", icon: "🔎" },
  { href: "/app/create", label: "Buat", icon: "✨" },
  { href: "/app/library", label: "Rak", icon: "📚" },
  { href: "/app/profile", label: "Profil", icon: "👤" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [credits, setCredits] = useState(12);
  const [name, setName] = useState("Pembaca");

  useEffect(() => {
    setCredits(store.getCredits());
    setName(store.getUser()?.name ?? "Pembaca");
  }, [pathname]);

  return (
    <div className="min-h-screen bg-paper pb-24 md:pb-0">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-[#fffaf2] p-5 md:block">
        <Logo />
        <nav className="mt-8 grid gap-1.5">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-2xl px-3 py-2.5 text-sm font-semibold",
                pathname === item.href ? "bg-ink text-paper" : "hover:bg-white",
              )}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </Link>
          ))}
          <Link href="/app/characters" className="rounded-2xl px-3 py-2.5 text-sm font-semibold hover:bg-white">
            <span className="mr-2">🦊</span>Karakter
          </Link>
          <Link href="/admin" className="rounded-2xl px-3 py-2.5 text-sm font-semibold hover:bg-white">
            <span className="mr-2">🛠️</span>Admin
          </Link>
        </nav>
        <div className="absolute inset-x-5 bottom-5 rounded-3xl bg-white p-4 story-card">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Kredit AI</p>
          <p className="mt-1 font-display text-2xl">{credits}</p>
          <Link href="/pricing" className="mt-2 block text-sm font-semibold text-brand">
            Tambah kredit
          </Link>
        </div>
      </aside>
      <div className="md:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-paper/90 px-4 py-3 backdrop-blur md:px-8">
          <p className="font-display text-lg">Hai, {name}</p>
          <Link href="/app/create" className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white">
            Buat cerita
          </Link>
        </header>
        <div className="px-4 py-6 md:px-8">{children}</div>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-paper/95 px-1 py-2 backdrop-blur md:hidden">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "grid place-items-center gap-0.5 rounded-2xl py-1 text-[11px] font-bold",
              pathname === item.href ? "text-brand" : "text-muted",
            )}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
