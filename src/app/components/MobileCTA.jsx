"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { EVENT } from "@/config/event";

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleRegisterClick = (e) => {
    if (!EVENT.links.registrationUrl) {
      e.preventDefault();
      setToastMessage("Official registration link coming soon!");
      setTimeout(() => setToastMessage(""), 3500);
    }
  };

  return (
    <>
      {toastMessage && (
        <div className="md:hidden fixed top-20 inset-x-4 z-[110] bg-[#69083F] text-[#FFF9F0] border border-[#D5A14A] rounded-2xl py-3 px-4 text-center text-xs font-bold shadow-xl animate-bounce">
          {toastMessage}
        </div>
      )}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-[90] px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-2.5 bg-gradient-to-t from-[#FFF9F0] via-[#FFF9F0]/95 to-transparent transition-transform duration-300 border-t border-[#D5A14A]/20 ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!visible}
      >
        <div className="flex gap-2">
          <a
            href={EVENT.links.registrationUrl || "#"}
            onClick={handleRegisterClick}
            tabIndex={visible ? 0 : -1}
            className="flex-[2] flex items-center justify-center gap-2 h-12 rounded-full text-xs font-extrabold uppercase tracking-wide text-[#FFF9F0] bg-gradient-to-r from-[#69083F] to-[#4D052E] border border-[#D5A14A] shadow-[0_4px_16px_rgba(105,8,63,0.3)]"
          >
            📋 Register Free
          </a>
          <Link
            href="/dp"
            tabIndex={visible ? 0 : -1}
            className="flex-1 flex items-center justify-center gap-1 h-12 rounded-full text-xs font-bold uppercase tracking-wide text-[#69083F] bg-[#FFFFFF] border border-[#D5A14A]/50 shadow-sm"
          >
            🖼️ DP
          </Link>
          <Link
            href="/pass"
            tabIndex={visible ? 0 : -1}
            className="flex-1 flex items-center justify-center gap-1 h-12 rounded-full text-xs font-bold uppercase tracking-wide text-[#69083F] bg-[#FFFFFF] border border-[#D5A14A]/50 shadow-sm"
          >
            🎟️ Pass
          </Link>
        </div>
      </div>
    </>
  );
}
