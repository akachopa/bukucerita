import { SAMPLE_STORIES } from "@/data/stories";
import { readingMinutes, slugify, uid } from "@/lib/utils";
import type {
  AgeGroup,
  Motif,
  Palette,
  Scene,
  Story,
  WizardInput,
} from "@/types/story";

const PALETTES: Palette[] = [
  "sunset",
  "ocean",
  "forest",
  "lilac",
  "honey",
  "mint",
  "peach",
  "sky",
  "amber",
  "meadow",
];

const MOTIFS: Motif[] = [
  "kite",
  "star",
  "cat",
  "tree",
  "moon",
  "boat",
  "garden",
  "planet",
  "cake",
  "bag",
];

const LOOKS: Record<
  string,
  { hair: string; skin: string; eyes: string; shirt: string; pants: string }
> = {
  "kaos kuning": {
    hair: "rambut hitam pendek",
    skin: "sawo matang",
    eyes: "cokelat",
    shirt: "kaos kuning",
    pants: "celana pendek biru",
  },
  "gaun ungu": {
    hair: "rambut ikal cokelat",
    skin: "kuning langsat",
    eyes: "hazel",
    shirt: "gaun ungu muda",
    pants: "kaos kaki bergaris",
  },
  "koko krem": {
    hair: "rambut hitam pendek",
    skin: "sawo matang",
    eyes: "cokelat",
    shirt: "koko krem",
    pants: "celana cokelat muda",
  },
  "jas hujan": {
    hair: "rambut hitam sebahu",
    skin: "sawo matang",
    eyes: "cokelat",
    shirt: "jas hujan kuning",
    pants: "sepatu boot merah",
  },
};

function lookFrom(label: string) {
  return LOOKS[label] ?? LOOKS["kaos kuning"];
}

function sceneCount(length: WizardInput["length"], ageGroup: AgeGroup) {
  if (ageGroup === "3-5") return length === "mini" ? 4 : 6;
  if (length === "mini") return 6;
  if (length === "long" as WizardInput["length"]) return 12;
  if (length === "standard") return 10;
  return 8;
}

function simple(ageGroup: AgeGroup, short: string, longer: string) {
  return ageGroup === "3-5" ? short : longer;
}

type PlotFn = (input: WizardInput, pages: number) => {
  title: string;
  description: string;
  lesson: string;
  outline: string[];
  scenes: Omit<Scene, "illustrationPrompt">[];
  moral: string;
  genre: string;
  theme: string;
  tone: string;
};

