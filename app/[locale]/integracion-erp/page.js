import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { getSEOTags } from "@/libs/seo";
import { isPageLive } from "@/libs/schedule";
import config from "@/config";

export const revalidate = 3600;

const path = "/integracion-erp";
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const faqs = [
  {
    q: "¿Qué ERP integran?",
    a: "SAP, Defontana, Finnegans, Softland y Odoo, entre otros, con CRM como HubSpot, sistemas de bodega (WMS) y de transporte (TMS), portales bancarios y de couriers, el SII o ARCA y sistemas propios de tu empresa.",
  },
  {
    q: "¿Qué pasa si mi ERP no tiene API o no tengo acceso a ella?",
    a: "Usamos un robot de RPA que opera el ERP por su interfaz, igual que una persona, y lo reemplazamos por la API cuando el proveedor habilita el acceso. Así no detienes el proyecto esperando al fabricante.",
  },
  {
    q: "¿Defontana tiene API?",
    a: "Sí. Defontana publica una API REST con autenticación por token JWT que cubre contabilidad, ventas, compras, inventario y pedidos, entre otros módulos. El acceso se pide al área de Postventa de Defontana, módulo por módulo.",
  },
  {
    q: "¿Cómo se define el precio de una integración?",
    a: "Depende de cuántos sistemas, qué datos y qué volumen. En una fase de descubrimiento gratuita revisamos las APIs disponibles y te entregamos un presupuesto detallado antes de empezar.",
  },
  {
    q: "¿Quién mantiene la integración cuando cambia el ERP?",
    a: "Ofrecemos soporte y mantenimiento posterior, con monitoreo de las ejecuciones y alertas cuando una API o una pantalla cambia. También te entregamos el código y la documentación para que tu equipo pueda mantenerla.",
  },
];

const casos = [
  {
    rubro: "Holding industrial y hotelería",
    detalle:
      "HubSpot integrado con SAP para generar las notas de venta, sin digitar el mismo pedido dos veces.",
  },
  {
    rubro: "Vitivinícola exportadora",
    detalle: (
      <>
        Lectura de los TXT del SII para actualizar SAP y emitir un reporte cada
        30 minutos.{" "}
        <PageLink href="/blog/caso-exito-cartolas-factoring-vitivinicola">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Siderurgia",
    detalle: (
      <>
        Órdenes de compra que pasan del documento a SAP con cero errores de
        transcripción entre tres sistemas.{" "}
        <PageLink href="/blog/caso-exito-automatizacion-ordenes-sap-siderurgia">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Agroindustria",
    detalle:
      "Movimientos de varios bancos argentinos conciliados automáticamente contra Finnegans: de 2 horas a 5 minutos.",
  },
];

const crumbs = [
  { name: "Inicio", href: "/" },
  { name: "Desarrollo de software", href: "/desarrollo-software" },
  { name: "Integración de ERP" },
];

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: "Integración de ERP por API: SAP, Defontana, Finnegans | Robotipy",
    description:
      "Integramos tu ERP con CRM, WMS, TMS, bancos, SII o ARCA por API, y con RPA cuando no hay API. SAP, Defontana, Finnegans, Softland y Odoo. Discovery gratis.",
    canonicalUrlRelative: path,
  });
}

