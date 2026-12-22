import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SoftwareServicePage, { PageLink, buildServiceJsonLd } from "@/components/SoftwareServicePage";
import { getSEOTags } from "@/libs/seo";
import { isPageLive } from "@/libs/schedule";
import config from "@/config";

export const revalidate = 3600;

const path = "/lectura-de-patentes";
const siteOrigin = `https://www.${config.domainName.replace(/^www\./, "")}`;

const contactHref = `/contact-us?${new URLSearchParams({
  servicio: "videoanalisis",
  origen: "lectura-patentes",
  additionalInfo: "Me interesa la lectura de patentes en video.",
})}`;

const faqs = [
  {
    q: "¿Cuánto cuesta la lectura de patentes en video?",
    a: "USD 7 por hora de video analizado, sin costo fijo ni instalación. Es el mismo precio que cualquier otro análisis en YOAO. Revisar 10 horas de un acceso cuesta USD 70.",
  },
  {
    q: "¿Necesito comprar una cámara lectora de patentes?",
    a: "No para analizar video grabado, siempre que la patente se vea nítida. Como referencia, conviene que ocupe unos 130 píxeles de ancho y que la cámara apunte al punto de paso, sin un ángulo muy lateral. Si tu cámara cubre todo el recinto desde lejos, lo más probable es que haya que mover una o sumar otra.",
  },
  {
    q: "¿Sirve para abrir un portón o una barrera?",
    a: "El análisis sobre video grabado no abre barreras. Para eso hay que leer la patente en vivo y conectarse al control de acceso, y lo cotizamos como proyecto a medida. Si tienes un solo portón, una cámara lectora con un instalador local suele ser la opción más simple.",
  },
  {
    q: "¿Pueden decirme de quién es un vehículo?",
    a: "No. El sistema registra qué patente pasó y en qué momento. No consulta los datos del dueño ni se conecta con registros de vehículos.",
  },
];

const crumbs = [
  { name: "Inicio", href: "/" },
  { name: "Visión artificial", href: "/vision-artificial" },
  { name: "Lectura de patentes" },
];

export async function generateMetadata() {
  return getSEOTags({
    locale: "es",
    availableLocales: ["es"],
    ogLocale: "es_LA",
    title: "Sistema de lectura de patentes en video, USD 7 por hora | Robotipy",
    description:
      "Sistema de lectura de patentes para estacionamientos, bodegas y patios logísticos: subes el video de tu acceso y recibes cada patente con su hora. USD 7 por hora.",
    canonicalUrlRelative: path,
  });
}

export default async function LecturaDePatentesPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!isPageLive(path)) notFound();

  return (
    <SoftwareServicePage
      breadcrumb={crumbs}
      kicker="Visión artificial"
      title="Sistema de lectura de patentes sobre el video de tus cámaras"
      primaryCta={{ href: contactHref, text: "Revisar mi video" }}
      secondaryLink={{ href: "/analysis", text: "Conocer YOAO" }}
      intro={
        <>
          <p>
            Subes el video de tu acceso y recibes la lista de patentes que
            pasaron, con la imagen y el momento de cada una. Cuesta USD 7 por
            hora de video, sin instalar equipos ni pagar una licencia mensual.
          </p>
          <p>
            Sirve cuando necesitas saber qué vehículos entraron, a qué
            hora y cuánto se quedaron: estacionamientos, bodegas, patios
            logísticos y recintos municipales.
          </p>
        </>
      }
      sections={[
        {
          h2: "Qué recibes",
          body: (
            <>
              <p>
                <strong>Cada patente leída</strong>, con su nivel de confianza,
                la imagen del vehículo y un enlace al momento exacto del video
                para comprobarla.
              </p>
              <p>
                <strong>Coincidencias con tu lista.</strong> Cargas las patentes
                que no deberían entrar, con su zona y horario, y el análisis
                marca cuándo aparecieron.
              </p>
              <p>
                <strong>Datos para calcular estadías</strong>, si grabas la
                entrada y la salida: la misma patente en los dos puntos te dice
                cuánto tiempo estuvo el vehículo.
              </p>
            </>
          ),
        },
        {
          h2: "Cuánto cuesta",
          body: (
            <>
              <p>
                USD 7 por hora de video analizado. No hay mínimo mensual. Tres
                días de un acceso que opera 12 horas son 36 horas de video, es
                decir, USD 252.
              </p>
              <p>
                El video de dron a gran altura cuesta USD 14 por hora, pero desde
                esa distancia no se leen patentes. Sirve para otra cosa: contar
                vehículos y medir flujos en un cruce o un patio completo.
              </p>
              <p>
                Si además quieres comparar con lo que cuesta comprar cámaras,
                tenemos{" "}
                <PageLink href="/blog/lectura-de-patentes-chile">
                  precios de lectores de patentes en Chile
                </PageLink>{" "}
                con modelos y tiendas.
              </p>
            </>
          ),
        },
        {
          h2: "Qué video sirve",
          body: (
            <>
              <p>
                El de una cámara ubicada en el punto de paso, de frente o casi de
                frente a la patente, con luz suficiente y sin desenfoque por
                movimiento. Aceptamos MP4, MOV, AVI y MKV.
              </p>
              <p>
                Antes de que pagues, mándanos unos minutos de grabación de día y
                de noche. Te decimos si la patente se alcanza a leer o qué habría
                que cambiar en la cámara.
              </p>
            </>
          ),
        },
        {
          h2: "Control de acceso vehicular: tag, cámara LPR o análisis de video",
          body: (
            <>
              <p>
                Para abrir una barrera hay dos caminos. El <strong>tag</strong>{" "}
                (un adhesivo UHF en el parabrisas) es simple de leer, pero solo
                sirve para los vehículos que lo tienen y hay que darlo de alta y
                de baja. La <strong>cámara LPR</strong> lee la patente sin poner
                nada en el auto; marcas como Hikvision, Dahua y ZKTeco venden
                modelos con esa función, y su lectura depende de la luz, el
                ángulo y el estado de la placa.
              </p>
              <p>
                Ninguno de los dos evita que un segundo auto pase pegado al que
                tenía permiso, y ninguno dice quién maneja. Por eso el análisis
                de video sirve también si ya tienes control de acceso: comparas
                lo que registró la barrera con las patentes que de verdad
                pasaron por la cámara.
              </p>
            </>
          ),
        },
        {
          h2: "Cuándo necesitas otra cosa",
          body: (
            <>
              <p>
                Si la patente tiene que abrir una barrera o disparar un aviso en
                el momento, hace falta lectura en vivo. Eso es un proyecto a
                medida, con integración a tu control de acceso.
              </p>
              <p>
                También cuida los datos. Una patente puede identificar a una
                persona, así que informa que las registras, define para qué y
                bórralas cuando dejen de servir. En la guía de precios explicamos
                qué pide la Ley 21.719.
              </p>
            </>
          ),
        },
      ]}
      faqs={faqs}
      ctaTitle="¿Se leen las patentes en tus cámaras?"
      ctaText="Envíanos unos minutos de video de tu acceso. Te respondemos si sirve y cuántas horas conviene analizar."
      ctaButton={{ href: contactHref, text: "Enviar una muestra" }}
      jsonLd={buildServiceJsonLd({
        siteOrigin,
        path,
        name: "Lectura de patentes en video",
        serviceType: "License plate recognition",
        area: ["Chile", "Argentina"],
        description:
          "Lectura automática de patentes sobre video grabado para estacionamientos, bodegas y patios logísticos, a USD 7 por hora de video.",
        crumbs,
        faqs,
      })}
    />
  );
}
