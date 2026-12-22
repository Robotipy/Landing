import { getSEOTags } from "@/libs/seo";
import config from "@/config";

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: `Agentes de IA para empresas: WhatsApp, ERP y CRM | ${config.appName}`,
    description:
      "Creamos agentes de IA que atienden por WhatsApp, consultan tu ERP o CRM y derivan a una persona cuando corresponde. Para empresas en Chile y Argentina.",
    canonicalUrlRelative: "/chatbot",
  });
}

export default function Layout({ children }) {
  return <>{children}</>;
}
