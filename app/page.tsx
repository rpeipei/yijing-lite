"use client";
<InstallPWAButton />
import InstallPWAButton from "./components/InstallPWAButton";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { TRIGRAMS, type TrigramKey } from "@/lib/trigrams";
import { getHexagramId } from "@/lib/map";
import Link from "next/link";
import { getHexagramById } from "@/lib/hexagrams";

type Picked = { upper: TrigramKey | null; lower: TrigramKey | null };

export default function HomePage() {
 const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);
  const router = useRouter();

const todayHexId = useMemo(() => {
  // 台北時區的今天日期 YYYY-MM-DD
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const y = parts.find(p => p.type === "year")?.value ?? "1970";
  const m = parts.find(p => p.type === "month")?.value ?? "01";
  const d = parts.find(p => p.type === "day")?.value ?? "01";
  const key = `${y}-${m}-${d}`;

  // 穩定 hash -> 1..64
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return (hash % 64) + 1;
}, []);


const todayReminder = useMemo(() => {
  const hex = getHexagramById(todayHexId);
  if (!hex) return "";

  // 假設你的資料結構類似：
  // hex.advice 或 hex.actions 或 hex.tips 是 string[]
  const list =
    hex.actions ??
    [];

  return list.length > 0 ? list[0] : "";
}, [todayHexId]);


const todayLabel = useMemo(() => {
  const parts = new Intl.DateTimeFormat("zh-TW", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find(p => p.type === "year")?.value ?? "";
  const m = parts.find(p => p.type === "month")?.value ?? "";
  const d = parts.find(p => p.type === "day")?.value ?? "";
  return `${y}/${m}/${d}`;
}, []);

  const [picked, setPicked] = useState<Picked>({ upper: null, lower: null });

  const hexId = useMemo(() => {
    if (!picked.upper || !picked.lower) return null;
    return getHexagramId(picked.upper, picked.lower);
  }, [picked.upper, picked.lower]);

  const canGo = Boolean(picked.upper && picked.lower);

  function toggleUpper(k: TrigramKey) {
    setPicked((p) => ({ ...p, upper: p.upper === k ? null : k }));
  }

  function toggleLower(k: TrigramKey) {
    setPicked((p) => ({ ...p, lower: p.lower === k ? null : k }));
  }
  

  return (
    <>
    <div className="card" style={{ marginBottom: 12 }}>
  <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
    <div>
      <div className="h1" style={{ fontSize: 18, marginBottom: 6 }}>
        每日一卦
      </div>
      <div className="p" style={{ margin: 0 }}>
  {todayLabel}　卦序：{todayHexId}
</div>
    </div>

   {todayReminder && (
  <div
    style={{
      marginTop: 10,
      padding: "10px 12px",
      background: "#f1f5f9",
      borderRadius: 10,
      fontSize: 14,
      color: "#334155",
    }}
  >
    今日提醒：{todayReminder}
  </div>
)}




    <button
  className="primaryBtn"
  onClick={() => router.push(`/hexagram/${todayHexId}`)}
>
  一鍵解讀
</button>

  </div>
</div>

      <div className="container">
        <h1 className="h1">易經卦象解讀</h1>
        <p className="p">先選「下卦（內卦）」再選「上卦（外卦）」，然後開始解讀。</p>

        <div className="section">
          <div className="sectionTitle">
            <span>下卦（內卦）</span>
            <span className="badge">{picked.lower ? `已選：${picked.lower}` : "尚未選擇"}</span>
          </div>
          <div className="grid">
            {TRIGRAMS.map((t) => {
              const selected = picked.lower === t.key;
              return (
                <button
                  key={t.key}
                  className={`btn ${selected ? "btnSelected" : ""}`}
                  onClick={() => toggleLower(t.key)}
                >
                  <div className="btnTop">{t.key}{t.symbol}</div>
                  <div className="btnSub">{t.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="section">
          <div className="sectionTitle">
            <span>上卦（外卦）</span>
            <span className="badge">{picked.upper ? `已選：${picked.upper}` : "尚未選擇"}</span>
          </div>
          <div className="grid">
            {TRIGRAMS.map((t) => {
              const selected = picked.upper === t.key;
              return (
                <button
                  key={t.key}
                  className={`btn ${selected ? "btnSelected" : ""}`}
                  onClick={() => toggleUpper(t.key)}
                >
                  <div className="btnTop">{t.key}{t.symbol}</div>
                  <div className="btnSub">{t.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="section">
          <div className="sectionTitle">
            <span>即時對應</span>
            <span className="badge">
              {picked.lower && picked.upper ? "已完成選擇" : "請先完成上下卦"}
            </span>
          </div>
          <p className="p">
            已選：下卦 {picked.lower ?? "—"}，上卦 {picked.upper ?? "—"}
          </p>
          <p className="p" style={{ marginTop: 8 }}>
            對應卦象：{" "}
            {picked.lower && picked.upper
              ? (hexId ? `已建置（ID: ${hexId}）` : "尚未建置（目前僅含 8 個純卦）")
              : "—"}
          </p>
        </div>
      </div>

      <div className="stickyBar">
        <div className="stickyInner">
          {canGo && hexId ? (
            <Link href={`/hexagram/${hexId}`} className="primaryBtn" style={{ display: "block", textAlign: "center" }}>
              開始解讀
            </Link>
          ) : (
            <button className="primaryBtn" disabled>
              {canGo ? "尚未建置此組合（先試：純卦）" : "請先選上下卦"}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
