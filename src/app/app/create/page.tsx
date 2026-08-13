"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { LESSONS, SETTINGS, THEMES, generateStory, remixFromSample } from "@/lib/story-engine";
import { store } from "@/lib/store";
import type { AgeGroup, Language, StoryGoal, WizardInput } from "@/types/story";

const modes = [
  { id: "quick", title: "Cerita cepat", text: "Tema, karakter, umur. AI mengisi sisanya." },
  { id: "guided", title: "Terpandu", text: "Atur setting, tujuan, panjang, dan gaya." },
  { id: "surprise", title: "Kejutkan aku", text: "Semua dipilihkan." },
  { id: "idea", title: "Dari ide", text: "Tulis satu kalimat." },
  { id: "educational", title: "Cerita belajar", text: "Materi dan tujuan pembelajaran." },
  { id: "character-lesson", title: "Pelajaran karakter", text: "Jujur, berani, berbagi..." },
] as const;

function Wizard() {
  const router = useRouter();
  const params = useSearchParams();
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string[]>([]);
  const [input, setInput] = useState<WizardInput>({
    mode: (params.get("mode") as WizardInput["mode"]) || "quick",
    readerName: "Robbi",
    ageGroup: "6-8",
    characterName: "Zidan",
    characterLook: "kaos kuning",
    theme: "Adventure",
    goal: "entertainment",
    setting: "Desa",
    length: "short",
    language: "id",
    style: "Storybook",
    idea: "",
    lesson: "Keberanian",
    topic: "Perkalian ×2",
  });

  const maxStep = input.mode === "surprise" ? 2 : 5;

  const summary = useMemo(
    () =>
      `${input.characterName}, ${input.ageGroup}, ${input.theme}, ${input.setting}, ${input.length}`,
    [input],
  );

  async function generate() {
    setBusy(true);
    const stages = [
      "Menyusun karakter...",
      "Merencanakan petualangan...",
      "Menulis halaman...",
      "Menyiapkan ilustrasi...",
      "Merakit bukumu...",
    ];
    for (const stage of stages) {
      setProgress((current) => [...current, stage]);
      await new Promise((resolve) => setTimeout(resolve, 380));
    }
    const like = params.get("like");
    const story = like
      ? remixFromSample(like, input) ?? generateStory(input)
      : generateStory(input);
    store.saveStory(story);
    store.saveWizard(input);
    store.spendCredits(story.scenes.length > 8 ? 4 : 3);
    router.push(`/app/stories/${story.id}`);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
          Wizard {step}/{maxStep}
        </p>
        <h1 className="mt-2 font-display text-4xl">Buat cerita</h1>
        {busy ? (
          <div className="mt-8 story-card rounded-[32px] p-6">
            <h2 className="font-display text-2xl">Sedang membuat bukumu</h2>
            <ul className="mt-4 grid gap-2">
              {progress.map((item, index) => (
                <li key={item} className="text-sm">
                  {index === progress.length - 1 ? "●" : "✓"} {item}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            {step === 1 ? (
              <div className="mt-6 grid gap-3">
                {modes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setInput({ ...input, mode: mode.id })}
                    className={`rounded-3xl p-4 text-left ${
                      input.mode === mode.id ? "bg-ink text-paper" : "bg-white"
                    }`}
                  >
                    <p className="font-display text-xl">{mode.title}</p>
                    <p className="text-sm opacity-70">{mode.text}</p>
                  </button>
                ))}
              </div>
            ) : null}
            {step === 2 ? (
              <div className="mt-6 grid gap-4">
                <Field label="Nama pembaca">
                  <input
                    value={input.readerName}
                    onChange={(event) => setInput({ ...input, readerName: event.target.value })}
                    className="field"
                  />
                </Field>
                <Field label="Usia">
                  <select
                    value={input.ageGroup}
                    onChange={(event) =>
                      setInput({ ...input, ageGroup: event.target.value as AgeGroup })
                    }
                    className="field"
                  >
                    {["3-5", "6-8", "9-12"].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Nama karakter">
                  <input
                    value={input.characterName}
                    onChange={(event) => setInput({ ...input, characterName: event.target.value })}
                    className="field"
                  />
                </Field>
                <Field label="Tampilan">
                  <select
                    value={input.characterLook}
                    onChange={(event) => setInput({ ...input, characterLook: event.target.value })}
                    className="field"
                  >
                    <option value="kaos kuning">Kaos kuning</option>
                    <option value="gaun ungu">Gaun ungu</option>
                    <option value="koko krem">Koko krem</option>
                    <option value="jas hujan">Jas hujan</option>
                  </select>
                </Field>
              </div>
            ) : null}
            {step === 3 ? (
              <div className="mt-6 grid gap-3">
                {input.mode === "idea" ? (
                  <Field label="Satu kalimat ide">
                    <textarea
                      value={input.idea}
                      onChange={(event) => setInput({ ...input, idea: event.target.value })}
                      className="field min-h-28"
                      placeholder="Anak yang takut tidur sendiri."
                    />
                  </Field>
                ) : null}
                {input.mode === "educational" ? (
                  <Field label="Materi">
                    <input
                      value={input.topic}
                      onChange={(event) => setInput({ ...input, topic: event.target.value })}
                      className="field"
                    />
                  </Field>
                ) : null}
                {input.mode === "character-lesson" ? (
                  <div className="flex flex-wrap gap-2">
                    {LESSONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setInput({ ...input, lesson: item, goal: "moral" })}
                        className={`rounded-full px-4 py-2 font-bold ${
                          input.lesson === item ? "bg-brand text-white" : "bg-white"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {THEMES.map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setInput({ ...input, theme: theme.id })}
                        className={`rounded-3xl p-4 text-left ${
                          input.theme === theme.id ? "bg-ink text-paper" : "bg-white"
                        }`}
                      >
                        <p className="font-display text-xl">{theme.label}</p>
                        <p className="text-sm opacity-70">{theme.hint}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : null}
            {step === 4 ? (
              <div className="mt-6 grid gap-4">
                <Field label="Tujuan">
                  <select
                    value={input.goal}
                    onChange={(event) =>
                      setInput({ ...input, goal: event.target.value as StoryGoal })
                    }
                    className="field"
                  >
                    <option value="entertainment">Hiburan</option>
                    <option value="bedtime">Pengantar tidur</option>
                    <option value="learning">Belajar</option>
                    <option value="moral">Nilai karakter</option>
                    <option value="language">Belajar bahasa</option>
                  </select>
                </Field>
                <Field label="Latar">
                  <select
                    value={input.setting}
                    onChange={(event) => setInput({ ...input, setting: event.target.value })}
                    className="field"
                  >
                    {SETTINGS.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Panjang">
                  <select
                    value={input.length}
                    onChange={(event) =>
                      setInput({
                        ...input,
                        length: event.target.value as WizardInput["length"],
                      })
                    }
                    className="field"
                  >
                    <option value="mini">Mini 4–6 halaman</option>
                    <option value="short">Pendek 8 halaman</option>
                    <option value="standard">Standar 10 halaman</option>
                  </select>
                </Field>
                <Field label="Bahasa">
                  <select
                    value={input.language}
                    onChange={(event) =>
                      setInput({ ...input, language: event.target.value as Language })
                    }
                    className="field"
                  >
                    <option value="id">Bahasa Indonesia</option>
                    <option value="en">English</option>
                    <option value="bilingual">Bilingual</option>
                  </select>
                </Field>
              </div>
            ) : null}
            {step === 5 || (input.mode === "surprise" && step === 2) ? (
              <div className="mt-6 story-card rounded-[28px] p-5">
                <p className="text-sm text-muted">Ringkasan</p>
                <p className="mt-2 font-display text-2xl">{summary}</p>
                <p className="mt-2 text-sm leading-7">
                  Mode {input.mode}. Gaya {input.style}. Cerita akan ditulis per halaman, bisa diedit,
                  dan disimpan sebagai buku pribadi.
                </p>
              </div>
            ) : null}
            <div className="mt-8 flex gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="rounded-full bg-white px-5 py-3 font-bold"
                >
                  Kembali
                </button>
              ) : null}
              <button
                type="button"
                className="rounded-full bg-brand px-5 py-3 font-bold text-white"
                onClick={() => {
                  if (input.mode === "surprise" && step === 2) {
                    void generate();
                    return;
                  }
                  if (step < maxStep) {
                    setStep(step + 1);
                    return;
                  }
                  void generate();
                }}
              >
                {step === maxStep || (input.mode === "surprise" && step === 2)
                  ? "Generate ceritaku"
                  : "Lanjut"}
              </button>
            </div>
          </>
        )}
      </div>
      <style jsx>{`
        .field {
          width: 100%;
          height: 3rem;
          border-radius: 1rem;
          border: 1px solid var(--line);
          background: white;
          padding: 0 1rem;
        }
      `}</style>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1 text-sm font-bold">
      {label}
      <div className="font-normal">{children}</div>
    </label>
  );
}

export default function CreatePage() {
  return (
    <Suspense>
      <Wizard />
    </Suspense>
  );
}
