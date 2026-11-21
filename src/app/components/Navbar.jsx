"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { EVENT } from "@/config/event";
import { FaPalette, FaTicketAlt, FaArrowLeft } from "react-icons/fa";

export default function Navbar({ showBack = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [regModalOpen, setRegModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleRegisterClick = (e) => {
    if (!EVENT.links.registrationUrl) {
      e.preventDefault();
      setRegModalOpen(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[100] px-3 sm:px-6 pt-3">
        <nav
          aria-label="Main Navigation"
          className={`mx-auto max-w-6xl h-16 sm:h-20 flex items-center justify-between gap-3 px-3 sm:px-5 rounded-2xl sm:rounded-full border backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? "bg-[#FFF9F0]/95 border-[#D5A14A]/40 shadow-[0_10px_35px_rgba(61,34,51,0.08)]"
              : "bg-[#FFF9F0]/85 border-[#D5A14A]/25 shadow-[0_4px_20px_rgba(61,34,51,0.04)]"
          }`}
        >
          {/* Brand with both logos */}
          <Link href="/" className="group flex items-center gap-2 sm:gap-3 min-w-0 shrink">
            <div className="flex items-center -space-x-2 sm:-space-x-1 shrink-0">
              {/* Bantva Memon Jamat Logo */}
              <span className="relative z-10 block w-8 h-8 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-br from-[#D5A14A] to-[#69083F] shadow-sm">
                <span className="relative block w-full h-full rounded-full overflow-hidden bg-white">
                  <Image
                    src={EVENT.assets.bmjLogo}
                    fill
                    sizes="44px"
                    alt="Bantva Memon Jamat"
                    className="object-contain p-0.5"
                    priority
                  />
                </span>
              </span>

              {/* Rise N Shine Logo */}
              <span className="relative z-20 block w-8 h-8 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-br from-[#69083F] to-[#D5A14A] shadow-sm">
                <span className="relative block w-full h-full rounded-full overflow-hidden bg-white">
                  <Image
                    src={EVENT.assets.riseNShineLogo}
                    fill
                    sizes="44px"
                    alt="Rise N Shine Female Empowerment"
                    className="object-cover"
                    priority
                  />
                </span>
              </span>
            </div>

            <div className="min-w-0 flex flex-col justify-center leading-tight">
              <span className="hidden md:block text-[11px] font-bold uppercase tracking-[0.14em] text-[#69083F] truncate">
                BMJ &amp; Rise N Shine Present
              </span>
              <span className="text-sm sm:text-lg md:text-xl font-extrabold tracking-tight text-[#3D2233] whitespace-nowrap truncate">
                Ba Hunar <span className="text-[#69083F]">Ba Ikhtiyar</span>
              </span>
            </div>
          </Link>

          {/* Event Chip (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9D7EB]/50 border border-[#D5A14A]/30 text-xs font-semibold text-[#69083F]">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-[#69083F] animate-ping opacity-75" />
              <span className="relative w-2 h-2 rounded-full bg-[#69083F]" />
            </span>
            Sun, 15 Nov · 3:30 PM PKT
          </div>

          {/* Navigation Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {showBack ? (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 h-8 sm:h-10 px-3 sm:px-4 rounded-full text-xs sm:text-sm font-bold text-[#69083F] bg-[#FFF9F0] border border-[#D5A14A]/50 hover:bg-[#F4E4EB] transition-colors whitespace-nowrap"
              >
                <FaArrowLeft className="text-xs" />
                <span>Home</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/dp"
                  className="hidden min-[480px]:inline-flex items-center gap-1.5 h-8 sm:h-10 px-2.5 sm:px-3.5 rounded-full text-xs sm:text-sm font-bold text-[#3D2233] hover:text-[#69083F] hover:bg-[#F4E4EB]/60 transition-colors whitespace-nowrap"
                >
                  <FaPalette className="text-xs text-[#69083F]" />
                  <span>DP</span>
                </Link>
                <Link
                  href="/pass"
                  className="hidden min-[480px]:inline-flex items-center gap-1.5 h-8 sm:h-10 px-2.5 sm:px-3.5 rounded-full text-xs sm:text-sm font-bold text-[#3D2233] hover:text-[#69083F] hover:bg-[#F4E4EB]/60 transition-colors whitespace-nowrap"
                >
                  <FaTicketAlt className="text-xs text-[#69083F]" />
                  <span>Pass</span>
                </Link>
                {EVENT.registrationClosed ? (
                  <button
                    type="button"
                    onClick={() => setRegModalOpen(true)}
                    className="group inline-flex items-center justify-center gap-1 h-8 sm:h-10 px-3 sm:px-4 rounded-full text-xs font-bold text-[#FFF9F0] bg-[#69083F]/90 border border-[#D5A14A]/70 shadow-sm hover:bg-[#4D052E] transition-all whitespace-nowrap"
                  >
                    <span>Closed</span>
                  </button>
                ) : (
                  <a
                    href={EVENT.links.registrationUrl || "#"}
                    onClick={handleRegisterClick}
                    target={EVENT.links.registrationUrl ? "_blank" : undefined}
                    rel={EVENT.links.registrationUrl ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center justify-center gap-1 h-8 sm:h-10 px-3.5 sm:px-5 rounded-full text-xs sm:text-sm font-extrabold text-[#FFF9F0] bg-gradient-to-r from-[#69083F] to-[#4D052E] border border-[#D5A14A] shadow-[0_2px_10px_rgba(105,8,63,0.3)] hover:shadow-[0_4px_16px_rgba(105,8,63,0.45)] transition-all whitespace-nowrap"
                  >
                    <span>Register</span>
                    <span
                      aria-hidden
                      className="hidden sm:inline transition-transform group-hover:translate-x-0.5 text-[#F2CE87]"
                    >
                      →
                    </span>
                  </a>
                )}
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Registration Coming Soon Modal */}
      {regModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setRegModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#FFF9F0] border-2 border-[#D5A14A] rounded-3xl p-6 sm:p-8 text-center shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-[#E9D7EB] text-[#69083F] flex items-center justify-center text-2xl mb-4 border border-[#D5A14A]/40">
              📋
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#69083F] mb-2 font-serif-luxury">
              {EVENT.registrationClosed ? "Registrations Closed" : "Registration Link Coming Soon"}
            </h3>
            <p className="text-sm text-[#3D2233]/80 leading-relaxed mb-6">
              {EVENT.registrationClosed
                ? "Official registrations for Ba Hunar Ba Ikhtiyar are now officially closed. All seats have been reserved. If you have already registered, please verify your WhatsApp number to generate your official Entry Pass."
                : "Official registration for Ba Hunar Ba Ikhtiyar is opening shortly. Admission is completely free with limited seats at Hoor Bai Hajiani Bantva Memon Community Hall."}
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/pass"
                onClick={() => setRegModalOpen(false)}
                className="w-full py-3 px-4 rounded-full text-sm font-bold text-[#FFF9F0] bg-[#69083F] border border-[#D5A14A] hover:bg-[#4D052E] transition-colors"
              >
                Generate Your Entry Pass
              </Link>
              <Link
                href="/dp"
                onClick={() => setRegModalOpen(false)}
                className="w-full py-2.5 px-4 rounded-full text-sm font-bold text-[#69083F] bg-[#FAF2F6] border border-[#D5A14A]/40 hover:bg-[#E9D7EB] transition-colors"
              >
                Create Attendee DP
              </Link>
              <button
                type="button"
                onClick={() => setRegModalOpen(false)}
                className="w-full py-2.5 px-4 rounded-full text-sm font-bold text-[#69083F] hover:bg-[#F4E4EB] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
