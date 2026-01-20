"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getHexagramById } from "@/lib/hexagrams";
import { trigramLabel, type TrigramKey } from "@/lib/trigrams";
import { buildShareText, copyToClipboard } from "@/lib/share";
import { isFavorite, toggleFavorite } from "@/lib/storage";

export default function HexagramPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number((params as { id?: string }).id);

  const hex = useMemo(() => getHexagramById(id), [id]);

  const [fav, setFav] = useState(false);
  const [copied, setCopied] = useState("");

 




  useEffect(() => {
    if (!Number.isFinite(id)) return;
    setFav(isFavorite(id));
  }, [id]);

  if (!hex) {
    return (
      <div className="container">
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
        </div>
        <h1 className="h1">找不到這個卦</h1>
        <p className="p">目前資料僅內建 8 個純卦（乾、坤、震、巽、坎、離、艮、兌）。</p>
        <div className="row">
          <button className="smallBtn" onClick={() => router.push("/")}>
            返回重選
          </button>
        </div>
      </div>
    );
  }

  async function onCopy() {
  if (!hex) return;
  const text = buildShareText(hex);
  const ok = await copyToClipboard(text);
  setCopied(ok ? "已複製到剪貼簿" : "複製失敗（請手動選取）");
  setTimeout(() => setCopied(""), 2000);
}

function onToggleFav() {
  if (!hex) return;
  toggleFavorite(hex.id);
  setFav(isFavorite(hex.id));
}

  return (
    <div className="container">
      <div className="row">
        <button className="smallBtn" onClick={() => router.push("/")}>
          返回重選
        </button>
        <button className={`smallBtn ${fav ? "smallBtnPrimary" : ""}`} onClick={onToggleFav}>
          {fav ? "已收藏" : "收藏"}
        </button>
        <button className="smallBtn" onClick={onCopy}>
          複製分享文字
        </button>
      </div>

      {copied && (
        <p className="p" style={{ marginTop: 10 }}>
          {copied}
        </p>
      )}

      <h1 className="h1" style={{ marginTop: 14 }}>
        {hex.name}
      </h1>
      <p className="p">
        上卦：{trigramLabel(hex.upper as TrigramKey)}　|　下卦：{trigramLabel(hex.lower as TrigramKey)}
      </p>

      <div className="kv">{hex.keywords.map((k) => <span key={k}>{k}</span>)}</div>

      <div className="card">
        <h2 className="h1" style={{ fontSize: 18 }}>
          總論
        </h2>
        <p className="p">{hex.overall}</p>
      </div>

      <div className="card">
        <h2 className="h1" style={{ fontSize: 18 }}>
          人際
        </h2>
        <p className="p">{hex.aspects.relationships}</p>
      </div>

      <div className="card">
        <h2 className="h1" style={{ fontSize: 18 }}>
          財運
        </h2>
        <p className="p">{hex.aspects.wealth}</p>
      </div>

      <div className="card">
        <h2 className="h1" style={{ fontSize: 18 }}>
          事業
        </h2>
        <p className="p">{hex.aspects.career}</p>
      </div>

      <div className="card">
        <h2 className="h1" style={{ fontSize: 18 }}>
          健康
        </h2>
        <p className="p">{hex.aspects.health}</p>
      </div>

      <div className="card">
        <h2 className="h1" style={{ fontSize: 18 }}>
          行動建議
        </h2>
        <ol className="p" style={{ margin: 0, paddingLeft: 18 }}>
          {hex.actions.map((a) => (
            <li key={a} style={{ marginTop: 6 }}>
              {a}
            </li>
          ))}
        </ol>
      </div>

      <p className="p" style={{ marginTop: 16 }}>
        提醒：本內容為傳統卦象解讀與自我反思用途，不構成醫療、法律或投資建議。
      </p>
    </div>
  );
}
