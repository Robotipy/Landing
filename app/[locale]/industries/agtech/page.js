import { Suspense } from "react";
import { Link } from "@/i18n/routing";
import Header from "@/components/Header";
import TrustInUs from "@/components/TrustInUs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FeaturesAgTech from "./FeaturesAgTech";
import { getSEOTags } from "@/libs/seo";

export const metadata = getSEOTags({
  title: "Desarrollo de software agropecuario a medida | Robotipy",
  description: "Desarrollo de software agropecuario a medida: riego con IoT, trazabilidad de exportación, drones con IA y conciliaciones automáticas para empresas del agro en Chile y Argentina.",
  canonicalUrlRelative: "/industries/agtech",
});

const agroCases = [
  {
    href: "/blog/caso-exito-automatizacion-financiera-agroindustria",
    title: "Conciliaciones financieras sin intervención manual",
    text: "Conciliaciones bancarias y revisión de facturas automatizadas en un holding agroindustrial en Chile.",
  },
  {
    href: "/blog/caso-exito-conciliacion-bancaria-agropecuario",
    title: "Conciliación multi-banco con ERP automatizada",
    text: "Conciliación de varios bancos con el ERP Finnegans en un grupo agropecuario en Argentina.",
  },
  {
    href: "/blog/caso-exito-inteligencia-mercado-agronegocios",
    title: "Inteligencia de mercado automatizada para el campo",
    text: "Monitoreo diario de precios de commodities, tasas y datos macro desde más de 10 fuentes públicas.",
  },
];

export default function AgTechPage() {
  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      <main id="main-content">
        {/* Custom Hero Section for AgTech */}
        <section className="relative pt-32 pb-12 overflow-hidden bg-base-100">
            <div className="px-8 max-w-7xl mx-auto">
                <div className="flex flex-col text-center w-full mb-12">
                    <h1 className="sm:text-5xl text-4xl font-extrabold title-font mb-4 text-base-content">
                        Desarrollo de software agropecuario a medida
                    </h1>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-base-content/80">
                        Llevamos la agricultura de precisión a tu campo. Integramos software a medida, sensores y automatización para enfrentar la crisis hídrica y mejorar la rentabilidad.
                    </p>
                </div>
            </div>
        </section>

        <TrustInUs />
        <FeaturesAgTech />

        <section className="bg-base-100 py-16">
          <div className="px-8 max-w-5xl mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight text-base-content mb-4">
              Desarrollo de software agropecuario a medida
            </h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Muchas empresas del agro trabajan con planillas, el ERP y portales de bancos que no conversan entre sí. Desarrollamos software a medida para ese escenario: integraciones entre el campo, la planta y la administración, tableros con datos de sensores y procesos administrativos que corren solos con RPA.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-8">
              Partimos por el proceso que más horas consume, lo dejamos funcionando en producción y desde ahí sumamos módulos. Si buscas un equipo para un proyecto más amplio, revisa nuestro servicio de{" "}
              <Link href="/desarrollo-software" className="link link-primary">
                desarrollo de software a medida
              </Link>
              {" "}o{" "}
              <Link href="/contact-us" className="link link-primary">
                cuéntanos tu proceso
              </Link>
              .
            </p>
            <h3 className="text-xl font-bold text-base-content mb-4">
              Casos en empresas agropecuarias
            </h3>
            <ul className="grid gap-4 md:grid-cols-3">
              {agroCases.map((c) => (
                <li key={c.href} className="rounded-box border border-base-300 p-5">
                  <Link href={c.href} className="font-semibold text-base-content hover:text-primary">
                    {c.title}
                  </Link>
                  <p className="mt-2 text-sm text-base-content/70">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
