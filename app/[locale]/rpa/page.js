import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { getSEOTags } from "@/libs/seo";
import { isPageLive } from "@/libs/schedule";
import HeroRPA from "./components/HeroRPA";
import WhatIsRpa from "./components/WhatIsRpa";
import RelatedReading from "@/components/RelatedReading";
import FaqSection from "@/components/FaqSection";

// Revalida cada hora para que el enlace a la página programada de Chile
// aparezca el día que se publica.
export const revalidate = 3600;

const scheduledRpaLinks = [
  {
    href: "/automatizacion-de-procesos",
    title: "Automatización de procesos en Chile",
    description:
      "Qué procesos automatizamos, cuánto cuesta y casos de empresas chilenas.",
  },
];

// El blog solo existe en español.
const esRpaLinks = [
  {
    href: "/rpa-administrado",
    title: "Hacemos y mantenemos tus robots",
    description:
      "Para empresas sin equipo propio: construcción, monitoreo y ajustes, con lo que se paga una vez y lo que se paga al mes.",
  },
  {
    href: "/blog/rocketbot-vs-uipath",
    title: "Rocketbot vs UiPath: cuál elegir",
    description:
      "Comparativa de precios, soporte y alcance, con alternativas a UiPath y cuándo conviene cada una.",
  },
  {
    href: "/blog/automatizar-procesos-con-ia-n8n-rpa-o-a-medida",
    title: "Automatizar procesos con IA: n8n, Make, RPA o a medida",
    description:
      "Cuándo basta un flujo en n8n o Make, cuándo necesitas un robot RPA y cuándo conviene desarrollar.",
  },
];

const rpaRelatedLinks = [
  {
    href: "/evaluador-automatizacion",
    title: "Evaluador de automatización",
    description:
      "Responde 7 preguntas y descubre si tu proceso se puede automatizar y con qué tecnología.",
  },
  {
    href: "/blog/rpa-con-peras-y-manzanas",
    title: "RPA con peras y manzanas: qué es y cómo funciona",
    description:
      "Guía completa con ejemplos por industria, costos reales, ROI esperado y los pasos para implementar RPA en tu empresa.",
  },
  {
    href: "/roi-calculator",
    title: "Calculadora ROI RPA",
    description:
      "Estima ahorros anuales, payback y VPN de tu proyecto de automatización con licencias Rocketbot.",
  },
];

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.pages.rpa" });
  return getSEOTags({
    locale,
    title: t("title"),
    description: t("description"),
    canonicalUrlRelative: "/rpa",
  });
}

export default async function Rpa({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  // Preguntas que Google ya muestra para la página (incluidas las de
  // asistentes de IA en inglés sobre orquestación y tamaño de empresa).
  const tFaq = await getTranslations({ locale, namespace: "rpa.faq" });
  const faqs = tFaq.raw("items");
  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      <main id="main-content">
        <HeroRPA />
        <WhatIsRpa />
        <FaqSection faqs={faqs} title={tFaq("title")} />
        <RelatedReading
          title="Aprende más sobre RPA"
          links={[
            ...scheduledRpaLinks.filter((l) => locale === "es" && isPageLive(l.href)),
            ...(locale === "es" ? esRpaLinks : []),
            ...rpaRelatedLinks,
          ]}
        />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
