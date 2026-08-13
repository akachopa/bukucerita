"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { store } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("orangtua@bukucerita.test");
  const [name, setName] = useState("Robbi");

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-md px-4 py-16">
        <h1 className="font-display text-4xl">Masuk</h1>
        <p className="mt-2 text-sm text-muted">
          Demo autentikasi lokal. Tidak ada password yang dikirim ke server.
        </p>
        <form
          className="mt-8 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            store.setUser({
              id: "user-demo",
              name,
              email,
              role: email.includes("admin") ? "admin" : "user",
              childName: "Zidan",
              ageGroup: "6-8",
              interests: ["Adventure", "Animals"],
            });
            router.push("/app");
          }}
        >
          <label className="grid gap-1 text-sm font-bold">
            Nama
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="h-12 rounded-2xl border border-line bg-white px-4 font-normal"
            />
          </label>
          <label className="grid gap-1 text-sm font-bold">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-12 rounded-2xl border border-line bg-white px-4 font-normal"
            />
          </label>
          <button type="submit" className="h-12 rounded-full bg-brand font-bold text-white">
            Masuk ke aplikasi
          </button>
          <button
            type="button"
            className="h-12 rounded-full bg-white font-bold shadow"
            onClick={() => {
              store.setUser({
                id: "admin-demo",
                name: "Admin",
                email: "admin@bukucerita.test",
                role: "admin",
              });
              router.push("/admin");
            }}
          >
            Masuk sebagai admin
          </button>
        </form>
      </main>
    </div>
  );
}
