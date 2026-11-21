"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Countdown from "./components/Countdown";
import MobileCTA from "./components/MobileCTA";
import { EVENT, getGoogleCalendarUrl } from "@/config/event";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaWhatsapp,
  FaCheckCircle,
  FaSparkles,
  FaExpand,
  FaTimes,
  FaArrowRight,
  FaLaptopCode,
  FaHome,
  FaPalette,
  FaBookOpen,
  FaChevronDown,
  FaRobot,
  FaLightbulb,
  FaGraduationCap,
  FaUserGraduate,
  FaStore,
  FaBriefcase,
} from "react-icons/fa";
import { SiGooglemaps } from "react-icons/si";

export default function HomePage() {
  const [posterOpen, setPosterOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [regNotice, setRegNotice] = useState(false);
  const [waNotice, setWaNotice] = useState(false);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleRegisterClick = (e) => {
    if (EVENT.registrationClosed || !EVENT.links.registrationUrl) {
      e.preventDefault();
      setRegNotice(true);
    }
  };

  const handleWaClick = (e) => {
    if (!EVENT.links.whatsappCommunityUrl) {
      e.preventDefault();
      setWaNotice(true);
    }
  };

  const inviteFriendWhatsapp = () => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum! 🌸\n\nJoin me at *Ba Hunar Ba Ikhtiyar (با ہنر با اختیار)* — a Free AI Masterclass for Women organized by *Bantva Memon Jamat* & *Rise N Shine*!\n\n✨ *ZERO TO PRO*: Learn to Use AI to Earn from Home\n📅 *Date*: ${EVENT.dateFormatted}\n🕒 *Time*: ${EVENT.timeFormatted} (${EVENT.timezoneLabel})\n📍 *Venue*: ${EVENT.venue}\n\n🎟️ Create your Attendee DP & Entry Pass:\n${typeof window !== "undefined" ? window.location.origin : EVENT.links.websiteUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] text-[#3D2233] pb-20 md:pb-0 selection:bg-[#E9D7EB] selection:text-[#69083F]">
      {/* 1. BRANDED NAVIGATION */}
      <Navbar showBack={false} />

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-6 sm:pt-10 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8">
        {/* Soft background aura & silk gradients */}
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#E9D7EB]/60 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-10 left-5 w-80 h-80 bg-[#F4E4EB]/70 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-[#D7DDC8]/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Hero Left Content (Selectable HTML) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-center lg:text-left">
            {/* Top Partner Tag & Women Badge */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
              <span className="badge-burgundy">
                <span>✦</span> {EVENT.eventLabel}
              </span>
              <span className="badge-gold">
                <span>📍</span> {EVENT.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#69083F] bg-[#D7DDC8]/60 border border-[#D7DDC8]">
                BMJ &amp; Rise N Shine
              </span>
            </div>

            {/* Urdu Title & Tagline */}
            <div className="space-y-1 sm:space-y-2">
              <h1
                dir="rtl"
                className="font-urdu text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#69083F] tracking-tight leading-relaxed drop-shadow-sm"
              >
                {EVENT.titleUrdu}
              </h1>
              <div className="inline-block rounded-2xl bg-[#D7DDC8]/70 border border-[#D7DDC8] px-4 py-1.5 sm:px-6 sm:py-2">
                <p
                  dir="rtl"
                  className="font-urdu text-xl sm:text-3xl text-[#3D2233] font-bold"
                >
                  <bdi className="font-sans font-black text-[#69083F]">AI</bdi> سے آمدنی تک
                </p>
              </div>
            </div>

            {/* Campaign Headline & Slogan */}
            <div className="space-y-2">
              <p className="font-serif-luxury text-3xl sm:text-5xl font-black text-[#3D2233] uppercase tracking-wide leading-none">
                {EVENT.mainHeading}
              </p>
              <p className="text-lg sm:text-2xl font-bold text-[#69083F] tracking-tight">
                {EVENT.supportingLine}
              </p>
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#3D2233]/70">
                {EVENT.titleEnglish} • Free Masterclass for Women
              </p>
            </div>

            {/* Logistics Snapshot Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="panel-luxury p-3.5 sm:p-4 rounded-2xl flex items-start gap-3 border border-[#D5A14A]/40">
                <div className="w-9 h-9 rounded-xl bg-[#E9D7EB] text-[#69083F] flex items-center justify-center shrink-0 text-base shadow-xs">
                  <FaCalendarAlt />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#69083F] tracking-wider">Date</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#3D2233]">
                    15 Nov 2026
                  </p>
                  <p className="text-[11px] text-[#3D2233]/70">Sunday</p>
                </div>
              </div>

              <div className="panel-luxury p-3.5 sm:p-4 rounded-2xl flex items-start gap-3 border border-[#D5A14A]/40">
                <div className="w-9 h-9 rounded-xl bg-[#F4E4EB] text-[#69083F] flex items-center justify-center shrink-0 text-base shadow-xs">
                  <FaClock />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#69083F] tracking-wider">Time</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#3D2233]">
                    3:30 PM PKT
                  </p>
                  <p className="text-[11px] text-[#3D2233]/70">Onsite Masterclass</p>
                </div>
              </div>

              <a
                href={EVENT.links.googleMapsUrl || "#venue"}
                target={EVENT.links.googleMapsUrl ? "_blank" : undefined}
                rel={EVENT.links.googleMapsUrl ? "noopener noreferrer" : undefined}
                className="group panel-luxury p-3.5 sm:p-4 rounded-2xl flex items-start gap-3 border border-[#D5A14A]/40 hover:border-[#69083F] hover:shadow-md transition-all cursor-pointer relative"
                title="Click to open location in Google Maps"
              >
                <div className="w-9 h-9 rounded-xl bg-[#D7DDC8] group-hover:bg-[#FFF9F0] border border-transparent group-hover:border-[#D5A14A]/50 text-[#3D2233] flex items-center justify-center shrink-0 text-base font-bold transition-all shadow-xs">
                  <FaMapMarkerAlt className="text-[#69083F] group-hover:hidden transition-transform" />
                  <SiGooglemaps className="hidden group-hover:inline-block text-[#EA4335] text-lg transition-transform animate-pulse" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[10px] uppercase font-bold text-[#69083F] tracking-wider">Venue</p>
                    <span className="text-[10px] font-bold text-[#69083F] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-[#FFF9F0] px-1.5 py-0.5 rounded-full border border-[#D5A14A]/40">
                      <SiGooglemaps className="text-[9px] text-[#EA4335]" />
                      <span>Map ↗</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#3D2233] line-clamp-1 group-hover:text-[#69083F] transition-colors">
                    Hoor Bai Hajiani
                  </p>
                  <p className="text-[11px] text-[#3D2233]/70 truncate group-hover:text-[#69083F]/80">
                    BMJ Community Hall
                  </p>
                </div>
              </a>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              {EVENT.registrationClosed ? (
                <Link
                  href="/pass"
                  className="btn-burgundy w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  <span>Get Entry Pass</span>
                  <span className="text-[#F2CE87] text-lg">→</span>
                </Link>
              ) : (
                <a
                  href={EVENT.links.registrationUrl || "#"}
                  onClick={handleRegisterClick}
                  target={EVENT.links.registrationUrl ? "_blank" : undefined}
                  rel={EVENT.links.registrationUrl ? "noopener noreferrer" : undefined}
                  className="btn-burgundy w-full sm:w-auto"
                >
                  <span>Register Free Now</span>
                  <span className="text-[#F2CE87] text-lg">→</span>
                </a>
              )}

              <a
                href={EVENT.links.whatsappCommunityUrl || "#"}
                onClick={handleWaClick}
                target={EVENT.links.whatsappCommunityUrl ? "_blank" : undefined}
                rel={EVENT.links.whatsappCommunityUrl ? "noopener noreferrer" : undefined}
                className="btn-gold-outline w-full sm:w-auto flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-emerald-600 text-lg" />
                <span>Join WhatsApp Community</span>
              </a>
            </div>

            {/* Honest link notes */}
            <div className="text-[11px] text-[#3D2233]/70 space-y-1">
              <p>
                {EVENT.registrationClosed ? (
                  <span className="text-[#69083F] font-bold">
                    🔒 Registrations Closed • Registered attendees can generate their Entry Pass above.
                  </span>
                ) : (
                  <span>🌸 Admission is 100% Free • Open to women (Memon &amp; Non-Memon welcome).</span>
                )}
              </p>
            </div>
          </div>

          {/* Hero Right: Poster Card with Lightbox */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Outer decorative silk/gold border */}
              <div className="relative rounded-[28px] p-2 sm:p-2.5 bg-gradient-to-b from-[#F2CE87] via-[#D5A14A] to-[#69083F] shadow-2xl transition-transform duration-300 group-hover:scale-[1.01]">
                <div className="relative rounded-[22px] overflow-hidden bg-white shadow-inner aspect-[9/16]">
                  <Image
                    src={EVENT.assets.poster}
                    alt="Ba Hunar Ba Ikhtiyar Official Poster"
                    fill
                    sizes="(max-width: 768px) 90vw, 420px"
                    priority
                    className="object-contain"
                  />
                  {/* Click to Expand Overlay Button */}
                  <button
                    type="button"
                    onClick={() => setPosterOpen(true)}
                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[#69083F] bg-white/95 border border-[#D5A14A] shadow-md backdrop-blur-md hover:bg-[#FFF9F0] transition-colors"
                    aria-label="View Full Poster"
                  >
                    <FaExpand className="text-xs" />
                    <span>View Poster</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Poster Lightbox Modal */}
      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setPosterOpen(false)}
        >
          <div
            className="relative max-w-lg max-h-[92vh] w-full bg-[#FFF9F0] rounded-2xl p-2 sm:p-3 shadow-2xl overflow-hidden flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPosterOpen(false)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-[#69083F] border border-[#D5A14A] flex items-center justify-center shadow-lg hover:bg-[#F4E4EB]"
              aria-label="Close"
            >
              <FaTimes />
            </button>
            <div className="relative w-full h-[80vh]">
              <Image
                src={EVENT.assets.poster}
                alt="Ba Hunar Ba Ikhtiyar Poster"
                fill
                sizes="500px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Registration Notice Modal */}
      {regNotice && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setRegNotice(false)}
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
            <p className="text-sm text-[#3D2233]/85 leading-relaxed mb-6">
              {EVENT.registrationClosed
                ? "Official registrations for Ba Hunar Ba Ikhtiyar are now closed. All hall seats have been filled. If you have already registered, you can generate your official Entry Pass using your registered WhatsApp number."
                : "Official registration for Ba Hunar Ba Ikhtiyar is opening shortly. Admission is completely free, and seats are strictly limited at Hoor Bai Hajiani Bantva Memon Community Hall."}
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/pass"
                onClick={() => setRegNotice(false)}
                className="w-full py-3 px-4 rounded-full text-sm font-bold text-[#FFF9F0] bg-[#69083F] border border-[#D5A14A] hover:bg-[#4D052E] transition-colors"
              >
                Generate Your Entry Pass
              </Link>
              <Link
                href="/dp"
                onClick={() => setRegNotice(false)}
                className="w-full py-2.5 px-4 rounded-full text-sm font-bold text-[#69083F] bg-[#FAF2F6] border border-[#D5A14A]/40 hover:bg-[#E9D7EB] transition-colors"
              >
                Create Attendee DP
              </Link>
              <button
                type="button"
                onClick={() => setRegNotice(false)}
                className="w-full py-2.5 px-4 rounded-full text-sm font-bold text-[#69083F] hover:bg-[#F4E4EB] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Community Notice Modal */}
      {waNotice && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setWaNotice(false)}
        >
          <div
            className="w-full max-w-md bg-[#FFF9F0] border-2 border-[#D5A14A] rounded-3xl p-6 sm:p-8 text-center shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-[#D7DDC8] text-[#059669] flex items-center justify-center text-2xl mb-4 border border-[#D5A14A]/40">
              <FaWhatsapp />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#69083F] mb-2 font-serif-luxury">
              WhatsApp Group Coming Soon
            </h3>
            <p className="text-sm text-[#3D2233]/85 leading-relaxed mb-6">
              The official WhatsApp community group link will be shared here closer to the event date. In the meantime, you can invite your sisters and friends!
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setWaNotice(false);
                  inviteFriendWhatsapp();
                }}
                className="w-full py-3 px-4 rounded-full text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
              >
                <FaWhatsapp /> Share Event on WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setWaNotice(false)}
                className="w-full py-2 px-4 rounded-full text-sm font-bold text-[#69083F] hover:bg-[#F4E4EB] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. SHORT EMOTIONAL INTRODUCTION (Simple Roman Urdu) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-y border-[#D5A14A]/25 bg-gradient-to-r from-[#F4E4EB]/60 via-[#FFF9F0] to-[#E9D7EB]/60">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="badge-gold">
            ایک قدم با اختیاری کی طرف
          </span>
          <blockquote className="font-serif-luxury text-xl sm:text-2xl lg:text-3xl text-[#69083F] font-bold italic leading-relaxed sm:leading-snug">
            &ldquo;{EVENT.emotionalIntroUrdu}&rdquo;
          </blockquote>
          <p className="text-xs sm:text-sm font-medium text-[#3D2233]/70 uppercase tracking-widest">
            — Bantva Memon Jamat &amp; Rise N Shine
          </p>
        </div>
      </section>

      {/* 4. COUNTDOWN SECTION */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase font-extrabold tracking-[0.2em] text-[#69083F]">
              Mark Your Calendar
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-4xl font-extrabold text-[#3D2233]">
              Countdown to Masterclass
            </h2>
          </div>
          <Countdown />
        </div>
      </section>

      {/* 5. PURPOSE SECTION */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[#FAF2F6]/50">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="badge-burgundy">Programme Objectives</span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-black text-[#3D2233]">
              What You Will Learn
            </h2>
            <p className="text-sm text-[#3D2233]/80">
              Designed from the ground up for female beginners. We break down modern artificial intelligence into practical, productive tools that anyone can navigate with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="panel-luxury p-6 sm:p-8 rounded-3xl space-y-4 border border-[#D5A14A]/40 hover:border-[#69083F] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#E9D7EB] text-[#69083F] flex items-center justify-center text-2xl shadow-xs">
                <FaRobot />
              </div>
              <h3 className="font-serif-luxury text-xl font-bold text-[#69083F]">
                Beginner-Friendly AI Literacy
              </h3>
              <p className="text-xs sm:text-sm text-[#3D2233]/85 leading-relaxed">
                Clear, simple explanations of what AI is and how it works without confusing technical jargon. Learn how to communicate effectively with modern AI tools.
              </p>
            </div>

            <div className="panel-luxury p-6 sm:p-8 rounded-3xl space-y-4 border border-[#D5A14A]/40 hover:border-[#69083F] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#D7DDC8] text-[#3D2233] flex items-center justify-center text-2xl shadow-xs">
                <FaLightbulb />
              </div>
              <h3 className="font-serif-luxury text-xl font-bold text-[#69083F]">
                Everyday &amp; Creative Workflows
              </h3>
              <p className="text-xs sm:text-sm text-[#3D2233]/85 leading-relaxed">
                Practical applications for writing, creative ideas, smart home management, content drafting, marketing ideas, and automating repetitive tasks.
              </p>
            </div>

            <div className="panel-luxury p-6 sm:p-8 rounded-3xl space-y-4 border border-[#D5A14A]/40 hover:border-[#69083F] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#F4E4EB] text-[#69083F] flex items-center justify-center text-2xl shadow-xs">
                <FaLaptopCode />
              </div>
              <h3 className="font-serif-luxury text-xl font-bold text-[#69083F]">
                Exploring Earning Opportunities
              </h3>
              <p className="text-xs sm:text-sm text-[#3D2233]/85 leading-relaxed">
                Discover realistic digital pathways where AI can assist your existing home business, freelance services, tuition, or online ventures.
              </p>
            </div>
          </div>

          {/* Honest Earning Disclaimer Box */}
          <div className="panel-sage p-5 sm:p-6 rounded-2xl text-center max-w-3xl mx-auto border border-[#D7DDC8]">
            <p className="text-xs sm:text-sm font-semibold text-[#3D2233]/90 leading-relaxed">
              📌 <strong className="text-[#69083F]">Note on Earning:</strong> Earning from home depends entirely on individual dedication, continuous skill development, practice, and market opportunities. This masterclass provides valuable foundational knowledge and tools; it does not promise or guarantee immediate income.
            </p>
          </div>
        </div>
      </section>

      {/* 6. AUDIENCE SECTION */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="badge-gold">Who Can Attend</span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-black text-[#3D2233]">
              Welcoming Women of All Walks of Life
            </h2>
            <p className="text-sm text-[#3D2233]/80">
              Whether you have never opened an AI tool or already use technology daily, this session is customized for you. Memon and non-Memon sisters are equally welcome.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: FaUserGraduate,
                title: "Students",
                desc: "Enhance your studies, research, presentation preparation, and prepare for future digital career paths.",
              },
              {
                icon: FaHome,
                title: "Homemakers",
                desc: "Discover how AI simplifies daily organization, child learning, creative projects, and new hobbies.",
              },
              {
                icon: FaBriefcase,
                title: "Working Professionals",
                desc: "Boost your office productivity, writing speed, data presentation, and administrative efficiency.",
              },
              {
                icon: FaStore,
                title: "Home Business Owners",
                desc: "Level up your product descriptions, social media marketing ideas, customer replies, and branding.",
              },
            ].map((aud) => {
              const IconComp = aud.icon;
              return (
                <div
                  key={aud.title}
                  className="panel-luxury p-6 rounded-2xl space-y-3 text-center border border-[#D5A14A]/30 hover:border-[#69083F] transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#E9D7EB]/60 text-[#69083F] flex items-center justify-center text-2xl mx-auto shadow-xs">
                    <IconComp />
                  </div>
                  <h3 className="font-serif-luxury text-lg font-bold text-[#69083F]">
                    {aud.title}
                  </h3>
                  <p className="text-xs text-[#3D2233]/80 leading-relaxed">{aud.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TRAINER CARD (Typographic card using supplied name only) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[#F4E4EB]/40">
        <div className="max-w-4xl mx-auto">
          <div className="panel-luxury p-8 sm:p-12 rounded-3xl border-2 border-[#D5A14A] relative overflow-hidden text-center space-y-5">
            <div className="inline-block p-4 rounded-full bg-[#FFF9F0] border border-[#D5A14A]/40 text-[#69083F] text-3xl shadow-sm">
              <FaGraduationCap />
            </div>
            <div className="space-y-1">
              <span className="badge-burgundy text-[11px]">
                Campaign Masterclass Trainer
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-extrabold text-[#69083F] pt-2">
                {EVENT.trainer.name}
              </h2>
              <p className="text-sm sm:text-base font-bold text-[#3D2233]/80 tracking-wide">
                Lead Mentor — {EVENT.titleEnglish}
              </p>
            </div>
            <div className="w-16 h-1 bg-[#D5A14A] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-[#3D2233]/85 max-w-lg mx-auto leading-relaxed">
              Ms. Saba Vayani will conduct the masterclass, walking participants step-by-step through practical AI workflows designed to build foundational understanding and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* 8. EVENT DETAILS & VENUE (With Add to Calendar) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="badge-gold">Event Schedule</span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-black text-[#3D2233]">
              Venue &amp; Timings
            </h2>
          </div>

          <div className="panel-luxury p-6 sm:p-10 rounded-3xl border border-[#D5A14A]/50 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#E9D7EB] text-[#69083F] flex items-center justify-center shrink-0 text-lg">
                    <FaCalendarAlt />
                  </div>
                  <div>
                    <p className="text-xs uppercase font-bold text-[#69083F]">Confirmed Date</p>
                    <p className="text-base sm:text-lg font-extrabold text-[#3D2233]">
                      {EVENT.dateFormatted}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#F4E4EB] text-[#69083F] flex items-center justify-center shrink-0 text-lg">
                    <FaClock />
                  </div>
                  <div>
                    <p className="text-xs uppercase font-bold text-[#69083F]">Start Time</p>
                    <p className="text-base sm:text-lg font-extrabold text-[#3D2233]">
                      {EVENT.timeFormatted} ({EVENT.timezoneLabel})
                    </p>
                    <p className="text-xs text-[#3D2233]/70">Please arrive 15 minutes early</p>
                  </div>
                </div>

                <a
                  href={EVENT.links.googleMapsUrl || "#"}
                  target={EVENT.links.googleMapsUrl ? "_blank" : undefined}
                  rel={EVENT.links.googleMapsUrl ? "noopener noreferrer" : undefined}
                  className="group flex items-start gap-3.5 p-3.5 rounded-2xl border border-[#D5A14A]/30 hover:border-[#69083F] bg-[#FFFFFF]/70 hover:bg-[#FAF2F6] transition-all cursor-pointer shadow-xs"
                  title="Click to open location in Google Maps"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#D7DDC8] group-hover:bg-[#FFF9F0] border border-transparent group-hover:border-[#D5A14A] text-[#3D2233] flex items-center justify-center shrink-0 text-xl transition-all shadow-sm">
                    <FaMapMarkerAlt className="text-[#69083F] group-hover:hidden transition-transform" />
                    <SiGooglemaps className="hidden group-hover:inline-block text-[#EA4335] text-2xl transition-transform animate-pulse" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs uppercase font-bold text-[#69083F]">Onsite Venue</p>
                      <span className="text-[11px] font-extrabold text-[#69083F] bg-[#FFF9F0] border border-[#D5A14A]/60 px-3 py-1 rounded-full group-hover:bg-[#69083F] group-hover:text-[#FFF9F0] transition-all flex items-center gap-1.5 shadow-xs">
                        <SiGooglemaps className="text-xs text-[#EA4335] group-hover:text-[#FFF9F0]" />
                        <span>Open in Google Maps</span>
                        <span className="text-[10px]">↗</span>
                      </span>
                    </div>
                    <p className="text-base sm:text-lg font-extrabold text-[#3D2233] group-hover:text-[#69083F] transition-colors mt-0.5">
                      {EVENT.venue}
                    </p>
                    <p className="text-xs text-[#3D2233]/70">
                      Karachi, Pakistan • Click to launch Google Maps directions ↗
                    </p>
                  </div>
                </a>
              </div>

              {/* Add to Calendar Card */}
              <div className="panel-blush p-6 rounded-2xl border border-[#D5A14A]/30 text-center space-y-4">
                <p className="font-serif-luxury text-lg font-bold text-[#69083F]">
                  Don&apos;t Miss This Masterclass
                </p>
                <p className="text-xs text-[#3D2233]/80 leading-relaxed">
                  Add the event directly to your phone or Google Calendar with a single click.
                </p>
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-burgundy w-full py-3 text-xs flex items-center justify-center gap-2"
                >
                  <FaCalendarAlt />
                  <span>Add to Google Calendar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. COMMUNITY ACTION AREA (/dp & /pass + Invite a friend) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F0] via-[#E9D7EB]/30 to-[#FFF9F0]">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="badge-burgundy">Show Your Participation</span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-black text-[#3D2233]">
              Join the Community
            </h2>
            <p className="text-sm text-[#3D2233]/80">
              Create your personalized event display picture, get your official entry pass, and spread the word to other sisters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* DP Generator Link Card */}
            <div className="panel-luxury p-6 sm:p-8 rounded-3xl border border-[#D5A14A]/50 space-y-4 flex flex-col justify-between hover:border-[#69083F] transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E9D7EB] text-[#69083F] flex items-center justify-center text-2xl shadow-xs">
                  <FaPalette />
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#69083F]">
                  Create Your Attendee DP
                </h3>
                <p className="text-xs sm:text-sm text-[#3D2233]/85 leading-relaxed">
                  Generate a square $1080 \times 1080$ profile picture with the event branding to share on WhatsApp and social media. Adding a photo is completely optional!
                </p>
              </div>
              <Link href="/dp" className="btn-burgundy w-full mt-4">
                <span>Customize Your DP</span>
                <span>→</span>
              </Link>
            </div>

            {/* Entry Pass Link Card */}
            <div className="panel-luxury p-6 sm:p-8 rounded-3xl border border-[#D5A14A]/50 space-y-4 flex flex-col justify-between hover:border-[#69083F] transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#D7DDC8] text-[#3D2233] flex items-center justify-center text-2xl shadow-xs">
                  <FaBookOpen />
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#69083F]">
                  Download Your Entry Pass
                </h3>
                <p className="text-xs sm:text-sm text-[#3D2233]/85 leading-relaxed">
                  Download a personalized entry pass with your name to keep handy for the masterclass at Hoor Bai Hajiani Bantva Memon Community Hall.
                </p>
              </div>
              <Link href="/pass" className="btn-gold-outline w-full mt-4">
                <span>Generate Entry Pass</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Invite a Sister on WhatsApp Action */}
          <div className="panel-luxury p-6 rounded-2xl border border-[#D5A14A]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="font-serif-luxury text-lg font-bold text-[#69083F]">
                Spread the Word Among Sisters
              </p>
              <p className="text-xs text-[#3D2233]/80">
                Encourage a friend, family member, or colleague to learn practical AI skills together.
              </p>
            </div>
            <button
              type="button"
              onClick={inviteFriendWhatsapp}
              className="btn-whatsapp shrink-0 py-2.5 px-6 text-xs sm:text-sm"
            >
              <FaWhatsapp className="text-lg" />
              <span>Invite on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION (Confirmed information only) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="badge-gold">Got Questions?</span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-black text-[#3D2233]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "Is there any fee to attend this masterclass?",
                a: "No. The masterclass is completely free of charge, jointly hosted by Bantva Memon Jamat and Rise N Shine Female Empowerment. Seats are limited.",
              },
              {
                q: "Who is eligible to participate?",
                a: "This masterclass is dedicated to women of all backgrounds. Both Memon and non-Memon sisters (students, homemakers, working women, and home business owners) are warmly welcome.",
              },
              {
                q: "Is this an online webinar or an in-person onsite event?",
                a: "This is an onsite, in-person masterclass held at Hoor Bai Hajiani Bantva Memon Community Hall in Karachi. The phrase 'from home' refers to the potential practical application of the AI skills you will learn.",
              },
              {
                q: "When and what time will the masterclass be held?",
                a: "It will take place on Sunday, 15 November 2026, starting promptly at 3:30 PM (Pakistan Standard Time).",
              },
              {
                q: "How do I register for the masterclass?",
                a: "The official registration form link will be available right on this website shortly. Keep checking back or create your attendee DP and pass to stay tuned.",
              },
              {
                q: "Will participants receive certificates or refreshments?",
                a: "No certificates or refreshments have been confirmed. This masterclass is focused purely on actionable, hands-on learning and practical AI knowledge.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="panel-luxury rounded-2xl border border-[#D5A14A]/30 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#3D2233] hover:text-[#69083F] transition-colors"
                >
                  <span>{item.q}</span>
                  <FaChevronDown
                    className={`text-xs text-[#69083F] transition-transform duration-200 shrink-0 ${
                      activeFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-[#3D2233]/85 leading-relaxed border-t border-[#D5A14A]/15 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL REGISTRATION CTA BANNER */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto panel-luxury p-8 sm:p-14 rounded-[32px] border-2 border-[#D5A14A] text-center space-y-6 relative overflow-hidden bg-gradient-to-br from-[#FFF9F0] via-[#F4E4EB]/60 to-[#E9D7EB]/70 shadow-xl">
          <div className="space-y-2">
            <span className="badge-burgundy">Free Masterclass For Women</span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-black text-[#69083F] pt-1">
              Zero to Pro: AI سے آمدنی تک
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#3D2233]/80 max-w-lg mx-auto">
              Join us on Sunday, 15 November 2026 at Hoor Bai Hajiani Bantva Memon Community Hall.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {EVENT.registrationClosed ? (
              <Link
                href="/pass"
                className="btn-burgundy w-full sm:w-auto text-base py-4 px-8"
              >
                <span>Get Your Entry Pass</span>
                <span>→</span>
              </Link>
            ) : (
              <a
                href={EVENT.links.registrationUrl || "#"}
                onClick={handleRegisterClick}
                target={EVENT.links.registrationUrl ? "_blank" : undefined}
                rel={EVENT.links.registrationUrl ? "noopener noreferrer" : undefined}
                className="btn-burgundy w-full sm:w-auto text-base py-4 px-8"
              >
                <span>Register Free Now</span>
                <span>→</span>
              </a>
            )}
            <Link
              href="/dp"
              className="btn-gold-outline w-full sm:w-auto text-base py-3.5 px-6"
            >
              Make Your Attendee DP
            </Link>
          </div>
          <p className="text-[11px] text-[#3D2233]/70 font-medium">
            {EVENT.registrationClosed
              ? "🔒 Official Registrations Closed • Admission Free for Registered Attendees"
              : "Seats are strictly limited • Free Admission for Women"}
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

      {/* MOBILE STICKY CTA */}
      <MobileCTA />
    </div>
  );
}