const plots: Record<string, PlotFn> = {
  adventure: (input, pages) => {
    const n = input.characterName;
    const place = input.setting || "desa";
    const scenes = [
      {
        title: "Siap Berangkat",
        text: simple(
          input.ageGroup,
          `${n} memakai sepatu. Hari ini ada petualangan di ${place}.`,
          `${n} mengikat sepatu di teras. Di ${place}, angin sudah menunggu. “Aku siap,” katanya, meski perutnya masih sedikit berdebar.`,
        ),
        location: input.setting || "village",
        emotion: "excited",
      },
      {
        title: "Jalan yang Belum Dikenal",
        text: simple(
          input.ageGroup,
          `${n} berjalan. Ada jalan baru. Ada suara daun.`,
          `Jalan di ${place} membelok ke tempat yang belum biasa. ${n} menandai pohon pertama dengan pita imajiner. “Kalau aku tersesat, aku punya cerita untuk pulang.”`,
        ),
        location: input.setting || "forest",
        emotion: "curious",
      },
      {
        title: "Halangan Kecil",
        text: simple(
          input.ageGroup,
          `Ada dahan di jalan. ${n} tidak bisa lewat. ${n} duduk dulu.`,
          `Sebuah dahan besar menutup jalan. ${n} mendorong, lalu berhenti. Bahunya capek. “Aku gagal,” pikirnya. Lalu ia melihat batu yang bisa jadi pijakan.`,
        ),
        location: input.setting || "forest",
        emotion: "worried",
      },
      {
        title: "Coba Lagi",
        text: simple(
          input.ageGroup,
          `${n} coba lagi. Pelan-pelan. Dahan bergeser.`,
          `${n} tidak mendorong lebih keras. Ia mendorong lebih pintar: menahan dahan dengan kaki, menggeser pelan, memberi ruang. Dahan menurut. Jalan terbuka seperti senyum.`,
        ),
        location: input.setting || "forest",
        emotion: "brave",
      },
      {
        title: "Temuan",
        text: simple(
          input.ageGroup,
          `${n} menemukan tempat indah. Cahayanya hangat.`,
          `Di balik dahan ada lapangan kecil yang disimpan angin. ${n} tertawa karena tidak menyangka. Petualangan ternyata bukan tentang jauh, tapi tentang tidak menyerah di belokan.`,
        ),
        location: input.setting || "garden",
        emotion: "happy",
      },
      {
        title: "Pulang dengan Cerita",
        text: simple(
          input.ageGroup,
          `${n} pulang. Ia punya cerita. Ia tidak menyerah.`,
          `${n} pulang sebelum gelap, membawa debu di lutut dan cerita di mulut. Di rumah, ia bilang, “Aku hampir berhenti. Lalu aku coba cara lain.” Itu kalimat yang lebih besar dari lapangan kecil itu.`,
        ),
        location: "home",
        emotion: "proud",
      },
    ];
    return finish(
      `${n} dan Petualangan di ${capitalize(place)}`,
      `${n} menemukan jalan tertutup di ${place}, hampir menyerah, lalu mencoba cara baru.`,
      "Gagal sekali bukan selesai. Cara baru adalah keberanian.",
      scenes,
      pages,
      n,
      "adventure",
      "perseverance",
      "hangat-ceria",
    );
  },
  bedtime: (input, pages) => {
    const n = input.characterName;
    const scenes = [
      {
        title: "Lampu Padam",
        text: simple(
          input.ageGroup,
          `${n} sudah di kasur. Lampu padam. Kamar lembut.`,
          `${n} masuk ke selimut. Lampu padam. Kamar menjadi kotak hangat. Di luar, malam merapikan suaranya.`,
        ),
        location: "bedroom",
        emotion: "sleepy",
      },
      {
        title: "Ada yang Menguap",
        text: simple(
          input.ageGroup,
          `${n} melihat bintang. Bintang itu menguap.`,
          `${n} melihat ke jendela. Sebuah bintang kecil menguap, seolah lelah bersinar seharian. “Kamu juga mengantuk?” bisik ${n}.`,
        ),
        location: "bedroom",
        emotion: "curious",
      },
      {
        title: "Mencari Bantal",
        text: simple(
          input.ageGroup,
          `Mereka mencari awan empuk. Ketemu.`,
          `Mereka mencari awan yang paling empuk. Yang pertama terlalu tipis. Yang kedua terlalu ramai. Yang ketiga pas, seperti pelukan.`,
        ),
        location: "night-sky",
        emotion: "kind",
      },
      {
        title: "Selamat Malam",
        text: simple(
          input.ageGroup,
          `${n} bilang selamat malam. Bintang berkedip.`,
          `${n} melambai. “Selamat malam.” Bintang berkedip pelan, seperti mengangguk. Malam tidak perlu banyak kata.`,
        ),
        location: "bedroom",
        emotion: "peaceful",
      },
      {
        title: "Mata Terpejam",
        text: simple(
          input.ageGroup,
          `${n} tidur. Langit juga tidur.`,
          `${n} memeluk bantal. Napasnya menjadi pelan. Di langit, bintang kecil itu juga berhenti berkedip terlalu rajin. Semua beristirahat.`,
        ),
        location: "bedroom",
        emotion: "sleepy",
      },
    ];
    return finish(
      `${n} dan Bintang yang Mengantuk`,
      `${n} menemani bintang kecil mencari tempat tidur di awan.`,
      "Tidur lebih tenang jika kita mengucapkan selamat malam.",
      scenes,
      pages,
      n,
      "bedtime",
      "bedtime",
      "lembut-hangat",
    );
  },
  friendship: (input, pages) => {
    const n = input.characterName;
    const scenes = [
      {
        title: "Orang Baru",
        text: simple(
          input.ageGroup,
          `${n} melihat anak baru. Anak itu diam.`,
          `${n} melihat anak baru di tepi lapangan. Tasnya masih kaku. Senyumnya belum keluar. ${n} ingat perasaan itu.`,
        ),
        location: input.setting || "school",
        emotion: "shy",
      },
      {
        title: "Satu Langkah",
        text: simple(
          input.ageGroup,
          `${n} mendekat. “Mau main?”`,
          `${n} berjalan mendekat, bukan dengan pidato. Hanya dengan satu pertanyaan. “Mau main?” Pertanyaan kecil itu punya pintu.`,
        ),
        location: input.setting || "school",
        emotion: "kind",
      },
      {
        title: "Main Bersama",
        text: simple(
          input.ageGroup,
          `Mereka main. Tertawa. Jatuh. Bangun.`,
          `Mereka bermain tidak sempurna. Ada yang jatuh. Ada yang salah giliran. Tapi tawa membuat aturan menjadi lunak.`,
        ),
        location: input.setting || "school",
        emotion: "happy",
      },
      {
        title: "Berbagi",
        text: simple(
          input.ageGroup,
          `${n} berbagi bekal. Teman berbagi krayon.`,
          `${n} membuka bekal. Teman baru membuka krayon. Mereka menukar yang kecil. Pertukaran kecil sering lebih awet daripada janji besar.`,
        ),
        location: input.setting || "school",
        emotion: "loved",
      },
      {
        title: "Besok Lagi",
        text: simple(
          input.ageGroup,
          `Mereka janji main lagi. Hati ${n} ringan.`,
          `Sebelum pulang mereka tidak bilang “kita sahabat.” Mereka hanya bilang “besok lagi.” ${n} pulang dengan tas yang terasa lebih ringan.`,
        ),
        location: "home",
        emotion: "peaceful",
      },
    ];
    return finish(
      `${n} dan Teman Baru`,
      `${n} mendekati anak baru dengan satu pertanyaan kecil, lalu mereka bermain dan berbagi.`,
      "Teman baru sering dimulai dari satu langkah, bukan pidato.",
      scenes,
      pages,
      n,
      "friendship",
      "friendship",
      "lembut-ceria",
    );
  },
  islamic: (input, pages) => {
    const n = input.characterName;
    const scenes = [
      {
        title: "Biji Kecil",
        text: simple(
          input.ageGroup,
          `${n} mendapat biji. “Ini pekerjaan,” kata Ayah.`,
          `Ayah memberi ${n} sebuah biji. Keras dan biasa. “Ini bukan mainan. Ini pekerjaan yang pelan.” ${n} mengangguk, meski hatinya ingin pohon instan.`,
        ),
        location: "home",
        emotion: "curious",
      },
      {
        title: "Menanam",
        text: simple(
          input.ageGroup,
          `${n} menanam. ${n} menyiram pelan.`,
          `${n} menanam di sudut halaman. Airnya pelan, seperti memberi minum adik. Tanah menutup biji. Pekerjaan yang tidak kelihatan dimulai.`,
        ),
        location: "garden",
        emotion: "focused",
      },
      {
        title: "Belum Tumbuh",
        text: simple(
          input.ageGroup,
          `Besok pagi belum ada pohon. ${n} kecewa.`,
          `Besok pagi tanah masih tanah. ${n} kecewa. Ayah berkata, “Bijinya sedang bekerja di tempat yang tidak kita lihat.”`,
        ),
        location: "garden",
        emotion: "disappointed",
      },
      {
        title: "Tetap Merawat",
        text: simple(
          input.ageGroup,
          `${n} menyiram lagi. Dan lagi.`,
          `Setiap sore ${n} menyiram. Kadang bosan. Kadang lupa lalu ingat. Usaha harian itu tidak ramai. Tapi ia jujur.`,
        ),
        location: "garden",
        emotion: "patient",
      },
      {
        title: "Tunas",
        text: simple(
          input.ageGroup,
          `Ada hijau kecil. ${n} bersyukur.`,
          `Pada suatu pagi ada hijau sebesar kuku. ${n} mengucap alhamdulillah dengan suara biasa. Syukur tidak harus berteriak.`,
        ),
        location: "garden",
        emotion: "wonder",
      },
    ];
    return finish(
      `${n} dan Biji yang Sabar`,
      `${n} menanam biji, belajar menunggu, dan bersyukur saat tunas kecil muncul.`,
      "Kita menanam dan merawat. Hasil datang pada waktunya.",
      scenes,
      pages,
      n,
      "islamic",
      "patience",
      "tenang-hangat",
    );
  },
  learning: (input, pages) => {
    const n = input.characterName;
    const topic = input.topic || "perkalian 2";
    const scenes = [
      {
        title: "Ada yang Dihitung",
        text: simple(
          input.ageGroup,
          `${n} melihat benda. Satu, dua. Satu, dua.`,
          `${n} membantu menata benda di meja. “Jangan menghitung acak,” kata Ibu. “Tata dulu menjadi kelompok.” ${n} sedang belajar ${topic}.`,
        ),
        location: input.setting || "home",
        emotion: "curious",
      },
      {
        title: "Kelompok Pertama",
        text: simple(
          input.ageGroup,
          `Satu kelompok berisi dua. Itu dua.`,
          `Satu kelompok berisi dua. ${n} menuliskan 2. Bukan sihir. Hanya rapi. Angka menjadi lebih jinak jika dibariskan.`,
        ),
        location: input.setting || "home",
        emotion: "focused",
      },
      {
        title: "Kelompok Bertambah",
        text: simple(
          input.ageGroup,
          `Dua kelompok. Dua, empat.`,
          `Dua kelompok berisi dua. ${n} menghitung: dua, empat. Lalu tiga kelompok: dua, empat, enam. Ada lagu di situ.`,
        ),
        location: input.setting || "home",
        emotion: "proud",
      },
      {
        title: "Pola",
        text: simple(
          input.ageGroup,
          `${n} melihat pola. 2, 4, 6.`,
          `${n} melihat pola. 2, 4, 6. “Ini 2 × 1, 2 × 2, 2 × 3,” kata Ibu. Tanda kali artinya kelompok berisi.`,
        ),
        location: input.setting || "home",
        emotion: "thoughtful",
      },
      {
        title: "Coba Sendiri",
        text: simple(
          input.ageGroup,
          `${n} menata lima kelompok. Dua, empat, enam, delapan, sepuluh.`,
          `${n} menata lima kelompok. Ia menghitung sendiri: dua, empat, enam, delapan, sepuluh. 2 × 5 = 10. Tidak ada yang tertinggal.`,
        ),
        location: input.setting || "home",
        emotion: "happy",
      },
    ];
    return finish(
      `${n} dan Angka yang Berbaris`,
      `${n} belajar ${topic} dengan menata benda menjadi kelompok.`,
      "Angka lebih mudah jika dijadikan kelompok yang kelihatan.",
      scenes,
      pages,
      n,
      "educational",
      topic,
      "ceria-cerdas",
    );
  },
  moral: (input, pages) => {
    const n = input.characterName;
    const lesson = input.lesson || "kejujuran";
    const scenes = [
      {
        title: "Kesalahan Kecil",
        text: simple(
          input.ageGroup,
          `${n} membuat salah. Ada yang pecah. ${n} takut.`,
          `${n} membuat kesalahan. Bukan karena jahat. Karena terburu-buru. Ada yang rusak. Dada ${n} langsung penuh alasan.`,
        ),
        location: "home",
        emotion: "worried",
      },
      {
        title: "Ingin Sembunyi",
        text: simple(
          input.ageGroup,
          `${n} ingin sembunyi. Tapi hatinya tidak nyaman.`,
          `${n} ingin menyembunyikan jejak. Tapi jejak yang disembunyikan biasanya berbenjol. Hatinya juga berbenjol.`,
        ),
        location: "home",
        emotion: "conflicted",
      },
      {
        title: "Cerita yang Benar",
        text: simple(
          input.ageGroup,
          `${n} bilang yang benar. “Aku yang salah.”`,
          `${n} memilih kalimat yang lebih berat. “Aku yang salah. Aku minta maaf.” Suaranya kecil. Tapi tidak bersembunyi.`,
        ),
        location: "home",
        emotion: "brave",
      },
      {
        title: "Diperbaiki Bersama",
        text: simple(
          input.ageGroup,
          `Mereka merapikan bersama. Hati ${n} lebih ringan.`,
          `Mereka merapikan bersama. Ada sedih, ada maaf, ada cara baru. ${n} belajar bahwa ${lesson} membuat kesalahan bisa diperbaiki, bukan hanya ditutup.`,
        ),
        location: "home",
        emotion: "gentle",
      },
      {
        title: "Besok Lebih Pelan",
        text: simple(
          input.ageGroup,
          `${n} janji lebih pelan. Lebih jujur.`,
          `Malam itu ${n} tidur dengan catatan kecil: besok lebih pelan, dan kalau salah, cerita yang benar lebih dulu.`,
        ),
        location: "bedroom",
        emotion: "peaceful",
      },
    ];
    return finish(
      `${n} dan Keberanian Mengakui`,
      `${n} membuat kesalahan, ingin menyembunyikan, lalu memilih jujur dan memperbaiki bersama.`,
      `Nilai ${lesson} terasa nyata ketika kita berani mengakui, bukan berkhotbah.`,
      scenes,
      pages,
      n,
      "moral",
      lesson,
      "tegang-lembut",
    );
  },
  animals: (input, pages) => {
    const n = input.characterName;
    const scenes = [
      {
        title: "Teman Berbulu",
        text: simple(
          input.ageGroup,
          `${n} punya teman berbulu. Namanya Bubu.`,
          `${n} punya teman berbulu bernama Bubu. Pagi itu mangkuknya masih penuh. Aneh. Bubu biasanya sudah mengitari kaki sebelum sarapan.`,
        ),
        location: "home",
        emotion: "worried",
      },
      {
        title: "Mencari",
        text: simple(
          input.ageGroup,
          `${n} mencari di rumah. Tidak ada.`,
          `${n} mencari di kolong, di kebun, di gang. Ada debu, ada jejak, ada tetangga yang menggeleng. Belum ada Bubu.`,
        ),
        location: "garden",
        emotion: "curious",
      },
      {
        title: "Suara Pelan",
        text: simple(
          input.ageGroup,
          `${n} mendengar suara pelan. Kring.`,
          `Saat ${n} hampir menyerah, ada suara bel yang sangat pelan. Bukan dari halaman. Dari tempat yang biasanya dilewati.`,
        ),
        location: "home",
        emotion: "surprised",
      },
      {
        title: "Ketemu",
        text: simple(
          input.ageGroup,
          `Bubu tidur di tempat empuk. ${n} lega.`,
          `Bubu tidur di keranjang yang hangat, berbentuk roti. Ia menguap seolah ${n} yang terlambat. ${n} tertawa karena lega.`,
        ),
        location: "home",
        emotion: "relieved",
      },
      {
        title: "Pelukan",
        text: simple(
          input.ageGroup,
          `${n} mengelus Bubu. “Jangan hilang lama.”`,
          `${n} mengelus Bubu sampai dengkurnya kembali. “Lain kali kasih tahu sebelum liburan.” Bubu tidak berjanji. Tapi ia makan sampai habis.`,
        ),
        location: "home",
        emotion: "loved",
      },
    ];
    return finish(
      `${n} dan Teman yang Hilang`,
      `${n} mencari hewan kesayangan yang menghilang, dan menemukannya di tempat yang empuk.`,
      "Yang kita sayang kadang hanya pindah ke tempat yang lebih nyaman.",
      scenes,
      pages,
      n,
      "animals",
      "empathy",
      "hangat-khawatir",
    );
  },
  surprise: (input, pages) => plots.adventure(input, pages),
};

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function finish(
  title: string,
  description: string,
  lesson: string,
  base: Array<{ title: string; text: string; location: string; emotion: string }>,
  pages: number,
  name: string,
  genre: string,
  theme: string,
  tone: string,
) {
  const expanded = [...base];
  while (expanded.length < pages) {
    const last = expanded[expanded.length - 1];
    expanded.splice(expanded.length - 1, 0, {
      title: "Selangkah Lagi",
      text: `${name} berhenti sejenak, menarik napas, lalu melanjutkan. Langkah kecil tetap langkah.`,
      location: last.location,
      emotion: "hopeful",
    });
  }
  const sliced = expanded.slice(0, pages);
  const scenes = sliced.map((scene, index) => ({
    sceneNumber: index + 1,
    title: scene.title,
    text: scene.text,
    visualDescription: `${name} di ${scene.location}, emosi ${scene.emotion}.`,
    characters: [name],
    location: scene.location,
    emotion: scene.emotion,
    illustrationPrompt: `Children's storybook illustration of ${name} in a ${scene.location}, mood ${scene.emotion}, consistent character, soft modern storybook style.`,
  }));
  return {
    title,
    description,
    lesson,
    outline: scenes.map((scene) => scene.title),
    scenes,
    moral: lesson,
    genre,
    theme,
    tone,
  };
}

