"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { store } from "@/lib/store";
import { uid } from "@/lib/utils";

export default function NewCharacterPage() {
  const router = useRouter();
  const [name, setName] = useState("Aisyah");
  const [age, setAge] = useState(6);
  const [shirt, setShirt] = useState("gaun ungu muda");
  const [trait, setTrait] = useState("lembut");

  return (
    <AppShell>
      <div className="mx-auto max-w-lg">
        <h1 className="font-display text-4xl">Karakter baru</h1>
        <form
          className="mt-6 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            store.saveCharacter({
              id: uid("char"),
              userId: store.getUser()?.id ?? "user-demo",
              name,
              age,
              gender: "unknown",
              species: "human",
              role: "main",
              personality: [trait, "penasaran"],
              appearance: {
                hair: "rambut hitam",
                skin: "sawo matang",
                eyes: "cokelat",
                shirt,
                pants: "celana nyaman",
              },
              hobbies: ["membaca"],
              storyCount: 0,
              createdAt: new Date().toISOString(),
            });
            router.push("/app/characters");
          }}
        >
          <input value={name} onChange={(event) => setName(event.target.value)} className="h-12 rounded-2xl border border-line bg-white px-4" />
          <input
            type="number"
            value={age}
            onChange={(event) => setAge(Number(event.target.value))}
            className="h-12 rounded-2xl border border-line bg-white px-4"
          />
          <input value={shirt} onChange={(event) => setShirt(event.target.value)} className="h-12 rounded-2xl border border-line bg-white px-4" />
          <input value={trait} onChange={(event) => setTrait(event.target.value)} className="h-12 rounded-2xl border border-line bg-white px-4" />
          <button type="submit" className="h-12 rounded-full bg-brand font-bold text-white">
            Simpan karakter
          </button>
        </form>
      </div>
    </AppShell>
  );
}
