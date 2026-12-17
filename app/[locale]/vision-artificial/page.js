import { setRequestLocale } from "next-intl/server";
import VisionPage from "./VisionPage";
import { content } from "./content";
import { liveVisionGuides } from "./guides";

export const revalidate = 3600;

export default async function VisionArtificialPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = content.es;
  return <VisionPage c={{ ...c, related: [...liveVisionGuides(), ...c.related] }} />;
}
