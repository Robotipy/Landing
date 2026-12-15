import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { getSEOTags } from "@/libs/seo";
import { isPageLive } from "@/libs/schedule";
import config from "@/config";

export const revalidate = 3600;

const path = "/desarrollo-software/argentina";
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const faqs = [
  {
    q: "¿Qué tipo de software desarrollan en Argentina?",
    a: "Sistemas de gestión a medida, implementaciones de Odoo adaptadas a la operación (facturación, logística, consignación, stock por lotes), intranets y extranets, portales para clientes y proveedores e integraciones por API con ERP como Finnegans.",
  },
  {
    q: "¿El software se integra con ARCA?",
    a: "Sí. En proyectos de facturación integramos el sistema con ARCA (ex AFIP), por ejemplo en una intranet y extranet en Odoo 18 para una empresa industrial argentina.",
  },
  {
    q: "¿Cómo se define el precio y el plazo?",
    a: "En una fase de descubrimiento gratuita levantamos procesos, usuarios e integraciones, y entregamos un presupuesto detallado con un plan por sprints. Como referencia, una intranet y extranet en Odoo se planificó en cuatro meses.",
  },
  {
    q: "¿Trabajan de forma remota desde Chile?",
    a: "Trabajamos con equipos en Chile y Argentina, en la zona horaria de tu empresa, con reuniones de avance al cierre de cada sprint.",
  },
  {
    q: "¿Quién es dueño del código?",
    a: "Tu empresa. Al cierre entregamos el código fuente, la documentación y los derechos de propiedad intelectual de lo que construimos.",
  },
];

const casos = [
  {
    rubro: "Industria",
    detalle:
      "Intranet y extranet en Odoo 18 con facturación, logística, integración con ARCA y migración de la base de datos de SQL a PostgreSQL. Proyecto planificado en cuatro meses por sprints.",
  },
  {
    rubro: "Agropecuaria",
    detalle:
      "Implementación de Odoo adaptada a la operación: consignación, facturación y stock por lotes.",
  },
  {
    rubro: "Agroindustria",
    detalle: (
      <>
        Conciliación automática de los movimientos de varios bancos argentinos
        contra Finnegans: de 2 horas a 5 minutos.{" "}
        <PageLink href="/casos-exito/agricola">Ver casos agrícolas</PageLink>.
      </>
    ),
  },
];

const crumbs = [
  { name: "Inicio", href: "/" },
  { name: "Desarrollo de software", href: "/desarrollo-software" },
  { name: "Argentina" },
];

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: "Consultora de software en Argentina: desarrollo a medida | Robotipy",
    description:
      "Consultora de software a medida en Argentina: sistemas de gestión, Odoo adaptado, intranets e integraciones con ARCA y Finnegans. Discovery gratis.",
    canonicalUrlRelative: path,
  });
}

export default async function DesarrolloSoftwareArgentinaPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!isPageLive(path)) notFound();

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      kicker="Software a medida en Argentina"
      title="Desarrollo de software a medida en Argentina"
      intro={
        <>
          <p>
            Desarrollamos sistemas de gestión, intranets, portales e
            integraciones para empresas argentinas que crecieron más rápido que
            sus planillas. Cuando un ERP estándar sirve, lo adaptamos; cuando no,
            construimos lo que falta.
          </p>
          <p>
            Robotipy es una consultora de software y automatización con equipos en
            Chile y Argentina y más de 80 proyectos. Conocemos los sistemas que
            usa tu empresa: Finnegans, ARCA, los portales de bancos argentinos y
            Odoo.
          </p>
        </>
      }
      sections={[
        {
          h2: "Qué desarrollamos",
          body: (
            <>
              <p>
                <strong>Sistemas de gestión a medida</strong> para procesos que
                ningún paquete cubre bien: consignación, trazabilidad por lotes,
                pedidos a distribuidores o reportes de terreno.
              </p>
              <p>
                <strong>Odoo adaptado a tu operación</strong>: módulos de
                facturación, logística y stock configurados y extendidos, con
                migración de datos desde tu sistema anterior.
              </p>
              <p>
                <strong>Intranets y extranets</strong> para que clientes y
                proveedores consulten pedidos, facturas y documentos sin pasar
                por tu equipo.
              </p>
              <p>
                <strong>Integraciones por API</strong> con Finnegans, ARCA y otros
                sistemas. Si el ERP no tiene API, usamos un robot como puente,
                como explicamos en{" "}
                <PageLink href="/blog/como-integrar-rpa-con-tu-erp-sap-finnegans-y-otros">
                  cómo integrar RPA con tu ERP
                </PageLink>
                .
              </p>
            </>
          ),
        },
        {
          h2: "Cómo trabajamos",
          body: (
            <>
              <p>
                Descubrimiento, diseño UX/UI, desarrollo por sprints, pruebas y
                QA, y despliegue con soporte. El descubrimiento es gratuito y
                termina con un presupuesto y un plan de sprints.
              </p>
              <p>
                Cada sprint entrega algo que tu equipo prueba con datos reales,
                así detectas a tiempo lo que no calza con la operación.
              </p>
            </>
          ),
        },
        {
          h2: "¿Software a medida o automatización?",
          body: (
            <p>
              Si tus sistemas funcionan y el problema es mover datos entre ellos,
              un robot puede resolverlo en semanas. Lo comparamos en{" "}
              <PageLink href="/blog/rpa-vs-desarrollo-a-medida">
                RPA o desarrollo a medida
              </PageLink>
              . Para proyectos en Chile, revisa{" "}
              <PageLink href="/desarrollo-software/chile">
                desarrollo de software en Chile
              </PageLink>
              .
            </p>
          ),
        },
      ]}
      casos={casos}
      casosNote="Casos descritos por industria para resguardar la confidencialidad de cada cliente."
      faqs={faqs}
      ctaTitle="¿Tu empresa en Argentina necesita un sistema propio?"
      ctaText="Agenda un diagnóstico de 30 minutos y te decimos si conviene adaptar un ERP, construir a medida o automatizar."
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "Desarrollo de software a medida en Argentina",
        serviceType: "Custom Software Development",
        area: ["Argentina"],
        description:
          "Desarrollo de software a medida en Argentina: sistemas de gestión, Odoo adaptado, intranets e integraciones con ARCA y Finnegans.",
        crumbs,
        faqs,
      })}
    />
  );
}
