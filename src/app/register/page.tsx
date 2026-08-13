"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { store } from "@/lib/store";

const roles = ["Orang tua", "Guru", "Siswa", "Kreator", "Hanya melihat-lihat"];
const ages = ["3-5", "6-8", "9-12", "13-17"];
const interests = ["Adventure", "Animals", "Islamic", "Science", "Fantasy", "Family", "Funny"];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [age, setAge] = useState("6-8");
  const [picked, setPicked] = useState<string[]>(["Adventure"]);

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Onboarding {step}/4</p>
        <h1 className="mt-2 font-display text-4xl">
          {step === 1 && "Siapa kamu?"}
          {step === 2 && "Usia pembaca"}
          {step === 3 && "Minat cerita"}
          {step === 4 && "Siap mulai"}
        </h1>
        {step === 1 ? (
          <div className="mt-6 grid gap-3">
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Namamu"
              className="h-12 rounded-2xl border border-line bg-white px-4"
            />
            <div className="grid gap-2">
              {roles.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`rounded-2xl px-4 py-3 text-left font-semibold ${
                    role === item ? "bg-ink text-paper" : "bg-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        {step === 2 ? (
          <div className="mt-6 grid grid-cols-2 gap-3">
            {ages.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setAge(item)}
                className={`rounded-3xl px-4 py-6 font-display text-2xl ${
                  age === item ? "bg-ink text-paper" : "bg-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        ) : null}
        {step === 3 ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {interests.map((item) => {
              const active = picked.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setPicked((current) =>
                      active ? current.filter((value) => value !== item) : [...current, item],
                    )
                  }
                  className={`rounded-full px-4 py-2 font-bold ${active ? "bg-brand text-white" : "bg-white"}`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        ) : null}
        {step === 4 ? (
          <div className="mt-6 story-card rounded-[28px] p-5">
            <p className="leading-7">
              Halo {name || "teman"}. Kamu masuk sebagai {role}, pembaca usia {age}, minat{" "}
              {picked.join(", ")}.
            </p>
          </div>
        ) : null}
        <div className="mt-8 flex gap-3">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="rounded-full bg-white px-5 py-3 font-bold">
              Kembali
            </button>
          ) : null}
          <button
            type="button"
            className="rounded-full bg-brand px-5 py-3 font-bold text-white"
            onClick={() => {
              if (step < 4) {
                setStep(step + 1);
                return;
              }
              store.setUser({
                id: "user-demo",
                name: name || "Robbi",
                email: "baru@bukucerita.test",
                role: "user",
                childName: name || "Zidan",
                ageGroup: age,
                interests: picked,
              });
              router.push("/app/create");
            }}
          >
            {step === 4 ? "Buat cerita pertama" : "Lanjut"}
          </button>
        </div>
      </main>
    </div>
  );
}
