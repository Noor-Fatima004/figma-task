"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORES = ["Freshmart", "Grocery Apex", "Grocery Bevy", "Grocery Eden"];

function Svg({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  fullscreen: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3",
  print: "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
  refresh: "M21 12a9 9 0 1 1-3-6.7M21 3v6h-6",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
};

export default function PosNavbar({ userRole }: { userRole: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB"));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  }

  const iconBtn = "flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200";

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-4">
      <div className="flex items-center gap-4">
        <Link href="/pos" className="text-2xl font-extrabold tracking-tight text-gray-900">
          My<span className="text-orange-500">POS</span>
        </Link>
        <span className="min-w-[110px] rounded-md bg-teal-600 px-3 py-1.5 text-center text-sm font-medium text-white">
          {time || "--:--:--"}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Link href="/home" className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700">
          Dashboard
        </Link>

        <select className="hidden rounded-lg border border-gray-200 px-3 py-2 text-sm md:block" defaultValue={STORES[0]}>
          {STORES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <div className="hidden h-8 w-px bg-gray-200 sm:block" />

        <button onClick={toggleFullscreen} className={iconBtn} title="Fullscreen">
          <Svg d={ICONS.fullscreen} />
        </button>
        <button onClick={() => window.print()} className={iconBtn} title="Print">
          <Svg d={ICONS.print} />
        </button>
        <button onClick={() => window.location.reload()} className={iconBtn} title="Refresh">
          <Svg d={ICONS.refresh} />
        </button>
        <button className={iconBtn} title="Settings">
          <Svg d={ICONS.settings} />
        </button>

        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-sm font-semibold uppercase text-white"
          title={userRole}
        >
          {userRole.charAt(0)}
        </div>
      </div>
    </header>
  );
}
