import { getSEOTags } from "@/libs/seo";
import config from "@/config";

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: `Empresa de agentes de IA y chatbots para WhatsApp y ERP | ${config.appName}`,
    description:
      "Creamos agentes de IA para empresas de Chile y Argentina: responden a tus clientes por WhatsApp con datos de tu ERP o CRM y pasan a una persona cuando corresponde.",
    canonicalUrlRelative: "/chatbot",
  });
}

export default function Layout({ children }) {
  return <>{children}</>;
}
