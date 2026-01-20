import type { Hexagram } from "./hexagrams";

export function buildShareText(h: Hexagram): string {
  const lines = [
    `【易經卦象解讀】${h.name}`,
    `上卦：${h.upper}　下卦：${h.lower}`,
    `關鍵字：${h.keywords.join("、")}`,
    "",
    `總論：${h.overall}`,
    "",
    `人際：${h.aspects.relationships}`,
    "",
    `財運：${h.aspects.wealth}`,
    "",
    `事業：${h.aspects.career}`,
    "",
    `健康：${h.aspects.health}`,
    "",
    "行動建議：",
    ...h.actions.map((x, i) => `${i + 1}. ${x}`),
    "",
    "提醒：本內容為傳統卦象解讀與自我反思用途，不構成醫療、法律或投資建議。",
  ];
  return lines.join("\n");
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
