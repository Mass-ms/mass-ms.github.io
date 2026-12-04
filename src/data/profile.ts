// プロフィール情報。サイト上のテキストはすべてここ（と publications.ts）から生成されます。
// 項目を足すときは配列の先頭に追加すると新しい順に並びます。

export const profile = {
  nameJa: "高木真人",
  nameEn: "Masato Takagi",
  /** ヘッダー・トップに出す肩書き */
  affiliation:
    "名古屋工業大学大学院 工学研究科 情報工学専攻 博士前期課程 メディア情報プログラム",
  affiliationEn:
    "Master's Program, Department of Computer Science, Nagoya Institute of Technology",
  /** public/ に置いたアイコン画像。差し替えるときはファイルを上書き */
  icon: "icon.png",
  intro:
    "音声合成・歌声合成を研究しています。現在は Flow Matching を用いた Infilling 型の歌声合成に取り組んでいます。卒業研究では、周期信号を用いて基本周波数を制御できる Neural Audio Codec を研究しました。",
  research: ["歌声合成", "音声合成", "Flow Matching", "Neural Audio Codec"],
  societies: [
    { name: "日本音響学会 (ASJ)", href: "https://acoustics.jp/" },
    {
      name: "International Speech Communication Association (ISCA)",
      href: "https://isca-speech.org/",
    },
  ],
  links: [
    { label: "HYPERCUBE (音楽活動)", href: "https://hpcb-mass.com/about/" },
    // 例: { label: "GitHub", href: "https://github.com/Mass-ms" },
    //     { label: "Google Scholar", href: "https://scholar.google.com/citations?user=XXXX" },
    //     { label: "ORCID", href: "https://orcid.org/XXXX" },
  ] as { label: string; href: string }[],
};

export type TimelineItem = {
  /** 表示用の期間・日付（自由記述） */
  period: string;
  text: string;
  note?: string;
  /** 内容がわかるページ（記事・成果など）があれば */
  href?: string;
};

/** 経歴（学歴・職歴・プロジェクトをまとめて新しい順）。入社・修了時は先頭に1行足す */
export const history: TimelineItem[] = [
  // 例: { period: "2027.04 —", text: "株式会社〇〇 入社" },
  {
    period: "2025.04 —",
    text: "名古屋工業大学 大学院 工学研究科 情報工学専攻 博士前期課程",
    note: "在籍中", // 修了したら period を "2025.04 — 2027.03"、note を "修了" に
  },
  {
    period: "2026.06 —",
    text: "VOICEVOX 研究開発チーム",
    href: "https://voicevox.hiroshiba.jp/",
  },
  { period: "2026.02", text: "ヤマハ株式会社 R&D インターン" },
  {
    period: "2025.11 — 2026.03",
    text: "LINEヤフー株式会社 R&D パートタイム",
    href: "https://research.lycorp.co.jp/en/publications/2813",
  },
  {
    period: "2025.09",
    text: "株式会社ディー・エヌ・エー AIスペシャリスト職 インターン",
    href: "https://engineering.dena.com/blog/2025/11/intern-ai-25-takagi/",
  },
  {
    period: "2024.05 —",
    text: "HMM/DNN歌声合成システム (Sinsy) プロジェクト参加",
    href: "https://www.sinsy.jp/",
  },
  { period: "2021.04 — 2025.03", text: "名古屋工業大学 工学部 情報工学科", note: "卒業" },
];

export const awards: TimelineItem[] = [
  {
    period: "2026.11.30",
    text: "日本音響学会 第33回 学生優秀発表賞 受賞（2026年秋季研究発表会）",
    href: "https://acoustics.jp/awards/student/",
  },
  { period: "2025.05.27", text: "2025年度 名古屋工業大学基金 国際学会発表支援 採択" },
  { period: "2025.03.26", text: "電子情報通信学会東海支部 学業成績優秀賞 受賞" },
  { period: "2025.03.26", text: "名古屋工業会賞 受賞" },
];

export const contact = {
  /** スパム対策で @ を [at] 表記 */
  email: "mass0203ms [at] gmail.com",
};
