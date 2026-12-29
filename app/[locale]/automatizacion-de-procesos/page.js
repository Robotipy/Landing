import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { getSEOTags } from "@/libs/seo";
import { isPageLive } from "@/libs/schedule";
import config from "@/config";

export const revalidate = 3600;

const path = "/automatizacion-de-procesos";
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const faqs = [
  {
    q: "¿En qué se diferencian de una agencia de automatización con IA?",
    a: "Muchas agencias arman flujos de ventas y WhatsApp con herramientas como n8n o Make. Nosotros automatizamos procesos internos de finanzas, compras y operaciones que pasan por un ERP, un banco o un sistema antiguo, y usamos IA donde hay que leer documentos o interpretar texto. Si lo tuyo se resuelve con un flujo simple, te lo decimos.",
  },
  {
    q: "¿Cuánto cuesta automatizar un proceso?",
    a: "El desarrollo de un proyecto RPA en Robotipy cuesta en promedio USD 6.000 (2026) e incluye un mes de trabajo, un mes de marcha blanca y 2 meses de garantía. La licencia de Rocketbot, de USD 2.640, solo se cobra si tu empresa no tiene una, y el soporte mensual es opcional desde USD 300.",
  },
  {
    q: "¿Hay que cambiar el ERP o los sistemas que ya usamos?",
    a: "No. El robot trabaja sobre los sistemas que ya tienes, como SAP, Defontana, Excel, el correo o el portal del banco, por API cuando existe y por pantalla cuando no.",
  },
  {
    q: "¿Trabajan con empresas medianas o solo con grandes?",
    a: "Con ambas. Lo que decide si conviene es el volumen y la repetición del proceso, más que el tamaño de la empresa. Si la tarea toma pocas horas al mes, te lo decimos antes de cotizar.",
  },
  {
    q: "¿Automatizan máquinas o líneas de producción?",
    a: "No hacemos automatización industrial con PLC ni control de máquinas. Automatizamos procesos administrativos y operativos que pasan por sistemas, documentos y cámaras: facturas, conciliaciones, órdenes de compra, reportes o conteos a partir de video.",
  },
];

const casos = [
  {
    rubro: "Arriendo de maquinaria y vehículos",
    detalle:
      "Carga de repuestos al maestro de materiales: 15 a 20 solicitudes al día que tomaban de 6 a 8 horas manuales, más robots de órdenes de compra e impuestos. En producción.",
  },
  {
    rubro: "Renta de vehículos",
    detalle:
      "Un robot bloquea ventas de sucursales en un sistema antiguo, cuatro veces al día y sobre 34 sucursales. En producción.",
  },
  {
    rubro: "Vitivinícola exportadora",
    detalle: (
      <>
        Descarga y carga de cartolas de varias cuentas y monedas, y registro del
        factoring en SAP. El proceso diario bajó de horas a minutos.{" "}
        <PageLink href="/blog/caso-exito-cartolas-factoring-vitivinicola">Ver el caso</PageLink>.
      </>
    ),
  },
  {
    rubro: "Minería del cobre",
    detalle: (
      <>
        Reportes de costos automáticos y un agente de IA que responde consultas
        sobre esos datos en lenguaje natural.{" "}
        <PageLink href="/blog/caso-exito-rpa-ia-mineria-costos">Ver el caso</PageLink>.
      </>
    ),
  },
];

const crumbs = [
  { name: "Inicio", href: "/" },
  { name: "Automatización RPA", href: "/rpa" },
  { name: "Automatización de procesos en Chile" },
];

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: "Automatización de procesos con IA y RPA en Chile | Robotipy",
    description:
      "Empresa de automatización con IA y RPA en Chile para finanzas, compras y operaciones, sobre SAP, Defontana y bancos. USD 6.000 en promedio, en torno a un mes.",
    canonicalUrlRelative: path,
  });
}

export default async function AutomatizacionDeProcesosPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!isPageLive(path)) notFound();

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      kicker="Automatización de procesos en Chile"
      title="Automatización de procesos para empresas en Chile"
      secondaryLink={{ href: "/success-cases", text: "Ver casos de éxito" }}
      intro={
        <>
          <p>
            Tomamos el trabajo repetitivo que tu equipo hace entre sistemas, como
            copiar facturas, conciliar cuentas, crear órdenes o armar reportes, y
            lo dejamos funcionando solo, con aviso cuando algo necesita una
            decisión humana.
          </p>
          <p>
            Robotipy es una consultora chilena de automatización y software con
            más de 80 proyectos en Chile y Argentina. Somos Platinum Partner de
            Rocketbot y combinamos RPA, agentes de IA e integraciones según lo que
            pida el proceso.
          </p>
        </>
      }
      sections={[
        {
          h2: "Qué procesos automatizamos",
          body: (
            <>
              <p>
                <strong>Finanzas y contabilidad:</strong>{" "}
                <PageLink href="/blog/como-automatizar-la-conciliacion-bancaria">
                  conciliación bancaria y de tarjetas
                </PageLink>
                ,{" "}
                <PageLink href="/blog/como-automatizar-cuentas-por-pagar-y-carga-de-facturas">
                  cuentas por pagar y carga de facturas
                </PageLink>{" "}
                y{" "}
                <PageLink href="/blog/como-automatizar-el-cierre-contable-mensual">
                  cierre contable
                </PageLink>
                .
              </p>
              <p>
                <strong>Compras y abastecimiento:</strong> órdenes de compra,
                maestro de materiales y seguimiento de proveedores, sobre todo en{" "}
                <PageLink href="/blog/que-procesos-de-sap-se-pueden-automatizar-con-rpa">
                  SAP
                </PageLink>
                .
              </p>
              <p>
                <strong>Operaciones:</strong> bloqueos y cargas masivas en sistemas
                antiguos, censos diarios, estados de pago y{" "}
                <PageLink href="/blog/como-automatizar-reportes-excel">
                  reportes en Excel
                </PageLink>
                .
              </p>
              <p>
                <strong>Documentos y video:</strong> lectura de documentos sin
                formato fijo con IA, y conteos a partir de tus cámaras con{" "}
                <PageLink href="/vision-artificial">visión artificial</PageLink>.
              </p>
            </>
          ),
        },
        {
          h2: "RPA, IA o desarrollo a medida: qué te conviene",
          body: (
            <>
              <p>
                <strong>RPA</strong> cuando la tarea tiene reglas claras y pasa por
                sistemas que no quieres cambiar.{" "}
                <strong>IA</strong> cuando hay que leer correos, PDF o imágenes que
                llegan distintos cada vez. <strong>Desarrollo a medida</strong>{" "}
                cuando falta un sistema y el equipo lo está reemplazando con
                planillas.
              </p>
              <p>
                Muchos proyectos combinan dos. Para una primera idea, usa el{" "}
                <PageLink href="/evaluador-automatizacion">
                  evaluador de automatización
                </PageLink>{" "}
                o estima el retorno con la{" "}
                <PageLink href="/roi-calculator">calculadora de ROI</PageLink>.
              </p>
            </>
          ),
        },
        {
          h2: "Cómo trabajamos",
          body: (
            <>
              <p>
                Partimos con un diagnóstico sin costo: vemos el proceso contigo,
                medimos cuántas horas toma y revisamos las excepciones. Si no se
                paga, te lo decimos.
              </p>
              <p>
                Después construimos el robot en torno a un mes, lo probamos con
                datos reales en marcha blanca y lo dejamos con registro de cada
                acción. Las excepciones llegan a una persona con el motivo anotado.
              </p>
              <p>
                El soporte mensual es opcional. Conviene cuando el proceso depende
                de portales que cambian, como los de bancos o del SII.
              </p>
            </>
          ),
        },
        {
          h2: "Cuándo no conviene automatizar",
          body: (
            <p>
              Si el proceso cambia todos los meses, si nadie puede explicar sus
              reglas o si toma pocas horas al mes, automatizar sale más caro que
              seguir a mano. Lo detallamos en{" "}
              <PageLink href="/blog/cuando-no-conviene-automatizar-un-proceso">
                cuándo no conviene automatizar un proceso
              </PageLink>
              . Si el flujo es simple y une aplicaciones en la nube, a veces
              basta con n8n o Make: lo comparamos en{" "}
              <PageLink href="/blog/automatizar-procesos-con-ia-n8n-rpa-o-a-medida">
                automatizar procesos con IA: n8n, Make, RPA o a medida
              </PageLink>
              .
            </p>
          ),
        },
      ]}
      casos={casos}
      casosNote="Casos descritos por industria para resguardar la confidencialidad de cada cliente."
      faqs={faqs}
      ctaTitle="¿Qué proceso le quita más horas a tu equipo?"
      ctaText="Muéstranoslo en 30 minutos. Te decimos si se puede automatizar, con qué y en cuánto tiempo se paga."
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "Automatización de procesos en Chile",
        serviceType: "Business Process Automation",
        area: ["Chile"],
        description:
          "Automatización de procesos administrativos y operativos en Chile con RPA, agentes de IA e integraciones.",
        crumbs,
        faqs,
      })}
    />
  );
}
