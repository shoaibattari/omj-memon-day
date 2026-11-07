/* eslint-disable @next/next/no-page-custom-font */
import "./globals.css";
import { EVENT } from "@/config/event";

export const metadata = {
  metadataBase: new URL(EVENT.links.websiteUrl),
  title: {
    default: `${EVENT.titleUrdu} | ${EVENT.titleEnglish} - Free Masterclass for Women`,
    template: `%s | ${EVENT.titleEnglish}`,
  },
  description: `${EVENT.eventLabel}: ${EVENT.supportingLine}. ${EVENT.dateFormatted} at ${EVENT.timeFormatted} PKT. Venue: ${EVENT.venue}. Organized by ${EVENT.organizers.map((o) => o.name).join(" and ")}.`,
  keywords: [
    EVENT.titleUrdu,
    EVENT.titleEnglish,
    "Ba Hunar Ba Ikhtiyar",
    "Bantva Memon Jamat",
    "BMJ Karachi",
    "Rise N Shine Female Empowerment",
    "Women AI Masterclass",
    "Ms. Saba Vayani",
    "Free Masterclass for Women",
    "Learn AI Earn from Home",
    "Hoor Bai Hajiani Bantva Memon Community Hall",
  ],
  authors: EVENT.organizers.map((o) => ({ name: o.name })),
  creator: "Bantva Memon Jamat & Rise N Shine",
  publisher: "Bantva Memon Jamat & Rise N Shine",
  applicationName: EVENT.titleEnglish,
  openGraph: {
    title: `${EVENT.titleUrdu} — ${EVENT.titleEnglish} | ${EVENT.eventLabel}`,
    description: `${EVENT.mainHeading}: ${EVENT.supportingLine}. ${EVENT.dateFormatted} • ${EVENT.timeFormatted} at ${EVENT.venue}. Free entry for women.`,
    url: "/",
    siteName: EVENT.titleEnglish,
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${EVENT.titleEnglish} - ${EVENT.eventLabel}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT.titleUrdu} — ${EVENT.titleEnglish}`,
    description: `${EVENT.dateFormatted} • ${EVENT.timeFormatted} at ${EVENT.venue}. ${EVENT.supportingLine}.`,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${EVENT.titleEnglish} - ${EVENT.eventLabel}`,
    alternateName: EVENT.titleUrdu,
    description: `${EVENT.supportingLine}. Free onsite masterclass for women held at ${EVENT.venue}.`,
    startDate: EVENT.targetDateISO,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: EVENT.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
    },
    image: [`${EVENT.links.websiteUrl}${EVENT.assets.poster}`],
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
      availability: "https://schema.org/LimitedAvailability",
      validFrom: "2026-11-01T00:00:00+05:00",
    },
    performer: {
      "@type": "Person",
      name: EVENT.trainer.name,
      jobTitle: EVENT.trainer.role,
    },
    organizer: EVENT.organizers.map((o) => ({
      "@type": "Organization",
      name: o.name,
    })),
  };

  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#FFF9F0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;0,900;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
