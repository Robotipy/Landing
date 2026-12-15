import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { getSEOTags } from "@/libs/seo";
import { isPageLive } from "@/libs/schedule";
import config from "@/config";

export const revalidate = 3600;

const path = "/desarrollo-software/chile";
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const faqs = [
  {
    q: "¿Qué tipo de software a medida desarrollan en Chile?",
    a: "Sistemas web internos, portales para clientes y proveedores, apps móviles, integraciones por API con ERP como SAP o Defontana y plataformas con IA, como el sistema que clasifica vehículos en videos de estudios de tránsito para una consultora de ingeniería vial.",
  },
  {
    q: "¿Cómo se define el precio y el plazo de un proyecto?",
    a: "En una fase de descubrimiento gratuita levantamos el alcance, los usuarios y las integraciones. Con eso entregamos un presupuesto detallado y un plan por sprints antes de que firmes nada.",
  },
  {
    q: "¿Quién es dueño del código fuente?",
    a: "Tu empresa. Al terminar el proyecto entregamos el código fuente y los derechos de propiedad intelectual del software que construimos.",
  },
  {
    q: "¿Con qué tecnologías trabajan?",
    a: "React y Next.js en el frontend, Node.js y Python (Django o FastAPI) en el backend, PostgreSQL o MongoDB como base de datos, React Native para apps móviles y despliegue en AWS o Google Cloud.",
  },
  {
    q: "¿Pueden combinar el software con RPA o IA?",
    a: "Sí, es lo que más nos piden. Cuando un sistema no tiene API usamos un robot de RPA como puente, y cuando hay documentos o correos sin formato fijo sumamos un agente de IA. Somos Platinum Partner de Rocketbot y tenemos más de 80 proyectos de automatización.",
  },
];

const casos = [
  {
    rubro: "Ingeniería vial",
    detalle: (
      <>
        Sistema con IA que clasifica los vehículos de cada video de estudio de
        tránsito según la tipología del Decreto 30 y entrega un reporte
        consolidado en Excel. La revisión pasó de días a horas.{" "}
        <PageLink href="/casos-exito/servicios-profesionales">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Minería del cobre",
    detalle: (
      <>
        RPA más un agente de IA que automatiza los reportes de costos y deja
        consultar los datos en lenguaje natural 24/7.{" "}
        <PageLink href="/blog/caso-exito-rpa-ia-mineria-costos">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Holding industrial y hotelería",
    detalle:
      "Integración de HubSpot con SAP para las notas de venta y estados de pago generados leyendo el sistema hotelero, sin digitar entre sistemas.",
  },
  {
    rubro: "Siderurgia",
    detalle: (
      <>
        Ciclo completo de órdenes de compra en SAP, de la lectura del documento
        a la creación del pedido, con cero errores de transcripción entre tres
        sistemas.{" "}
        <PageLink href="/blog/caso-exito-automatizacion-ordenes-sap-siderurgia">Ver el caso</PageLink>.
      </>
    ),
  },
];

const crumbs = [
  { name: "Inicio", href: "/" },
  { name: "Desarrollo de software", href: "/desarrollo-software" },
  { name: "Chile" },
];

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: "Desarrollo de software a medida en Chile | Robotipy",
    description:
      "Empresa de desarrollo de software a medida en Chile: sistemas web, portales, apps e integraciones con SAP y Defontana. Discovery gratis y el código es tuyo.",
    canonicalUrlRelative: path,
  });
}

export default async function DesarrolloSoftwareChilePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!isPageLive(path)) notFound();

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      kicker="Software a medida en Chile"
      title="Desarrollo de software a medida en Chile"
      intro={
        <>
          <p>
            Construimos el sistema que tu operación necesita cuando las planillas
            y los SaaS genéricos ya no alcanzan: sistemas web internos, portales
            para clientes y proveedores, apps móviles e integraciones con tu ERP.
          </p>
          <p>
            Robotipy es una consultora chilena de software y automatización con
            más de 80 proyectos en Chile y Argentina. Por eso diseñamos software
            que conversa con SAP, Defontana o el SII desde el día uno, y lo
            combinamos con RPA e IA cuando conviene.
          </p>
        </>
      }
      sections={[
        {
          h2: "Qué desarrollamos",
          body: (
            <>
              <p>
                <strong>Sistemas web internos</strong> que reemplazan planillas
                compartidas: aprobaciones, inventario, gestión de solicitudes o
                reportes de terreno.
              </p>
              <p>
                <strong>Portales para clientes y proveedores</strong> donde
                consultan estados, suben documentos y descargan facturas sin
                escribirle a tu equipo.
              </p>
              <p>
                <strong>Integraciones por API</strong> entre tu ERP, tu CRM y
                sistemas de terceros. Si tu ERP es el problema, revisa{" "}
                <PageLink href="/blog/como-automatizar-defontana">
                  qué cubre la API de Defontana
                </PageLink>{" "}
                o{" "}
                <PageLink href="/blog/que-procesos-de-sap-se-pueden-automatizar-con-rpa">
                  qué procesos de SAP se pueden automatizar
                </PageLink>
                .
              </p>
              <p>
                <strong>Plataformas con IA</strong>: visión artificial, agentes
                que leen documentos y asistentes que responden con los datos de
                tu empresa.
              </p>
            </>
          ),
        },
        {
          h2: "Cómo trabajamos",
          body: (
            <>
              <p>
                El proyecto avanza en cinco fases: descubrimiento, diseño UX/UI,
                desarrollo ágil por sprints, pruebas y QA, y despliegue con
                soporte. El descubrimiento es gratuito y termina con un
                presupuesto detallado y un plan de sprints.
              </p>
              <p>
                Cada sprint termina con algo que tu equipo puede probar. Así ves
                avance real durante el proyecto y puedes cambiar prioridades sin
                renegociar todo el alcance.
              </p>
              <p>
                Al cierre te entregamos el código fuente, la documentación y los
                derechos de propiedad intelectual.
              </p>
            </>
          ),
        },
        {
          h2: "Software a medida, RPA o ambos",
          body: (
            <p>
              No todo proceso necesita un sistema nuevo. Si el problema es
              copiar datos entre sistemas que ya funcionan, un robot sale más
              rápido y más barato. Lo explicamos con ejemplos en{" "}
              <PageLink href="/blog/rpa-vs-desarrollo-a-medida">
                RPA o desarrollo a medida
              </PageLink>
              . En el diagnóstico te decimos cuál conviene, aunque la respuesta
              sea el proyecto más chico.
            </p>
          ),
        },
      ]}
      casos={casos}
      casosNote="Casos descritos por industria para resguardar la confidencialidad de cada cliente."
      faqs={faqs}
      ctaTitle="¿Tienes un sistema que construir o integrar?"
      ctaText="Agenda un diagnóstico de 30 minutos. Revisamos tu caso y te decimos si conviene software a medida, RPA o una combinación."
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "Desarrollo de software a medida en Chile",
        serviceType: "Custom Software Development",
        area: ["Chile"],
        description:
          "Desarrollo de software a medida en Chile: sistemas web, portales, apps móviles e integraciones con ERP, con RPA e IA cuando conviene.",
        crumbs,
        faqs,
      })}
    />
  );
}
