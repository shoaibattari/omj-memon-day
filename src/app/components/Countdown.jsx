"use client";
import { useState, useEffect, useSyncExternalStore } from "react";
import { EVENT } from "@/config/event";
import { FaClock } from "react-icons/fa";

function pad(n) {
  return String(n).padStart(2, "0");
}

function calcTime(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true };
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

const emptySubscribe = () => () => {};

export default function Countdown() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const targetMs = new Date(EVENT.targetDateISO).getTime();
  const [time, setTime] = useState(() => calcTime(targetMs));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calcTime(targetMs));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const units = [
    { label: "Days", val: mounted ? time.d : 0 },
    { label: "Hours", val: mounted ? time.h : 0 },
    { label: "Minutes", val: mounted ? time.m : 0 },
    { label: "Seconds", val: mounted ? time.s : 0 },
  ];

  if (mounted && time.done) {
    return (
      <div className="panel-luxury max-w-xl mx-auto p-6 sm:p-8 text-center border-2 border-[#D5A14A]">
        <div className="inline-block p-4 rounded-full bg-[#E9D7EB] text-[#69083F] text-2xl mb-2 shadow-xs">
          <FaClock />
        </div>
        <p className="font-serif-luxury text-xl sm:text-2xl text-[#69083F] font-bold">
          The scheduled start time has arrived
        </p>
        <p className="text-xs sm:text-sm text-[#3D2233]/80 mt-1">
          {EVENT.venue} • {EVENT.timeFormatted} PKT
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="panel-luxury flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl sm:rounded-3xl border border-[#D5A14A]/40 bg-[#FFFFFF]/90 shadow-sm"
          >
            <p
              suppressHydrationWarning
              className="font-serif-luxury text-2xl sm:text-4xl lg:text-5xl font-black text-[#69083F] leading-none mb-1"
            >
              {mounted ? pad(unit.val) : "--"}
            </p>
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#69083F]/70">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-center text-xs font-semibold text-[#3D2233]/70 mt-3 flex items-center justify-center gap-1.5">
        <FaClock className="text-xs text-[#69083F]" />
        <span>Target: Sunday, 15 Nov 2026 at 3:30 PM ({EVENT.timezoneLabel})</span>
      </p>
    </div>
  );
}
