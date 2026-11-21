/**
 * Event Configuration Module for Ba Hunar Ba Ikhtiyar
 * Central source of truth for event details, branding, links, and metadata.
 */

export const EVENT = {
  // Title & Transliterations
  titleUrdu: "با ہنر با اختیار",
  taglineUrdu: "AI سے آمدنی تک",
  titleEnglish: "Ba Hunar Ba Ikhtiyar",
  eventLabel: "FREE MASTERCLASS FOR WOMEN",
  mainHeading: "ZERO TO PRO",
  supportingLine: "Learn to Use AI to Earn from Home",

  // Roman Urdu Emotional Pitch
  emotionalIntroUrdu:
    "Apne liye kuch naya seekhne ka waqt aa gaya hai. AI ko samajhne, apni creativity ko kaam mein laane aur ghar se earning ki taraf pehla qadam barhane ke liye hamare saath shamil hon.",

  // Date & Timing
  dateFormatted: "Sunday, 15 November 2026",
  timeFormatted: "3:30 PM",
  timezone: "Asia/Karachi",
  timezoneLabel: "Pakistan Standard Time (PKT)",
  targetDateISO: "2026-11-15T15:30:00+05:00",

  // Venue & Admission
  venue: "Hoor Bai Hajiani Bantva Memon Community Hall",
  venueCity: "Karachi, Pakistan",
  admission: "Free",
  availability: "Limited Seats",
  mode: "Onsite Masterclass",
  audience: "Women (Memon and non-Memon welcome)",

  // Organizers
  organizers: [
    {
      name: "Bantva Memon Jamat (Regd.)",
      shortName: "BMJ",
      role: "Organiser",
      logo: "/bmj-logo.png",
      description: "Serving the community with dedication, unity, and educational empowerment.",
    },
    {
      name: "Rise N Shine Female Empowerment",
      shortName: "Rise N Shine",
      role: "Organiser",
      logo: "/rise-n-shine-logo.jpg",
      description: "Stronger Women, Brighter Tomorrow — Empower, Educate, Inspire.",
    },
  ],

  // Trainer Information
  trainer: {
    name: "Ms. Saba Vayani",
    role: "AI Masterclass Mentor",
    bio: "Lead trainer guiding participants through foundational and practical AI workflows for creative and home-based earning opportunities.",
  },

  // Visual Assets
  assets: {
    poster: "/poster.jpg",
    bmjLogo: "/bmj-logo.png",
    riseNShineLogo: "/rise-n-shine-logo.jpg",
  },

  // Color Tokens
  colors: {
    ivory: "#FFF9F0",
    lavender: "#E9D7EB",
    blush: "#F4E4EB",
    sage: "#D7DDC8",
    burgundy: "#69083F",
    burgundyDark: "#4D052E",
    gold: "#D5A14A",
    goldLight: "#F2CE87",
    ink: "#3D2233",
  },

  // Registration Status
  registrationClosed: true,

  // Links & URLs
  // The official registration link, WhatsApp group, phone inquiries and verified Google Map
  // will be populated once officially provided. Currently set to empty to display honest fallback states.
  links: {
    registrationUrl: "https://forms.gle/jctMWw99XmUtAZ7WA", // Coming soon
    whatsappCommunityUrl: "https://chat.whatsapp.com/KbeCqT2gZW5JDrX1omugsH", // Coming soon
    inquiryPhone: "", // Coming soon
    googleMapsUrl: "https://maps.app.goo.gl/L2Aqoo2W16suTJx1A", // Venue display only until verified map URL is supplied
    websiteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://shoaib-memon-bmj.vercel.app",
  },

  // Developer Credits (Preserved per specification)
  developer: {
    name: "Creatomation Studio",
    developerName: "Shoaib Memon",
    portfolioUrl: "https://shoaibmemon.vercel.app/",
    companyUrl: "https://creatomationstudio.com",
    logo: "/creatomation-logo.png",
  },
};

// Helper to generate Google Calendar URL
export function getGoogleCalendarUrl() {
  const title = encodeURIComponent(`${EVENT.titleEnglish} - ${EVENT.eventLabel}`);
  const details = encodeURIComponent(
    `${EVENT.titleUrdu} (${EVENT.taglineUrdu})\n${EVENT.mainHeading}: ${EVENT.supportingLine}\nOrganized by: ${EVENT.organizers.map((o) => o.name).join(" & ")}\nTrainer: ${EVENT.trainer.name}`
  );
  const location = encodeURIComponent(EVENT.venue);
  // 2026-11-15 15:30 PKT is 10:30 UTC
  const startTime = "20261115T103000Z";
  // Tentative 3 hours duration for masterclass
  const endTime = "20261115T133000Z";
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
}

