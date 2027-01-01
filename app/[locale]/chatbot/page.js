import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { chatbotFaqs } from "@/libs/faqs";
import PostLink from "../blog/_assets/components/PostLink";
import config from "@/config";
import melonDemo from "@/public/home-assets/melon-demo.jpg";

// La metadata vive en ./layout.js. La página existe solo en español: el
// middleware redirige /en y /pt.
const path = "/chatbot";

// Revalida para activar el enlace a la guía de precios el día que se publica.
export const revalidate = 3600;
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const contactHref = `/contact-us?${new URLSearchParams({
  servicio: "chatbot",
  origen: "agentes-ia",
  additionalInfo: "Me interesa un agente de IA para mi empresa.",
})}`;

const casos = [
  {
    rubro: "Proveedor de internet",
    detalle: (
      <>
        El equipo recibe cerca de 2.000 mensajes al día por WhatsApp y otros
        canales en los días de más demanda. Cada conversación queda como un
        ticket, el agente responde lo frecuente a toda hora y deriva el resto al
        equipo. <PageLink href="/casos-exito/telecomunicaciones">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Minería del cobre",
    detalle: (
      <>
        Un robot extrae los costos de SAP y un agente responde preguntas de la
        gerencia sobre esos datos, como cuánto se lleva gastado en un área este
        mes.{" "}
        <PageLink href="/blog/caso-exito-rpa-ia-mineria-costos">Ver el caso</PageLink>.
      </>
    ),
  },
];

const crumbs = [{ name: "Inicio", href: "/" }, { name: "Agentes de IA" }];

export default async function AgentesIaPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      title="Agentes de IA para empresas"
      intro={
        <>
          <p>
            Un agente de IA atiende a tus clientes por WhatsApp, responde
            preguntas de tu equipo sobre el ERP o el CRM y le pasa la
            conversación a una persona cuando corresponde. Lo construimos con la
            información y las reglas de tu empresa.
          </p>
          <p>
            Si recibes más mensajes de los que tu equipo alcanza a responder, o
            tus clientes preguntan por pedidos, stock o deudas que están en tu
            sistema, lo diseñamos, lo conectamos y lo mantenemos por ti.
            Trabajamos con empresas de Chile y Argentina, desde el primer piloto
            hasta la operación diaria.
          </p>
        </>
      }
      primaryCta={{ href: contactHref, text: "Cotizar un agente" }}
      secondaryLink={{ href: "/casos-exito/telecomunicaciones", text: "Ver un caso en producción" }}
      sections={[
        {
          h2: "Atención al cliente por WhatsApp",
          body: (
            <>
              <p>
                El agente lee el mensaje, busca la respuesta en tus documentos o
                en tus sistemas y contesta en segundos. Si no tiene la
                información o el caso es delicado, lo deriva con la conversación
                completa para que el cliente no parta de cero.
              </p>
              <Image
                src={melonDemo}
                alt="Demostración con datos ficticios: un cliente escribe por WhatsApp que no tiene internet, el agente consulta el estado del servicio y responde con la hora de reposición"
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full rounded-xl"
              />
              <p>
                Para esto implementamos Melon Help, la plataforma de atención de
                la que somos partner. Reúne WhatsApp, correo y Slack en una
                bandeja donde trabajan el agente y tu equipo. La imagen es una
                demostración con datos ficticios.
              </p>
            </>
          ),
        },
        {
          h2: "Consultas internas a tu ERP y tu CRM",
          body: (
            <p>
              Tu equipo pregunta en lenguaje natural por el stock de un producto,
              el estado de un pedido o el gasto de un área, y el agente lo busca
              en el sistema con los permisos que le diste. Ya hemos
              automatizado procesos sobre SAP, Finnegans, Defontana y AS400, y
              esa experiencia es la que usamos para conectar el agente. Cuando
              el ERP no tiene una API disponible, un robot saca los datos y el
              agente trabaja sobre ellos. Lo explicamos en{" "}
              <PageLink href="/blog/agentes-de-ia-y-rpa-como-se-combinan">
                cómo se combinan los agentes de IA y RPA
              </PageLink>
              .
            </p>
          ),
        },
        {
          h2: "Pedidos que llegan por WhatsApp, correo o PDF",
          body: (
            <>
              <p>
                Si tus clientes mandan pedidos por mensaje y alguien los digita en
                el ERP, el agente puede leerlos, buscar el código de cada producto,
                revisar precio y stock, y dejar la nota de venta lista para
                aprobar. Las líneas dudosas pasan a un vendedor.
              </p>
              <p>
                En un grupo siderúrgico, un robot lee las órdenes de compra en PDF
                y crea los pedidos en SAP.{" "}
                <PageLink href="/blog/caso-exito-automatizacion-ordenes-sap-siderurgia">
                  Ver el caso
                </PageLink>
                . Comparamos productos listos y desarrollo propio en{" "}
                <PostLink slug="automatizar-pedidos-por-whatsapp-al-erp">
                  cómo automatizar pedidos por WhatsApp y correo
                </PostLink>
                .
              </p>
            </>
          ),
        },
        {
          h2: "Qué decide el agente y qué decide una persona",
          body: (
            <>
              <p>
                Antes de partir definimos contigo qué puede consultar, qué
                acciones puede hacer solo y cuáles necesitan aprobación. Los
                pagos, las anulaciones y los reclamos graves suelen quedar en
                manos de tu equipo.
              </p>
              <p>
                Los procedimientos que siempre van en el mismo orden, como
                identificar a un cliente o tomar los datos de un reclamo, se
                arman como un flujo de pasos fijos y se prueban con mensajes de
                ejemplo antes de publicarlos.
              </p>
            </>
          ),
        },
        {
          h2: "Cuánto cuesta un agente de IA",
          body: (
            <>
              <p>El presupuesto depende de cuatro cosas:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Cuántos sistemas consulta. Responder con documentos es más
                  simple que leer un ERP en línea.
                </li>
                <li>
                  Si solo informa o además ejecuta acciones, como crear un
                  pedido o cambiar un estado.
                </li>
                <li>
                  Cuántas conversaciones atiende al mes, porque el uso del modelo
                  de IA y los mensajes de WhatsApp se pagan por consumo.
                </li>
                <li>
                  Quién mantiene al día la información y revisa las respuestas
                  después de publicarlo.
                </li>
              </ul>
              <p>
                El diagnóstico inicial no se cobra, y la propuesta separa la
                construcción, la plataforma y el consumo mensual para que puedas
                comparar. Si además hay que construir un sistema nuevo, esos
                proyectos de{" "}
                <PageLink href="/desarrollo-software">software a medida</PageLink>{" "}
                parten en USD 10.000.
              </p>
              <p>
                Reunimos precios publicados en Chile y Argentina en{" "}
                <PostLink slug="cuanto-cuesta-un-agente-de-ia">
                  cuánto cuesta un agente de IA
                </PostLink>
                .
              </p>
              <p>
                Si todavía comparas alternativas para WhatsApp, revisa{" "}
                <PostLink slug="agente-de-ia-para-whatsapp-business">
                  el agente de Meta, una plataforma, n8n o un agente a medida
                </PostLink>
                .
              </p>
              <p>
                Y si tu ERP es SAP, lee antes{" "}
                <PostLink slug="agente-de-ia-para-sap">
                  qué permite SAP y cuatro formas de tener un agente de IA
                </PostLink>
                .
              </p>
              <p>
                Para preparar ofertas al Estado, comparamos software, agente
                propio y reglas de ChileCompra en{" "}
                <PostLink slug="ia-para-licitaciones-mercado-publico">
                  IA para licitaciones en Mercado Público
                </PostLink>
                .
              </p>
            </>
          ),
        },
        {
          h2: "Cuándo no conviene",
          body: (
            <p>
              Si recibes pocas consultas al mes o tus respuestas no están
              escritas en ninguna parte, conviene ordenar eso primero. Y si la
              tarea sigue siempre las mismas reglas con datos estructurados, un{" "}
              <PageLink href="/rpa">robot de RPA</PageLink> es más barato y
              predecible. Para comparar alternativas, revisa{" "}
              <PageLink href="/blog/automatizar-procesos-con-ia-n8n-rpa-o-a-medida">
                IA, n8n, RPA o a medida
              </PageLink>
              .
            </p>
          ),
        },
      ]}
      casos={casos}
      faqs={chatbotFaqs}
      ctaTitle="Cuéntanos qué quieres que resuelva"
      ctaText="En 30 minutos revisamos tus consultas más frecuentes y tus sistemas, y te decimos si un agente te sirve y por dónde partir."
      ctaButton={{ href: contactHref, text: "Agendar diagnóstico" }}
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "Agentes de IA para empresas",
        serviceType: "AI Agent Development",
        area: ["Chile", "Argentina"],
        description:
          "Desarrollo e implementación de agentes de IA para atención por WhatsApp y consultas internas al ERP y CRM, con derivación a personas.",
        crumbs,
        faqs: chatbotFaqs,
      })}
    />
  );
}
