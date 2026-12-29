import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { getSEOTags } from "@/libs/seo";
import config from "@/config";

const path = "/rpa-administrado";
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const contactHref = `/contact-us?${new URLSearchParams({
  servicio: "automatizacion",
  origen: "rpa-administrado",
  additionalInfo: "Busco una empresa que haga y mantenga nuestros robots.",
})}`;

const faqs = [
  {
    q: "No tenemos equipo para hacer los robots. ¿Pueden encargarse de todo?",
    a: "Sí. Revisamos el proceso contigo, lo documentamos, construimos el robot, lo acompañamos un mes en marcha blanca, respondemos por él con 2 meses de garantía y, si contratas el soporte, seguimos a cargo del monitoreo y los ajustes. De tu lado necesitamos a alguien que conozca el proceso y resuelva las excepciones.",
  },
  {
    q: "¿Cuánto cuesta que una empresa externa haga y mantenga los robots?",
    a: "Son dos costos. Construir un proceso cuesta en promedio USD 6.000, con un mes de trabajo, un mes de marcha blanca y 2 meses de garantía incluidos. El soporte mensual es opcional, parte en USD 300 y sube según cuántos robots hay y qué tan crítico es el proceso. La licencia se suma solo si no tienes una.",
  },
  {
    q: "¿Qué garantía tienen los robots?",
    a: "Un mes de marcha blanca, con el robot trabajando sobre datos reales, y después 2 meses de garantía. En ese plazo corregimos sin cobrar los errores del robot y los casos que ya existían y no quedaron bien levantados. Los cambios del entorno, como un portal que se rediseña, y las reglas nuevas no son garantía: los cubre el soporte mensual o se cotizan aparte.",
  },
  {
    q: "Ya tenemos robots en UiPath. ¿Pueden mantenerlos o hay que migrarlos?",
    a: "Trabajamos con UiPath, Power Automate y Rocketbot, así que se puede partir por mantener lo que ya funciona. Si la licencia pesa demasiado, evaluamos migrar. No hay conversión automática: los flujos se reconstruyen, y se reutilizan el análisis, las reglas de negocio y los casos de prueba.",
  },
  {
    q: "¿Nos obligan a comprar una licencia de Rocketbot?",
    a: "No. Somos Platinum Partner de Rocketbot y lo recomendamos cuando conviene, pero la herramienta se elige según el proceso, los sistemas que toca y las licencias que tu empresa ya paga.",
  },
  {
    q: "¿Qué pasa cuando cambia SAP, el ERP o el portal de un banco?",
    a: "El robot puede fallar en ese paso hasta que se ajusta a la pantalla nueva. Cada robot registra sus ejecuciones y avisa cuando algo falla, y el soporte mensual cubre esos ajustes.",
  },
  {
    q: "¿Podemos quedarnos con los robots y operarlos nosotros más adelante?",
    a: "Sí. Hay clientes que operan el robot con su propio equipo y no pagan nada mensual. Para operarlo alcanza con alguien que revise los reportes de ejecución y avise si algo falla.",
  },
];

const casos = [
  {
    rubro: "Arriendo de maquinaria y vehículos",
    detalle:
      "Carga de repuestos al maestro de materiales en SAP: 15 a 20 solicitudes al día que tomaban de 6 a 8 horas manuales, más robots de órdenes de compra e impuestos. En producción.",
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
    rubro: "Grupo agropecuario",
    detalle: (
      <>
        Un robot entra a los portales de 3 bancos, cruza los movimientos con el
        ERP Finnegans y deja las diferencias en un reporte diario.{" "}
        <PageLink href="/blog/caso-exito-conciliacion-bancaria-agropecuario">Ver el caso</PageLink>.
      </>
    ),
  },
];

const crumbs = [
  { name: "Inicio", href: "/" },
  { name: "Automatización RPA", href: "/rpa" },
  { name: "RPA administrado" },
];

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: "Empresa que hace y mantiene tus robots RPA | Robotipy",
    description:
      "¿No tienes equipo para hacer los robots? Los construimos y mantenemos por ti. Un mes de marcha blanca, 2 de garantía y soporte desde USD 300 al mes.",
    canonicalUrlRelative: path,
  });
}

