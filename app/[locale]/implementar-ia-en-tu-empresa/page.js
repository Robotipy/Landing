import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { getSEOTags } from "@/libs/seo";
import { isPageLive } from "@/libs/schedule";
import config from "@/config";

export const revalidate = 3600;

const path = "/implementar-ia-en-tu-empresa";
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const contactHref = `/contact-us?${new URLSearchParams({
  servicio: "otro",
  origen: "implementar-ia",
  additionalInfo: "Quiero implementar inteligencia artificial en mi empresa y no sé por dónde partir.",
})}`;

const faqs = [
  {
    q: "Quiero usar inteligencia artificial en mi empresa. ¿Por dónde parto?",
    a: "Por un problema que se repite todos los días y que puedas medir: mensajes sin responder, facturas por digitar, videos que alguien revisa a mano. Elige uno, anota cuántas horas o casos son al mes y prueba con datos reales antes de comprar herramientas para toda la empresa.",
  },
  {
    q: "¿A quién contrato para implementar inteligencia artificial?",
    a: "Si ya sabes qué problema quieres resolver, a una empresa que construya y conecte la solución a tus sistemas. Si todavía no lo sabes, parte por un diagnóstico corto con alguien que después pueda implementarlo. Contratar a un especialista propio conviene cuando ya hay varios proyectos andando.",
  },
  {
    q: "¿Cuánto cuesta implementar IA en una empresa?",
    a: "Depende de lo que se construya. En Robotipy, automatizar un proceso cuesta en promedio USD 6.000, el análisis de video parte en USD 7 por hora de video y un software a medida parte en USD 10.000. Un agente de IA se cotiza según los sistemas que consulta y las conversaciones al mes. El diagnóstico inicial no se cobra.",
  },
  {
    q: "¿Tengo que cambiar mi ERP o mis sistemas?",
    a: "No. La solución se conecta a lo que ya usas por API cuando existe, y con un robot que opera la pantalla cuando no.",
  },
  {
    q: "¿Usan los datos de mi empresa para entrenar modelos?",
    a: "No. Trabajamos con servicios de IA de pago por API y con la exclusión de entrenamiento activada donde el proveedor la exige. Tu información se usa para responder y no para entrenar sus modelos.",
  },
];

const casos = [
  {
    rubro: "Proveedor de internet",
    detalle: (
      <>
        Recibe cerca de 2.000 mensajes al día en los días de más demanda. Un
        agente responde lo frecuente a toda hora y deriva el resto al equipo.{" "}
        <PageLink href="/casos-exito/telecomunicaciones">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Municipio",
    detalle: (
      <>
        Cuenta y clasifica vehículos y personas con el video de sus cámaras, con
        cerca de 3% de diferencia frente al conteo manual en cámara fija.{" "}
        <PageLink href="/casos-exito/sector-publico">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Minería del cobre",
    detalle: (
      <>
        Un robot saca los costos de SAP y un agente responde las preguntas de la
        gerencia sobre esos datos.{" "}
        <PageLink href="/blog/caso-exito-rpa-ia-mineria-costos">Ver el caso</PageLink>.
      </>
    ),
  },
];

const crumbs = [{ name: "Inicio", href: "/" }, { name: "Implementar IA en tu empresa" }];

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: "Implementar inteligencia artificial en tu empresa | Robotipy",
    description:
      "Empresa de inteligencia artificial en Chile y Argentina. Partimos por un problema concreto: responder clientes, leer documentos o analizar video, con precios a la vista.",
    canonicalUrlRelative: path,
  });
}

