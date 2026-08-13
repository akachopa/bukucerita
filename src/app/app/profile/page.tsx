"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { store, type AppUser } from "@/lib/store";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<AppUser | null>(null);
  const [credits, setCredits] = useState(12);

  useEffect(() => {
    setUser(store.getUser());
    setCredits(store.getCredits());
  }, []);

  return (
    <AppShell>
      <h1 className="font-display text-4xl">Profil</h1>
      <div className="mt-6 grid gap-4 md:max-w-lg">
        <div className="story-card rounded-[28px] p-5">
          <p className="text-sm text-muted">Nama</p>
          <p className="font-display text-2xl">{user?.name ?? "Tamu"}</p>
          <p className="mt-2 text-sm">{user?.email ?? "Belum masuk"}</p>
          <p className="mt-4 text-sm">Kredit tersisa: {credits}</p>
        </div>
        <button
          type="button"
          className="rounded-full bg-white px-5 py-3 font-bold"
          onClick={() => {
            store.setUser(null);
            router.push("/");
          }}
        >
          Keluar
        </button>
      </div>
    </AppShell>
  );
}
