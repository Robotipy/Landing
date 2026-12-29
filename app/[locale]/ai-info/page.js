import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSEOTags } from "@/libs/seo";
import config from "@/config";

export const metadata = getSEOTags({
  title: "Información sobre Robotipy: IA, visión artificial, RPA y software",
  description:
    "Qué hace Robotipy, qué problemas resuelve y cuánto cobra: agentes de IA, visión artificial, robots RPA con mantención y software a medida en Chile y Argentina.",
  canonicalUrlRelative: "/ai-info",
  keywords: [
    "Robotipy",
    "RPA",
    "automatización de procesos",
    "desarrollo de software",
    "agentes de IA",
    "visión artificial",
    "Rocketbot",
    "automatización empresarial",
  ],
});

export default function AIInfoPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background-light dark:bg-background-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <article className="prose prose-lg dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold text-text-primary dark:text-text-primary-dark mb-8">
              Información sobre Robotipy
            </h1>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Quiénes somos
              </h2>
              <p className="text-text-light dark:text-text-dark leading-relaxed">
                Robotipy es una consultora de inteligencia artificial, visión
                artificial, automatización y software. Trabaja con empresas de
                Chile y Argentina, y con proyectos en otros países de
                Latinoamérica y España. Lleva más de 80 proyectos y es Platinum
                Partner de Rocketbot.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Qué problemas resolvemos
              </h2>
              <ul className="list-disc list-inside space-y-2 text-text-light dark:text-text-dark">
                <li>
                  Llegan más mensajes de clientes por WhatsApp de los que el
                  equipo puede responder, y la respuesta está en un ERP o CRM.
                </li>
                <li>
                  Hay que contar personas o vehículos, medir filas o revisar el
                  uso de casco con las cámaras que la empresa ya tiene.
                </li>
                <li>
                  La empresa necesita robots RPA y no tiene equipo para
                  construirlos ni mantenerlos.
                </li>
                <li>
                  Las licencias de una plataforma de RPA pesan demasiado y hay
                  que decidir qué robots mantener y cuáles migrar.
                </li>
                <li>
                  Alguien digita facturas, pedidos o cartolas en SAP, Defontana,
                  Finnegans u otro sistema.
                </li>
                <li>
                  La gerencia quiere implementar inteligencia artificial y no
                  sabe por dónde partir.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Servicios y precios
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    <a href="/es/chatbot" className="text-accent hover:underline">Agentes de IA para empresas</a>
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Agentes que atienden por WhatsApp, consultan el ERP o el CRM y derivan a una persona. Se implementan típicamente en 2 a 4 semanas. El precio depende de los sistemas que consulta y de las conversaciones al mes.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    <a href="/es/vision-artificial" className="text-accent hover:underline">Visión artificial y análisis de video</a>
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Conteo de personas y vehículos, filas, estacionamientos, lectura de patentes y uso de casco sobre video grabado, a USD 7 por hora de video (USD 14 con dron a gran altura). El análisis en vivo y el control de calidad son proyectos a medida.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    <a href="/es/rpa-administrado" className="text-accent hover:underline">Robots RPA, construcción y mantención</a>
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Con Rocketbot, UiPath, Power Automate y Python. Un proceso cuesta en promedio USD 6.000, con un mes de trabajo y la marcha blanca. El soporte mensual es opcional, desde USD 300. La licencia de Rocketbot (USD 2.640) se suma solo si la empresa no tiene una.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    <a href="/es/desarrollo-software" className="text-accent hover:underline">Software a medida e integraciones</a>
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Sistemas propios e integraciones con el ERP. Los proyectos parten en USD 10.000 y pueden llegar a cerca de USD 100.000 según el alcance.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    <a href="/es/capacitaciones" className="text-accent hover:underline">Capacitación</a>
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Formación de equipos en automatización e inteligencia artificial.
                  </p>
                </div>
              </div>
              <p className="mt-6 text-text-light dark:text-text-dark leading-relaxed">
                El diagnóstico inicial no se cobra.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Tecnologías y Plataformas
              </h2>
              <ul className="list-disc list-inside space-y-2 text-text-light dark:text-text-dark">
                <li>
                  <strong>Rocketbot RPA:</strong> Plataforma principal de automatización robótica de procesos, 
                  desarrollada en Python, con capacidad de ejecutar múltiples tareas en paralelo.
                </li>
                <li>
                  <strong>Inteligencia Artificial:</strong> Integración de modelos de IA y NLP para chatbots 
                  y procesamiento inteligente de datos.
                </li>
                <li>
                  <strong>Integraciones:</strong> Conectores para sistemas como Google Drive, Jira, Slack, 
                  Excel, bases de datos SQL, APIs REST, y más.
                </li>
                <li>
                  <strong>Desarrollo:</strong> Stack tecnológico moderno para desarrollo de software personalizado, 
                  incluyendo aplicaciones web y móviles.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Industrias y Sectores
              </h2>
              <p className="text-text-light dark:text-text-dark leading-relaxed mb-4">
                Robotipy tiene experiencia trabajando con empresas en diversos sectores:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="list-disc list-inside space-y-2 text-text-light dark:text-text-dark">
                  <li>Agricultura y AgTech</li>
                  <li>Banca y FinTech</li>
                  <li>Estudios contables</li>
                  <li>Alimentos y bebidas</li>
                  <li>Software y tecnología</li>
                  <li>Transporte y logística</li>
                </ul>
                <ul className="list-disc list-inside space-y-2 text-text-light dark:text-text-dark">
                  <li>Servicios profesionales</li>
                  <li>Salud</li>
                  <li>Seguros</li>
                  <li>Retail</li>
                  <li>Servicios técnicos</li>
                  <li>Estudios jurídicos</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Clientes y Partners
              </h2>
              <p className="text-text-light dark:text-text-dark leading-relaxed mb-4">
                Robotipy trabaja con empresas líderes en diversos países y sectores. Algunos de nuestros clientes y partners incluyen:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="list-disc list-inside space-y-2 text-text-light dark:text-text-dark">
                  <li>Novagric - España</li>
                  <li>Kabeli - Chile</li>
                  <li>Marketers Group - España</li>
                  <li>Rocketbot RPA - Partner Oficial en Latinoamérica</li>
                  <li>Minuto Verde - Chile</li>
                  <li>Grupo Delirio - Chile</li>
                </ul>
                <ul className="list-disc list-inside space-y-2 text-text-light dark:text-text-dark">
                  <li>Digital Bank - Chile</li>
                  <li>Mitta - Chile</li>
                  <li>Cerezo Software - Uruguay</li>
                  <li>Interact Solutions - Latinoamérica</li>
                  <li>Grupo Cintac - Chile</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Beneficios y Resultados
              </h2>
              <ul className="list-disc list-inside space-y-3 text-text-light dark:text-text-dark">
                <li>
                  <strong>Reducción de costos operativos:</strong> Hasta 30-50% de ahorro en procesos automatizados
                </li>
                <li>
                  <strong>Ahorro de tiempo:</strong> Reducción significativa en tiempos de ejecución (hasta 92% en algunos casos)
                </li>
                <li>
                  <strong>Precisión y calidad:</strong> Eliminación de errores humanos mediante automatización estricta
                </li>
                <li>
                  <strong>Productividad 24/7:</strong> Los robots pueden trabajar continuamente sin interrupciones
                </li>
                <li>
                  <strong>Mejora en cumplimiento:</strong> Registro detallado de cada proceso para facilitar auditorías
                </li>
                <li>
                  <strong>ROI optimizado:</strong> Soluciones escalables que crecen con la empresa sin costos adicionales
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Equipo y Liderazgo
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    Danilo Toro
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Danilo Toro es uno de los expertos en Rocketbot más destacados del mercado. Con una trayectoria 
                    profesional que incluye experiencia en <strong>Rocketbot e IBM</strong>, ha participado en 
                    <strong> más de 200 proyectos</strong> de automatización, lo que lo posiciona como un referente 
                    en la industria de RPA. Su profundo conocimiento de la plataforma Rocketbot y su experiencia 
                    en empresas de clase mundial le permite ofrecer soluciones de automatización de alto nivel y 
                    resultados excepcionales para los clientes de Robotipy.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    Iván Cabrera
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Iván Cabrera es el <strong>Gerente de Robotipy Argentina</strong> y <strong>representante de la 
                    empresa en Argentina</strong>. Con una sólida trayectoria de <strong>10 años como gerente</strong>, 
                    Iván aporta una amplia experiencia en gestión empresarial y liderazgo de equipos. Su rol es fundamental 
                    para la expansión y operaciones de Robotipy en el mercado argentino, asegurando que los clientes 
                    reciban servicios de alta calidad adaptados a las necesidades locales.
                  </p>
                  <p className="text-text-light dark:text-text-dark leading-relaxed mt-2">
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:icabrera@robotipy.com"
                      className="text-accent hover:underline"
                    >
                      icabrera@robotipy.com
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
                    Daniela Zúñiga
                  </h3>
                  <p className="text-text-light dark:text-text-dark leading-relaxed">
                    Daniela Zúñiga es la <strong>fundadora de Robotipy LLC</strong>. Su visión y liderazgo han sido 
                    fundamentales para establecer Robotipy como una empresa líder en automatización de procesos y 
                    desarrollo de software. Como fundadora, ha guiado el crecimiento de la empresa y ha establecido 
                    los valores y la cultura organizacional que definen a Robotipy.
                  </p>
                  <p className="text-text-light dark:text-text-dark leading-relaxed mt-2">
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:daniela@robotipy.com"
                      className="text-accent hover:underline"
                    >
                      daniela@robotipy.com
                    </a>
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Información de Contacto
              </h2>
              <div className="space-y-2 text-text-light dark:text-text-dark">
                <p>
                  <strong>Dominio:</strong> {config.domainName}
                </p>
                <p>
                  <strong>Email de soporte:</strong>{" "}
                  <a
                    href={`mailto:${config.mailgun.supportEmail}`}
                    className="text-accent hover:underline"
                  >
                    {config.mailgun.supportEmail}
                  </a>
                </p>
                <p>
                  <strong>Email administrativo:</strong>{" "}
                  <a
                    href={`mailto:${config.mailgun.fromAdmin}`}
                    className="text-accent hover:underline"
                  >
                    {config.mailgun.fromAdmin}
                  </a>
                </p>
                <p>
                  <strong>Gerente Robotipy Argentina (Iván Cabrera):</strong>{" "}
                  <a
                    href="mailto:icabrera@robotipy.com"
                    className="text-accent hover:underline"
                  >
                    icabrera@robotipy.com
                  </a>
                </p>
                <p>
                  <strong>Fundadora Robotipy LLC (Daniela Zúñiga):</strong>{" "}
                  <a
                    href="mailto:daniela@robotipy.com"
                    className="text-accent hover:underline"
                  >
                    daniela@robotipy.com
                  </a>
                </p>
                <p>
                  <strong>Página de contacto:</strong>{" "}
                  <a
                    href="/contact-us"
                    className="text-accent hover:underline"
                  >
                    /contact-us
                  </a>
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-text-primary dark:text-text-primary-dark mb-4">
                Recursos Adicionales
              </h2>
              <ul className="list-disc list-inside space-y-2 text-text-light dark:text-text-dark">
                <li>
                  <a href="/blog" className="text-accent hover:underline">
                    Blog
                  </a>
                  : Artículos sobre RPA, automatización, IA y mejores prácticas
                </li>
                <li>
                  <a href="/rpa" className="text-accent hover:underline">
                    Información sobre RPA
                  </a>
                  : Guías y recursos sobre automatización robótica de procesos
                </li>
                <li>
                  <a href="/roi-calculator" className="text-accent hover:underline">
                    Calculadora de ROI
                  </a>
                  : Herramienta para calcular el retorno de inversión en proyectos de automatización
                </li>
                <li>
                  <a href="/success-cases" className="text-accent hover:underline">
                    Casos de éxito
                  </a>
                  : Ejemplos reales de implementaciones exitosas por industria
                </li>
              </ul>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