function pickPlot(input: WizardInput): PlotFn {
  if (input.mode === "educational" || input.goal === "learning") return plots.learning;
  if (input.mode === "character-lesson" || input.goal === "moral") return plots.moral;
  if (input.mode === "surprise") {
    const keys = ["adventure", "bedtime", "friendship", "animals"] as const;
    return plots[keys[Math.floor(Math.random() * keys.length)]];
  }
  const theme = (input.theme || "").toLowerCase();
  if (theme.includes("tidur") || theme.includes("bedtime")) return plots.bedtime;
  if (theme.includes("teman") || theme.includes("friend")) return plots.friendship;
  if (theme.includes("islam") || theme.includes("sabar")) return plots.islamic;
  if (theme.includes("hewan") || theme.includes("animal")) return plots.animals;
  if (theme.includes("belajar") || theme.includes("science")) return plots.learning;
  if (theme.includes("jujur") || theme.includes("berbagi") || theme.includes("berani"))
    return plots.moral;
  if (input.idea?.toLowerCase().includes("tidur")) return plots.bedtime;
  return plots.adventure;
}

export function generateStory(input: WizardInput): Story {
  const pages = sceneCount(input.length, input.ageGroup);
  const plot = pickPlot(input);
  const built = plot(input, pages);
  const look = lookFrom(input.characterLook);
  const id = uid("story");
  const createdAt = new Date().toISOString();

  return {
    id,
    slug: `${slugify(built.title)}-${id.slice(-4)}`,
    title: built.title,
    author: input.readerName || "Kamu",
    language: input.language,
    ageGroup: input.ageGroup,
    genre: built.genre,
    theme: built.theme,
    tone: built.tone,
    goal: input.goal,
    categories: [capitalize(input.theme || built.genre)],
    description: built.description,
    lesson: built.lesson,
    readTime: `${readingMinutes(built.scenes)} menit`,
    visibility: "private",
    createdAt,
    cover: {
      palette: PALETTES[Math.floor(Math.random() * PALETTES.length)],
      motif: MOTIFS[Math.floor(Math.random() * MOTIFS.length)],
    },
    characters: [
      {
        id: uid("char"),
        name: input.characterName,
        age: input.ageGroup === "3-5" ? 4 : input.ageGroup === "9-12" ? 10 : 7,
        gender: "unknown",
        species: "human",
        role: "main",
        personality: ["penasaran", "baik"],
        appearance: look,
        hobbies: [input.theme || "berpetualang"],
      },
    ],
    outline: built.outline,
    scenes: built.scenes,
    moralPage: {
      title: "Yang kita bawa pulang",
      text: built.moral,
    },
  };
}

