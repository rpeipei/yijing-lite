import type { TrigramKey } from "./trigrams";

export type HexagramId = number;

/**
 * 文王卦序（King Wen sequence）
 * 上卦（外卦） × 下卦（內卦）
 */
export const HEXAGRAM_MAP: Record<TrigramKey, Record<TrigramKey, HexagramId>> = {
  乾: {
    乾: 1,   兌: 43,  離: 14,  震: 34,
    巽: 9,   坎: 5,   艮: 26,  坤: 11,
  },
  兌: {
    乾: 10,  兌: 58,  離: 38,  震: 54,
    巽: 61,  坎: 60,  艮: 41,  坤: 19,
  },
  離: {
    乾: 13,  兌: 49,  離: 30,  震: 55,
    巽: 37,  坎: 63,  艮: 22,  坤: 36,
  },
  震: {
    乾: 25,  兌: 17,  離: 21,  震: 51,
    巽: 42,  坎: 3,   艮: 27,  坤: 24,
  },
  巽: {
    乾: 44,  兌: 28,  離: 50,  震: 32,
    巽: 57,  坎: 48,  艮: 18,  坤: 46,
  },
  坎: {
    乾: 6,   兌: 47,  離: 64,  震: 40,
    巽: 59,  坎: 29,  艮: 4,   坤: 7,
  },
  艮: {
    乾: 33,  兌: 31,  離: 56,  震: 62,
    巽: 53,  坎: 39,  艮: 52,  坤: 15,
  },
  坤: {
    乾: 12,  兌: 45,  離: 35,  震: 16,
    巽: 20,  坎: 8,   艮: 23,  坤: 2,
  },
};

export function getHexagramId(
  upper: TrigramKey,
  lower: TrigramKey
): HexagramId {
  return HEXAGRAM_MAP[upper][lower];
}
