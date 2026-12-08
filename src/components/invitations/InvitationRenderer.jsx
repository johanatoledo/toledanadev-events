
import EternalLove from "@/themes/eternal-love/EternalLove";
import { notFound } from "next/navigation";

const themeRegistry = new Map([
  ["eternal-love", EternalLove],
]);

export default function InvitationRenderer({ event }) {
  const ThemeComponent = themeRegistry.get(event.theme);

  if (!ThemeComponent) {
    notFound();
  }

  return <ThemeComponent event={event} />;
}
