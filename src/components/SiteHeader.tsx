"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { store, type AppUser } from "@/lib/store";

export function SiteHeader() {
  const [user, setUser] = useState<AppUser | null>(null);

  useEffect(() => {
    setUser(store.getUser());
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          <Link href="/explore" className="hover:text-brand">
            Jelajah
          </Link>
          <Link href="/pricing" className="hover:text-brand">
            Harga
          </Link>
          <Link href="/app/create" className="hover:text-brand">
            Buat cerita
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <Link
              href="/app"
              className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper"
            >
              Masuk aplikasi
            </Link>
          ) : (
            <>
              <Link href="/login" className="hidden rounded-full px-4 py-2 text-sm font-semibold sm:block">
                Masuk
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white"
              >
                Coba gratis
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
