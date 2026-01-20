"use client";

import { useEffect, useMemo, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

function isIOS(): boolean {
  if (typeof window === "undefined") return false;
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

function isInStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  // iOS Safari
  // @ts-expect-error - standalone exists on iOS Safari
  const iosStandalone = window.navigator.standalone === true;
  // Others
  const displayModeStandalone = window.matchMedia?.("(display-mode: standalone)")?.matches;
  return Boolean(iosStandalone || displayModeStandalone);
}

export default function InstallPWAButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  const ios = useMemo(() => isIOS(), []);

  useEffect(() => {
    setInstalled(isInStandaloneMode());

    const handler = (e: Event) => {
      // Chrome/Edge on Android: stop automatic mini-infobar
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);

    window.addEventListener("appinstalled", () => {
      setInstalled(true);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  if (installed) return null;

  // iOS：只能顯示教學提示
  if (ios) {
    return (
      <div className="card">
        <div className="sectionTitle">
          <span>加入主畫面</span>
          <span className="badge">iPhone / iPad</span>
        </div>
        <p className="p">
          Safari 右下角（或下方）點「分享」→ 選「加入主畫面」，之後就會像 App 一樣出現在桌面。
        </p>
      </div>
    );
  }

  // Android/Chrome：可一鍵
  if (!deferredPrompt) {
    return (
      <div className="card">
        <div className="sectionTitle">
          <span>安裝到主畫面</span>
          <span className="badge">尚未出現安裝提示</span>
        </div>
        <p className="p">
          若你已經在桌面模式或瀏覽器不支援，可能不會出現安裝按鈕。可改用瀏覽器選單的「安裝應用程式」。
        </p>
      </div>
    );
  }

  return (
    <button
      className="primaryBtn"
      onClick={async () => {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setDeferredPrompt(null);
        }
      }}
    >
      一鍵加入主畫面
    </button>
  );
}