export default async function ImplementarIaPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!isPageLive(path)) notFound();

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      title="Implementar inteligencia artificial en tu empresa"
      primaryCta={{ href: contactHref, text: "Contar mi problema" }}
      ctaButton={{ href: contactHref, text: "Agendar diagnóstico" }}
      secondaryLink={{ href: "/success-cases", text: "Ver casos de éxito" }}
      intro={
        <>
          <p>
            No necesitas saber qué tecnología usar. Cuéntanos qué trabajo le
            quita tiempo a tu equipo y te decimos si la IA lo resuelve, cuánto
            costaría y qué haríamos primero.
          </p>
          <p>
            Construimos la solución y la conectamos a los sistemas que ya usas,
            en empresas de Chile y Argentina.
          </p>
        </>
      }
      sections={[
        {
          h2: "¿Cuál de estos problemas se parece al tuyo?",
          body: (
            <>
              <p>
                <strong>Nos escriben más clientes de los que podemos responder.</strong>{" "}
                Un <PageLink href="/chatbot">agente de IA</PageLink> contesta por
                WhatsApp con la información de tu empresa y pasa a una persona lo
                que no sabe.
              </p>
              <p>
                <strong>Digitamos facturas, pedidos o correos en el ERP.</strong>{" "}
                La IA lee el documento y un robot lo registra. Es{" "}
                <PageLink href="/rpa-administrado">
                  automatización que hacemos y mantenemos nosotros
                </PageLink>
                .
              </p>
              <p>
                <strong>Alguien mira cámaras o cuenta a mano.</strong> La{" "}
                <PageLink href="/vision-artificial">visión artificial</PageLink>{" "}
                cuenta personas y vehículos, mide filas o revisa el uso de casco,
                casi siempre con las cámaras que ya tienes.
              </p>
              <p>
                <strong>La gerencia espera días por un dato.</strong> Un agente
                responde preguntas sobre los reportes de tu ERP en lenguaje
                natural.
              </p>
              <p>
                <strong>Nos falta un sistema y lo suplimos con planillas.</strong>{" "}
                Ahí el camino es un{" "}
                <PageLink href="/desarrollo-software">software a medida</PageLink>
                , con IA solo donde aporta.
              </p>
            </>
          ),
        },
        {
          h2: "Cómo elegir el primer proyecto",
          body: (
            <>
              <p>Un buen primer proyecto cumple cuatro condiciones:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Ocurre todos los días o todas las semanas.</li>
                <li>Hoy se puede medir en horas, casos o plata.</li>
                <li>
                  Los datos existen: conversaciones, documentos, planillas o
                  video.
                </li>
                <li>
                  Un error se puede corregir. Los pagos y las decisiones
                  delicadas quedan con aprobación de una persona.
                </li>
              </ul>
              <p>
                Si dos ideas empatan, parte por la que depende de menos áreas. El{" "}
                <PageLink href="/evaluador-automatizacion">
                  evaluador de automatización
                </PageLink>{" "}
                te orienta con siete preguntas.
              </p>
            </>
          ),
        },
        {
          h2: "Cómo trabajamos",
          body: (
            <>
              <p>
                Partimos con una reunión de 30 minutos, sin costo. Si el caso
                tiene sentido, revisamos ejemplos reales y te entregamos alcance y
                precio por escrito.
              </p>
              <p>
                Un agente de IA toma típicamente de 2 a 4 semanas y un proceso
                automatizado, en torno a un mes. En visión artificial, el piloto
                sobre video grabado toma de 2 a 4 semanas y sirve para medir la
                precisión antes de invertir en equipos.
              </p>
            </>
          ),
        },
        {
          h2: "Cuándo no te conviene un proyecto",
          body: (
            <p>
              Si lo que buscas es que tu equipo escriba mejor o resuma documentos,
              basta con licencias de un asistente como ChatGPT o Claude y una{" "}
              <PageLink href="/capacitaciones">capacitación</PageLink>. Y si el
              problema ocurre pocas veces al mes, ordenar el proceso suele rendir
              más que automatizarlo.
            </p>
          ),
        },
      ]}
      casos={casos}
      casosNote="Casos descritos por industria para resguardar la confidencialidad de cada cliente."
      faqs={faqs}
      ctaTitle="Cuéntanos el problema, nosotros vemos la tecnología"
      ctaText="En 30 minutos te decimos si la IA sirve para tu caso, por dónde partirías y cuánto costaría."
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "Implementación de inteligencia artificial en empresas",
        serviceType: "Artificial Intelligence Implementation",
        area: ["Chile", "Argentina"],
        description:
          "Diagnóstico e implementación de inteligencia artificial en empresas: agentes de IA, lectura de documentos, visión artificial y software a medida.",
        crumbs,
        faqs,
      })}
    />
  );
}
