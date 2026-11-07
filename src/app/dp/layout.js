import { EVENT } from "@/config/event";

export const metadata = {
  title: `Generate Attendee DP | ${EVENT.titleEnglish}`,
  description: `Create and download your customized attendee display picture for ${EVENT.titleEnglish} (${EVENT.titleUrdu}). Show your support for women's AI empowerment!`,
};

export default function DPLayout({ children }) {
  return children;
}