export function remixFromSample(slug: string, input: Partial<WizardInput>): Story | null {
  const sample = SAMPLE_STORIES.find((story) => story.slug === slug);
  if (!sample) return null;
  const name = input.characterName || sample.characters[0]?.name || "Aku";
  const copy: Story = {
    ...sample,
    id: uid("story"),
    slug: `${slugify(sample.title)}-${name.toLowerCase()}`,
    title: sample.title.replace(sample.characters[0]?.name ?? "Zidan", name),
    author: input.readerName || "Kamu",
    visibility: "private",
    createdAt: new Date().toISOString(),
    featured: false,
    scenes: sample.scenes.map((scene) => ({
      ...scene,
      text: scene.text.replaceAll(sample.characters[0]?.name ?? "Zidan", name),
    })),
    characters: sample.characters.map((character, index) =>
      index === 0 ? { ...character, name } : character,
    ),
  };
  return copy;
}

export const THEMES = [
  { id: "Adventure", label: "Petualangan", hint: "Jalan, angin, dan keberanian" },
  { id: "Bedtime", label: "Pengantar tidur", hint: "Lembut, hangat, mengantuk" },
  { id: "Friendship", label: "Persahabatan", hint: "Teman baru dan berbagi" },
  { id: "Islamic", label: "Islami", hint: "Adab, syukur, kesabaran" },
  { id: "Animals", label: "Hewan", hint: "Sahabat berbulu" },
  { id: "Learning", label: "Belajar", hint: "Angka, alam, ide" },
  { id: "Fantasy", label: "Fantasi", hint: "Bulan, planet, keajaiban" },
  { id: "Funny", label: "Lucu", hint: "Kejar-kejaran yang aman" },
  { id: "Family", label: "Keluarga", hint: "Rumah dan pelukan" },
  { id: "Mystery", label: "Misteri", hint: "Jejak dan pertanyaan" },
];

export const SETTINGS = [
  "Rumah",
  "Sekolah",
  "Hutan",
  "Desa",
  "Kota",
  "Pantai",
  "Gunung",
  "Luar angkasa",
  "Kebun",
];

export const LESSONS = [
  "Keberanian",
  "Kejujuran",
  "Tanggung jawab",
  "Kesabaran",
  "Berbagi",
  "Empati",
  "Rasa syukur",
  "Percaya diri",
  "Kerja sama",
  "Tidak menyerah",
];
