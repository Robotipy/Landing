import { Suspense } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductHero from "@/components/ProductHero";
import ProductCTA from "@/components/ProductCTA";

const featureKeys = ["detection", "insights", "processing", "integration"];

// Sección para empresas (solo en español, donde está casi todo el tráfico
// orgánico): usos con su guía, precio y un contacto medible por `origen`.
const contactHref = `/contact-us?${new URLSearchParams({
  servicio: "videoanalisis",
  origen: "analysis",
  additionalInfo: "Me interesa analizar video de mi empresa con YOAO.",
})}`;

// El registro guarda este origen en YOAO (acquisitionSource).
const signupHref = `https://analysis.robotipy.dev/signup?${new URLSearchParams({
  utm_source: "robotipy.com",
  utm_medium: "analysis",
  utm_campaign: "yoao",
})}`;

const businessUses = [
  {
    title: "Aforo y conteo de vehículos",
    text: "Cuántos vehículos pasan por un punto, separados por tipo y por movimiento, en bloques de 15 minutos. Sirve con video fijo o de dron.",
    href: "/blog/como-hacer-un-aforo-vehicular",
    linkText: "Cómo se hace un aforo vehicular con video",
  },
  {
    title: "Lectura de patentes",
    text: "Cada patente que entró o salió de un acceso, con la imagen y la hora, sobre el video que ya grabas.",
    href: "/blog/lectura-de-patentes-chile",
    linkText: "Lector de patentes: precios y cómo elegir",
  },
  {
    title: "Conteo de personas",
    text: "Entradas por hora, ocupación y tiempo de espera en tiendas o terminales, sin instalar sensores.",
    href: "/blog/contador-de-personas",
    linkText: "Contador de personas: opciones y costos",
  },
  {
    title: "Uso de EPP en faena o planta",
    text: "Quién trabaja sin casco o chaleco, por zona y turno, con el clip de cada caso como evidencia.",
    href: "/blog/deteccion-de-epp-con-ia",
    linkText: "Detección de EPP con IA",
  },
];

export default function AnalysisPage() {
  const t = useTranslations("productsAnalysis");
  const locale = useLocale();

  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      <main id="main-content">
        <ProductHero
          title={t("hero.title")}
          subtitle={t("hero.subtitle")}
          ctaText={t("hero.ctaText")}
          ctaLink={signupHref}
          ctaSecondaryText={t("hero.ctaSecondaryText")}
          ctaSecondaryLink={contactHref}
        />

        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                {t("features.heading")}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featureKeys.map((key) => (
                <div
                  key={key}
                  className="flex gap-4 rounded-xl p-6"
                  style={{ backgroundColor: "#11222c" }}
                >
                  <div
                    className="w-1 flex-shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {t(`features.items.${key}.title`)}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {t(`features.items.${key}.description`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {locale === "es" && (
          <section className="py-16 lg:py-24" aria-labelledby="empresas">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2
                id="empresas"
                className="text-3xl md:text-4xl font-bold text-white mb-6 text-center"
              >
                Análisis de video para empresas: usos y precio
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-10 text-center max-w-3xl mx-auto">
                YOAO es nuestra plataforma de análisis de video. Subes el video
                que ya grabas y recibes los datos listos para usar. Estos son los
                usos que más nos piden las empresas:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {businessUses.map((use) => (
                  <div
                    key={use.title}
                    className="rounded-xl p-6"
                    style={{ backgroundColor: "#11222c" }}
                  >
                    <h3 className="text-lg font-bold text-white mb-2">
                      {use.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-3">
                      {use.text}
                    </p>
                    <Link
                      href={use.href}
                      className="text-sm font-semibold text-primary underline underline-offset-4"
                    >
                      {use.linkText}
                    </Link>
                  </div>
                ))}
              </div>
              <div className="rounded-xl p-8 border border-white/10 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Cuánto cuesta
                </h3>
                <p className="text-gray-300 leading-relaxed mb-3">
                  USD 7 por hora de video analizado, para cualquier análisis,
                  incluida la lectura de patentes. El video de dron a gran altura
                  cuesta USD 14 por hora, porque usa el doble de créditos. No hay
                  costo fijo ni equipos que instalar.
                </p>
                <p className="text-gray-300 leading-relaxed mb-8">
                  Si necesitas alertas en vivo, control de calidad en línea o
                  conectar el resultado a tus sistemas, lo cotizamos como
                  proyecto de{" "}
                  <Link
                    href="/vision-artificial"
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    visión artificial a medida
                  </Link>
                  . Para estimar un proyecto, usa la{" "}
                  <Link
                    href="/calculadora-vision-artificial"
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    calculadora de visión artificial
                  </Link>
                  .
                </p>
                <Link
                  href={contactHref}
                  className="inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:opacity-90"
                >
                  Cotizar el análisis de mi empresa
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              {t("origin.heading")}
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {t("origin.paragraph")}
            </p>
          </div>
        </section>

        <ProductCTA
          title={t("cta.title")}
          subtitle={t("cta.subtitle")}
          ctaText={t("cta.ctaText")}
          ctaLink={contactHref}
        />
      </main>
      <Footer />
    </>
  );
}
