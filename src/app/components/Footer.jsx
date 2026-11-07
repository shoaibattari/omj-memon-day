import Image from "next/image";
import Link from "next/link";
import { EVENT } from "@/config/event";
import { SiGooglemaps } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 sm:mt-24 border-t border-[#D5A14A]/30 bg-gradient-to-b from-[#FFF9F0] via-[#F4E4EB]/40 to-[#E9D7EB]/50 pt-14 pb-10 px-4 sm:px-8 text-[#3D2233]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-12">
          {/* Organizers Branding */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#D5A14A] bg-white p-0.5 shrink-0 shadow-sm">
                <Image
                  src={EVENT.assets.bmjLogo}
                  fill
                  sizes="48px"
                  alt="Bantva Memon Jamat"
                  className="object-contain"
                />
              </div>
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#D5A14A] bg-white shrink-0 shadow-sm">
                <Image
                  src={EVENT.assets.riseNShineLogo}
                  fill
                  sizes="48px"
                  alt="Rise N Shine Female Empowerment"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-lg text-[#69083F] leading-tight">
                  {EVENT.titleEnglish}
                </h3>
                <p dir="rtl" className="font-urdu text-sm text-[#69083F] font-semibold leading-none">
                  {EVENT.titleUrdu} — {EVENT.taglineUrdu}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#3D2233]/85 leading-relaxed max-w-lg">
              A joint community initiative by <strong className="text-[#69083F]">Bantva Memon Jamat</strong> and <strong className="text-[#69083F]">Rise N Shine Female Empowerment</strong>, providing women of all backgrounds with essential, practical AI literacy to unlock creative and financial independence from home.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="badge-burgundy">#BaHunarBaIkhtiyar</span>
              <span className="badge-gold">#WomenInAI</span>
              <span className="badge-gold">#ZeroToPro</span>
              <span className="badge-gold">#BantvaMemonJamat</span>
            </div>
          </div>

          {/* Masterclass Logistics */}
          <div>
            <h4 className="font-serif-luxury font-bold text-sm uppercase tracking-wider text-[#69083F] mb-3">
              Masterclass Details
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#3D2233]/85">
              <li>
                <strong className="text-[#69083F] block text-xs uppercase">Date</strong>
                {EVENT.dateFormatted}
              </li>
              <li>
                <strong className="text-[#69083F] block text-xs uppercase">Time</strong>
                {EVENT.timeFormatted} ({EVENT.timezoneLabel})
              </li>
              <li>
                <strong className="text-[#69083F] block text-xs uppercase">Venue</strong>
                {EVENT.links.googleMapsUrl ? (
                  <a
                    href={EVENT.links.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block text-xs text-[#3D2233]/90 hover:text-[#69083F] transition-colors"
                    title="Click to view on Google Maps"
                  >
                    <span className="font-semibold group-hover:underline">{EVENT.venue}</span>
                    <span className="flex items-center gap-1.5 font-bold text-[#69083F] mt-1.5 text-[11px] bg-[#FFF9F0] border border-[#D5A14A]/40 w-fit px-3 py-1 rounded-full group-hover:bg-[#69083F] group-hover:text-[#FFF9F0] transition-colors shadow-xs">
                      <SiGooglemaps className="text-xs text-[#EA4335] group-hover:text-[#FFF9F0]" />
                      <span>Open in Google Maps</span>
                      <span className="text-[9px]">↗</span>
                    </span>
                  </a>
                ) : (
                  <span>{EVENT.venue}</span>
                )}
              </li>
              <li>
                <strong className="text-[#69083F] block text-xs uppercase">Admission</strong>
                {EVENT.admission} (Onsite, Limited Seats)
              </li>
            </ul>
          </div>

          {/* Quick Links & Inquiries */}
          <div>
            <h4 className="font-serif-luxury font-bold text-sm uppercase tracking-wider text-[#69083F] mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-[#69083F] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/dp" className="hover:text-[#69083F] transition-colors">
                  Create Attendee DP
                </Link>
              </li>
              <li>
                <Link href="/pass" className="hover:text-[#69083F] transition-colors">
                  Download Entry Pass
                </Link>
              </li>
              <li className="pt-2 text-xs text-[#3D2233]/70">
                Official WhatsApp group and registration links will be published here upon launch.
              </li>
            </ul>
          </div>
        </div>

        {/* Developer Attribution Card (Preserved per specification) */}
        <div className="rounded-2xl border border-[#D5A14A]/40 bg-white/70 p-4 sm:p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-[#FFF9F0] border border-[#D5A14A]/40 p-1 shrink-0">
              <Image
                src={EVENT.developer.logo}
                fill
                sizes="40px"
                alt={EVENT.developer.name}
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#69083F]">
                Website Designed &amp; Developed By
              </p>
              <p className="text-sm font-bold text-[#3D2233]">
                {EVENT.developer.developerName} •{" "}
                <a
                  href={EVENT.developer.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#69083F] hover:underline"
                >
                  {EVENT.developer.name}
                </a>
              </p>
            </div>
          </div>
          <a
            href={EVENT.developer.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#69083F] bg-[#FFF9F0] border border-[#D5A14A]/60 px-4 py-2 rounded-full hover:bg-[#F4E4EB] transition-colors shrink-0"
          >
            Visit Developer Portfolio →
          </a>
        </div>

        {/* Copyright notice */}
        <div className="border-t border-[#D5A14A]/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#3D2233]/70 text-center sm:text-left">
          <p>
            © {currentYear} {EVENT.organizers.map((o) => o.name).join(" &amp; ")}. All rights reserved.
          </p>
          <p className="italic">
            {EVENT.titleUrdu} — {EVENT.titleEnglish} ({EVENT.mainHeading})
          </p>
        </div>
      </div>
    </footer>
  );
}