export default async function RpaAdministradoPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      title="Hacemos y mantenemos los robots de tu empresa"
      primaryCta={{ href: contactHref, text: "Contar mi caso" }}
      ctaButton={{ href: contactHref, text: "Agendar diagnóstico" }}
      secondaryLink={{ href: "/success-cases", text: "Ver casos de éxito" }}
      intro={
        <>
          <p>
            Si quieres automatizar procesos y no tienes quién desarrolle los
            robots, nos encargamos nosotros: levantamos el proceso, construimos
            el robot, lo dejamos en producción y seguimos a cargo cuando algo
            cambia.
          </p>
          <p>
            Trabajamos con Rocketbot, UiPath, Power Automate y Python, con
            empresas de Chile y Argentina. Llevamos más de 80 proyectos.
          </p>
        </>
      }
      sections={[
        {
          h2: "De qué nos hacemos cargo",
          body: (
            <ul className="list-disc space-y-3 pl-6">
              <li>
                <strong>Levantamiento:</strong> documentamos el proceso, sus
                excepciones y los sistemas que toca. El diagnóstico inicial no se
                cobra.
              </li>
              <li>
                <strong>Desarrollo:</strong> construimos el robot con un usuario
                propio y permisos acotados, sobre SAP, Finnegans, Defontana,
                AS400, Excel, el correo o el portal de un banco.
              </li>
              <li>
                <strong>Marcha blanca de un mes:</strong> el robot corre con datos
                reales y lo ajustamos antes de darlo por entregado.
              </li>
              <li>
                <strong>Garantía de 2 meses:</strong> si aparece un error del
                robot o un caso que no levantamos bien, lo corregimos sin cobrar.
              </li>
              <li>
                <strong>Monitoreo:</strong> vemos cada ejecución y recibimos el
                aviso cuando algo falla, con{" "}
                <PageLink href="/monitor">Robotipy Monitor</PageLink>.
              </li>
              <li>
                <strong>Mantención:</strong> ajustamos el robot cuando cambia una
                pantalla, un archivo de entrada o una regla.
              </li>
            </ul>
          ),
        },
        {
          h2: "Qué queda de tu lado",
          body: (
            <p>
              Una persona que conozca el proceso para las primeras semanas, los
              accesos a los sistemas y alguien que resuelva las excepciones que
              el robot deja anotadas. No necesitas programadores ni un equipo de
              automatización.
            </p>
          ),
        },
        {
          h2: "Cuánto cuesta",
          body: (
            <>
              <p>
                Conviene separar lo que se paga una vez de lo que se paga todos
                los meses. Una oferta que mezcla ambos en una sola cuota esconde
                cuál de los dos es alto.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-[15px]">
                  <thead>
                    <tr className="border-b border-white/20 text-left text-white">
                      <th className="py-3 pr-4">Qué se paga</th>
                      <th className="py-3 pr-4">Cuándo</th>
                      <th className="py-3">Precio</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/10 align-top">
                      <td className="py-3 pr-4">Construir un proceso, con un mes de marcha blanca y 2 de garantía</td>
                      <td className="py-3 pr-4">Una vez por proceso</td>
                      <td className="py-3">USD 6.000 en promedio</td>
                    </tr>
                    <tr className="border-b border-white/10 align-top">
                      <td className="py-3 pr-4">Soporte y monitoreo</td>
                      <td className="py-3 pr-4">Mensual, opcional</td>
                      <td className="py-3">Desde USD 300</td>
                    </tr>
                    <tr className="align-top">
                      <td className="py-3 pr-4">Licencia de la herramienta</td>
                      <td className="py-3 pr-4">Solo si no tienes una</td>
                      <td className="py-3">Rocketbot, desde USD 2.640</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Con muchos robots corriendo a la vez, la licencia pesa más que el
                soporte. Las cuentas por plataforma están en{" "}
                <PageLink href="/blog/rocketbot-vs-uipath">
                  Rocketbot vs UiPath y sus alternativas
                </PageLink>
                .
              </p>
            </>
          ),
        },
        {
          h2: "Si ya tienes robots en UiPath u otra plataforma",
          body: (
            <>
              <p>
                Partimos por un inventario: qué robots corren, cuáles fallan,
                cuánto cuesta cada licencia y qué proceso dejaría de funcionar si
                uno se cae. Con eso se decide qué se mantiene y qué se mueve.
              </p>
              <p>
                Migrar tiene sentido cuando el ahorro en licencias paga la
                reconstrucción. Los flujos no se convierten solos, así que
                conviene mover primero un proceso de volumen medio, medirlo y
                recién después seguir con el resto. Si tu licencia ya está pagada
                y los robots andan bien, mantenerlos suele ser lo más barato.
              </p>
            </>
          ),
        },
        {
          h2: "Qué pedirle a cualquier proveedor",
          body: (
            <ul className="list-disc space-y-2 pl-6">
              <li>Alcance y precio por escrito antes de empezar.</li>
              <li>La construcción y el costo mensual por separado.</li>
              <li>
                Qué cubre el soporte, qué se considera error del robot y qué se
                cobra como cambio.
              </li>
              <li>
                Que la documentación y el robot queden en tu empresa si terminas
                el contrato.
              </li>
              <li>Un caso parecido al tuyo que esté hoy en producción.</li>
            </ul>
          ),
        },
        {
          h2: "Cuándo no conviene externalizar",
          body: (
            <p>
              Si tienes decenas de procesos y personas con perfil técnico, formar
              un equipo interno puede salir mejor, y ahí ayudamos con{" "}
              <PageLink href="/capacitaciones">capacitación</PageLink>. Y si el
              proceso toma pocas horas al mes o cambia todo el tiempo, no vale la
              pena automatizarlo: te lo decimos en el diagnóstico.
            </p>
          ),
        },
      ]}
      casos={casos}
      casosNote="Casos descritos por industria para resguardar la confidencialidad de cada cliente."
      faqs={faqs}
      ctaTitle="Cuéntanos qué proceso quieres sacarte de encima"
      ctaText="En 30 minutos vemos el proceso, te decimos si conviene automatizarlo y separamos lo que pagarías una vez de lo que pagarías cada mes."
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "RPA administrado",
        serviceType: "Managed Robotic Process Automation",
        area: ["Chile", "Argentina"],
        description:
          "Desarrollo, monitoreo y mantención de robots RPA para empresas sin equipo propio, con Rocketbot, UiPath, Power Automate y Python.",
        crumbs,
        faqs,
      })}
    />
  );
}
