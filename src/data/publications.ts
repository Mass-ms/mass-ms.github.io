// 業績リスト。新しい業績は配列のどこに足しても日付順に並び替えて表示されます。
//
// category: "international" 国際学会 / "domestic" 国内学会 / "journal" 論文誌 / "thesis" 学位論文
// links の href は外部URL。デモページは大学サーバー (~takagi.masato/demo/) に置いたまま

export type Category = "international" | "domestic" | "journal" | "thesis";

export type Publication = {
  category: Category;
  /** 並び替え用（YYYY-MM-DD）。発表日・刊行日 */
  date: string;
  title: string;
  authors: string;
  venue: string;
  /** 査読・発表形式などの補足 */
  note?: string;
  links?: { label: string; href: string }[];
};

export const categoryLabels: Record<Category, { en: string; ja: string }> = {
  international: { en: "INTERNATIONAL", ja: "国際学会" },
  journal: { en: "JOURNAL", ja: "論文誌" },
  domestic: { en: "DOMESTIC", ja: "国内学会" },
  thesis: { en: "THESIS", ja: "学位論文" },
};

/** 著者リスト中で太字にする自分の名前 */
export const selfNames = ["Masato Takagi", "高木真人"];

export const publications: Publication[] = [
  {
    category: "international",
    date: "2026-09-27",
    title:
      "Investigating Human-Model Discrepancies in Speech Quality Assessment via Acoustic and Prosodic Perturbations",
    authors:
      "Masato Takagi (Nagoya Institute of Technology), Masaya Kawamura, Reo Shimizu, Yuma Shirahata (LY Corporation)",
    venue:
      "Proceedings of Interspeech 2026, pp. 3528–3532, Sydney, Australia, September 27 – October 1, 2026",
    note: "peer reviewed, poster",
    links: [
      {
        label: "ISCA Archive",
        href: "https://www.isca-archive.org/interspeech_2026/takagi26_interspeech.html",
      },
      { label: "arXiv", href: "https://arxiv.org/abs/2606.19951" },
    ],
  },
  {
    category: "domestic",
    date: "2026-09-08",
    title: "楽譜に基づくトークン配置と周期信号注入によるInfilling型歌声合成",
    authors: "高木真人, 西原美玖, 法野行哉, 橋本佳, 南角吉彦, 徳田恵一",
    venue: "日本音響学会2026年秋季研究発表会講演論文集, pp. 1409–1412, September 8–10, 2026",
    links: [{ label: "デモページ", href: "https://www.sp.nitech.ac.jp/~takagi.masato/demo/asj2026a/" }],
  },
  {
    category: "international",
    date: "2025-08-17",
    title:
      "PeriodCodec: A Pitch-Controllable Neural Audio Codec Using Periodic Signals for Singing Voice Synthesis",
    authors:
      "Masato Takagi, Miku Nishihara, Yukiya Hono, Kei Hashimoto, Yoshihiko Nankaku, Keiichi Tokuda",
    venue:
      "Proceedings of Interspeech 2025, pp. 4913–4917, Rotterdam, Netherlands, August 17–21, 2025",
    note: "peer reviewed, poster",
    links: [
      {
        label: "ISCA Archive",
        href: "https://www.isca-archive.org/interspeech_2025/takagi25_interspeech.html",
      },
      { label: "Demo", href: "https://www.sp.nitech.ac.jp/~takagi.masato/demo/interspeech2025/" },
    ],
  },
  {
    category: "domestic",
    date: "2025-03-17",
    title: "歌声合成に適したNeural Audio Codec構成法の検討",
    authors: "高木真人, 西原美玖, 法野行哉, 橋本佳, 南角吉彦, 徳田恵一",
    venue: "日本音響学会2025年春季研究発表会講演論文集, pp. 947–950, March 17–19, 2025",
  },
  {
    category: "thesis",
    date: "2025-03-01",
    title: "周期信号を用いた基本周波数制御可能なNeural Audio Codec構成法",
    authors: "高木真人",
    venue: "卒業論文, 名古屋工業大学, 2025",
  },
];

export const sortedPublications = [...publications].sort((a, b) =>
  b.date.localeCompare(a.date),
);
