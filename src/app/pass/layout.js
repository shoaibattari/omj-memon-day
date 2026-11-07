import { EVENT } from "@/config/event";

export const metadata = {
  title: `Get Entry Pass | ${EVENT.titleEnglish}`,
  description: `Generate your official attendee entry pass for ${EVENT.titleEnglish} (${EVENT.titleUrdu}) on Sunday, 15 November 2026 at Hoor Bai Hajiani Bantva Memon Community Hall.`,
};

export default function PassLayout({ children }) {
  return children;
}
