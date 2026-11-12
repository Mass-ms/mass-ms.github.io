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
    "音声合成・歌声合成を研究しています。Neural Audio Codec を用いた基本周波数制御可能な歌声合成や、音声品質評価モデルの分析に取り組んでいます。",
  research: ["音声合成", "歌声合成", "Neural Audio Codec", "音声品質評価"],
  societies: [
    { name: "日本音響学会 (ASJ)", href: "https://acoustics.jp/" },
    {
      name: "International Speech Communication Association (ISCA)",
      href: "https://isca-speech.org/",
    },
  ],
  links: [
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
};

export const education: TimelineItem[] = [
  {
    period: "2025.04 —",
    text: "名古屋工業大学 大学院 工学研究科 情報工学専攻 博士前期課程",
    note: "在籍中",
  },
  { period: "2021.04 — 2025.03", text: "名古屋工業大学 工学部 情報工学科" },
];

export const awards: TimelineItem[] = [
  { period: "2025.05.27", text: "2025年度 名古屋工業大学基金 国際学会発表支援 採択" },
  { period: "2025.03.26", text: "電子情報通信学会東海支部 学業成績優秀賞 受賞" },
  { period: "2025.03.26", text: "名古屋工業会賞 受賞" },
];

export const experience: TimelineItem[] = [
  { period: "2026.02", text: "ヤマハ株式会社 R&D インターン" },
  { period: "2025.11 — 2026.03", text: "LINEヤフー株式会社 R&D パートタイム" },
  { period: "2025.09", text: "株式会社ディー・エヌ・エー AIスペシャリスト職 インターン" },
  { period: "2024.05 —", text: "HMM/DNN歌声合成システム (Sinsy) 開発" },
];

export const contact = {
  postal: "〒466-8555",
  addressJa:
    "愛知県名古屋市昭和区御器所町 名古屋工業大学 4号館5階 徳田・南角・橋本研究室",
  addressEn:
    "The 5th floor of Building No.4, Tokuda, Nankaku and Hashimoto Laboratory, Nagoya Institute of Technology, Gokiso-Cho, Showa-Ku, Nagoya, 466-8555 Japan",
  /** スパム対策で @ を [at] 表記。卒業後に連絡先が変わったらここを更新 */
  email: "m.takagi.938 [at] stn.nitech.ac.jp",
  lab: {
    name: "Tokuda, Nankaku and Hashimoto Laboratory",
    href: "https://www.sp.nitech.ac.jp/index.php?HOME",
  },
};

/** トップページの NEWS 欄（新しい順に上から書く。上位5件を表示） */
export const news: { date: string; text: string; href?: string }[] = [
  {
    date: "2026.09",
    text: "Interspeech 2026 (Sydney) にて発表しました",
    href: "publications/",
  },
  {
    date: "2026.09",
    text: "日本音響学会2026年秋季研究発表会にて発表しました",
    href: "publications/",
  },
  { date: "2026.02", text: "ヤマハ株式会社 R&D インターンに参加しました" },
  { date: "2025.11", text: "LINEヤフー株式会社 R&D にてパートタイム勤務を開始しました" },
  {
    date: "2025.08",
    text: "Interspeech 2025 (Rotterdam) にて PeriodCodec を発表しました",
    href: "demo/interspeech2025/",
  },
  { date: "2025.05", text: "2025年度 名古屋工業大学基金 国際学会発表支援に採択されました" },
];
