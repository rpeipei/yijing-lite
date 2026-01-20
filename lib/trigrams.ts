export type TrigramKey = "乾" | "坤" | "震" | "巽" | "坎" | "離" | "艮" | "兌";

export type Trigram = {
  key: TrigramKey;
  name: string;   // 天、地、雷...
  symbol: string; // ☰ ☷ ...
};

export const TRIGRAMS: Trigram[] = [
  { key: "乾", name: "天", symbol: "☰" },
  { key: "坤", name: "地", symbol: "☷" },
  { key: "震", name: "雷", symbol: "☳" },
  { key: "巽", name: "風", symbol: "☴" },
  { key: "坎", name: "水", symbol: "☵" },
  { key: "離", name: "火", symbol: "☲" },
  { key: "艮", name: "山", symbol: "☶" },
  { key: "兌", name: "澤", symbol: "☱" },
];

export function trigramLabel(key: TrigramKey): string {
  const t = TRIGRAMS.find(x => x.key === key);
  return t ? `${t.key}${t.symbol} / ${t.name}` : key;
}