export default async function IntegracionErpPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!isPageLive(path)) notFound();

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      kicker="Integración de sistemas"
      title="Integración de ERP por API con tus otros sistemas"
      intro={
        <>
          <p>
            Tu ERP guarda la verdad contable, pero los pedidos llegan por el
            CRM, los pagos por el banco y los documentos por el SII o ARCA. Si
            alguien copia datos entre esos sistemas, hay una integración
            pendiente.
          </p>
          <p>
            Conectamos SAP, Defontana, Finnegans, Softland y Odoo con el resto
            de tu operación: por API cuando existe y con un robot de RPA cuando
            no. Robotipy es Platinum Partner de Rocketbot y tiene más de 80
            proyectos de automatización e integración en Chile y Argentina.
          </p>
        </>
      }
      sections={[
        {
          h2: "Qué integramos",
          body: (
            <>
              <p>
                <strong>ERP con CRM</strong>: pedidos y notas de venta que nacen
                en el CRM y llegan al ERP sin redigitar.
              </p>
              <p>
                <strong>ERP con bancos</strong>: cartolas y movimientos que se
                concilian solos. Lo detallamos en{" "}
                <PageLink href="/blog/como-automatizar-la-conciliacion-bancaria">
                  cómo automatizar la conciliación bancaria
                </PageLink>
                .
              </p>
              <p>
                <strong>ERP con el SII o ARCA</strong>: documentos tributarios que
                se leen y se registran en el sistema contable.
              </p>
              <p>
                <strong>ERP con WMS y TMS</strong>: pedidos, stock y despachos que
                viajan entre el ERP, el sistema de bodega y el de transporte o los
                portales de los couriers. En un caso de logística, un robot genera
                las etiquetas de envío en los portales de los couriers a partir de
                los pedidos; lo contamos en{" "}
                <PageLink href="/blog/caso-exito-logistica">
                  logística y retail: 3 robots, cero errores
                </PageLink>
                .
              </p>
              <p>
                <strong>ERP con sistemas propios</strong>: portales, apps y bases
                de datos internas que necesitan precios, stock o estados en
                tiempo real.
              </p>
            </>
          ),
        },
        {
          h2: "API, RPA o ambos",
          body: (
            <>
              <p>
                Una API es la vía más estable, pero no siempre está disponible:
                algunos fabricantes la cobran aparte, la habilitan módulo por
                módulo o no cubren el proceso que necesitas. Por ejemplo,{" "}
                <PageLink href="/blog/como-automatizar-defontana">
                  la API de Defontana
                </PageLink>{" "}
                cubre ventas, compras e inventario, pero no publica servicios de
                conciliación bancaria. Los pasos, los errores típicos y qué hacer
                si tu ERP no tiene API están en{" "}
                <PageLink href="/blog/como-integrar-tu-erp-por-api">
                  cómo integrar tu ERP por API
                </PageLink>
                .
              </p>
              <p>
                Cuando la API no alcanza, un robot opera el ERP por su interfaz
                y la integración funciona desde la primera semana. Revisa{" "}
                <PageLink href="/blog/como-integrar-rpa-con-tu-erp-sap-finnegans-y-otros">
                  cómo integrar RPA con tu ERP
                </PageLink>{" "}
                y{" "}
                <PageLink href="/blog/que-procesos-de-sap-se-pueden-automatizar-con-rpa">
                  qué procesos de SAP se pueden automatizar
                </PageLink>
                .
              </p>
            </>
          ),
        },
        {
          h2: "Cómo trabajamos",
          body: (
            <p>
              Mapeamos los sistemas y los datos que se mueven entre ellos,
              revisamos qué APIs están disponibles y te entregamos un plan con
              lo que va por API y lo que va por robot. Después desarrollamos,
              probamos con datos reales y dejamos monitoreo y alertas. Si además
              necesitas un sistema nuevo, revisa{" "}
              <PageLink href="/desarrollo-software/chile">
                desarrollo de software a medida en Chile
              </PageLink>
              .
            </p>
          ),
        },
      ]}
      casos={casos}
      casosNote="Casos descritos por industria para resguardar la confidencialidad de cada cliente."
      faqs={faqs}
      ctaTitle="¿Quieres dejar de copiar datos entre sistemas?"
      ctaText="Agenda un diagnóstico de 30 minutos: revisamos tu ERP y te decimos qué se puede integrar por API y qué por robot."
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "Integración de ERP por API y RPA",
        serviceType: "ERP Integration",
        area: ["Chile", "Argentina"],
        description:
          "Integración de ERP (SAP, Defontana, Finnegans, Softland, Odoo) con CRM, WMS, TMS, bancos, SII, ARCA y sistemas propios, por API o con RPA.",
        crumbs,
        faqs,
      })}
    />
  );
}
