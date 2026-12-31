import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/automatizar-procesos-con-ia-n8n-rpa-o-a-medida/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);
const ExtLink = ({ href, children }) => (
  <a href={href} className={linkCls} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const faqs = [
  {
    q: "¿Qué es mejor para automatizar procesos con IA: n8n, Make o RPA?",
    a: "Depende de dónde viven los datos. Si todos tus sistemas tienen API o conector, n8n o Make suelen bastar y son la opción más barata para empezar. Si el proceso pasa por un sistema sin API, como un ERP antiguo, un portal bancario o una aplicación de escritorio, necesitas un robot RPA que opere la pantalla. Cuando el proceso es lo que diferencia a tu empresa y ninguna herramienta lo cubre bien, conviene desarrollo a medida. Muchas empresas medianas combinan las tres.",
  },
  {
    q: "¿n8n es gratis para una empresa?",
    a: "La Community Edition de n8n se puede instalar en tu propio servidor sin pagar licencia, bajo la Sustainable Use License, que permite usarla para fines internos de tu empresa. Pagas el servidor y el tiempo de quien la mantiene. Funciones como SSO, control de versiones con Git y varios ambientes están en los planes Business y Enterprise. La versión en la nube de n8n se cobra por ejecuciones de flujos al mes.",
  },
  {
    q: "¿La IA reemplaza al RPA?",
    a: "No por ahora. Gartner reporta que la mayoría de las organizaciones no ha reemplazado sus soluciones de RPA y usa los agentes de IA para complementarlas, en parte porque en procesos que corren muchas veces al día un agente puede costar bastante más por ejecución que un robot. Lo habitual es combinar: la IA lee y decide sobre documentos o correos, y el robot ejecuta los pasos repetitivos en los sistemas.",
  },
  {
    q: "¿Cuándo conviene contratar una consultora en vez de hacerlo yo con n8n?",
    a: "Cuando el proceso toca dinero, datos de clientes o sistemas críticos, cuando hay sistemas sin API, o cuando nadie en tu equipo puede mantener los flujos en producción. Un flujo de n8n hecho en una tarde sirve para probar la idea. Uno que corre todos los días necesita manejo de errores, monitoreo, credenciales bien guardadas y alguien que lo arregle cuando un sistema cambia.",
  },
];

const comparacion = [
  {
    criterio: "Cómo se conecta",
    n8n: "APIs, webhooks y cientos de integraciones listas. También código en JavaScript o Python.",
    make: "Más de 3.500 apps conectadas y escenarios visuales.",
    rpa: "Opera la pantalla como una persona: aplicaciones de escritorio, portales y sistemas sin API.",
    medida: "Lo que diseñes: API propia, base de datos e interfaz.",
  },
  {
    criterio: "Dónde corre",
    n8n: "En la nube de n8n o en tu propio servidor.",
    make: "En la nube de Make.",
    rpa: "En un equipo o servidor de tu empresa, con orquestador para programarlo.",
    medida: "En tu nube (AWS, Google Cloud) o tus servidores.",
  },
  {
    criterio: "Cómo se cobra",
    n8n: "Nube: por ejecuciones de flujos al mes. Instalado: sin licencia en la Community Edition.",
    make: "Por créditos: cada acción de un módulo consume créditos.",
    rpa: "Licencia del robot más el proyecto de implementación.",
    medida: "Proyecto de desarrollo, luego hosting y mantenimiento.",
  },
  {
    criterio: "Dónde brilla",
    n8n: "Conectar SaaS y agregar IA a flujos de correo, formularios, CRM o planillas.",
    make: "Equipos no técnicos que conectan apps en la nube.",
    rpa: "ERP como SAP, portales de bancos o del SII, y sistemas antiguos.",
    medida: "El proceso que te diferencia y que ningún producto cubre.",
  },
  {
    criterio: "Dónde se complica",
    n8n: "Sistemas sin API y gobierno en empresas grandes si no se usa la edición pagada.",
    make: "Volumen alto (los créditos suben) y datos que no pueden salir de tu red.",
    rpa: "Pantallas que cambian seguido y procesos que se resuelven mejor por API.",
    medida: "Plazo y costo inicial más altos.",
  },
];

const ui = {
  toc: "rounded-xl border border-white/10 border-l-4 border-l-accent bg-white/5 p-6 my-8",
  tocTitle: "text-xs uppercase tracking-widest font-bold text-accent mb-3",
  tocList: "list-decimal pl-5 space-y-1.5 text-white/90 text-[15px]",
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
  table: "w-full border-collapse my-7 text-[15px] rounded-xl overflow-hidden",
  th: "bg-primary text-white text-left text-[13px] font-semibold px-4 py-3 border-b border-white/10",
  td: "px-4 py-3 border-b border-white/10 text-white/90 align-top",
  callout: "rounded-xl border border-white/10 bg-white/5 p-5 my-6",
};

const slug = "automatizar-procesos-con-ia-n8n-rpa-o-a-medida";

export const post = {
  slug,
  locale: "es",
  title: "Automatizar procesos con IA: n8n, Make, RPA o desarrollo a medida",
  description:
    "Cuándo basta n8n o Make, cuándo necesitas un robot RPA y cuándo conviene desarrollo a medida para automatizar procesos con IA en tu empresa. Costos, límites y cómo combinarlos.",
  keywords: [
    "automatizar procesos con ia",
    "automatización de procesos con inteligencia artificial",
    "n8n o rpa",
    "automatizar procesos con n8n",
    "n8n vs make",
    "agencia de automatización con ia",
    "automatización de procesos empresariales con ia",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.rpa),
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-12-19",
  image: {
    src: thumbnail,
    urlRelative: "/blog/automatizar-procesos-con-ia-n8n-rpa-o-a-medida/header.jpeg",
    alt: "Comparación entre n8n, Make, RPA y desarrollo a medida para automatizar procesos con IA",
  },
  faq: faqs,
  cta: {
    titulo: "¿No sabes qué herramienta calza con tu proceso?",
    texto:
      "Revisamos el proceso, los sistemas que toca y el volumen, y te decimos si basta un flujo en n8n, si necesitas un robot o si conviene construir. La evaluación no tiene costo.",
    botonLabel: "Evaluar mi proceso",
    botonUrl: "/es/contact-us",
    linkLabel: "Ver servicio de RPA",
    linkUrl: "/es/rpa",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          &quot;Automatizar procesos con IA&quot; se volvió la forma de pedir casi
          cualquier automatización. Detrás de esa frase hay herramientas muy
          distintas: plataformas de flujos como n8n y Make, robots RPA que operan
          la pantalla, agentes de IA que leen y deciden, y software construido a
          medida. Elegir mal sale caro, por exceso o por falta.
        </p>
        <p className={styles.p}>
          En Robotipy usamos todas estas herramientas en proyectos para empresas
          de Chile y Argentina, y somos partner de Rocketbot, una plataforma RPA.
          Por eso conviene decirlo al principio: muchas veces la respuesta
          correcta es un flujo en n8n y no un robot. Abajo están los criterios
          para saber cuál es tu caso.
        </p>
      </section>

      <nav className={ui.toc} aria-label="Tabla de contenidos">
        <div className={ui.tocTitle}>En este artículo</div>
        <ol className={ui.tocList}>
          <li>
            <a href="#pregunta" className="link link-hover">
              La pregunta que decide: ¿tus sistemas tienen API?
            </a>
          </li>
          <li>
            <a href="#n8n-make" className="link link-hover">
              n8n y Make: cuándo bastan
            </a>
          </li>
          <li>
            <a href="#rpa" className="link link-hover">
              RPA: cuándo necesitas un robot
            </a>
          </li>
          <li>
            <a href="#ia" className="link link-hover">
              Dónde entra la IA
            </a>
          </li>
          <li>
            <a href="#medida" className="link link-hover">
              Desarrollo a medida
            </a>
          </li>
          <li>
            <a href="#tabla" className="link link-hover">
              Tabla comparativa
            </a>
          </li>
          <li>
            <a href="#produccion" className="link link-hover">
              Del flujo de prueba a producción
            </a>
          </li>
          <li>
            <a href="#faq" className="link link-hover">
              Preguntas frecuentes
            </a>
          </li>
        </ol>
      </nav>

      <section id="pregunta" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. La pregunta que decide: ¿tus sistemas tienen API?</h2>
        <p className={styles.p}>
          Antes de comparar herramientas, haz la lista de los sistemas que toca
          el proceso: correo, planillas, CRM, ERP, bancos, el SII o ARCA, portales
          de proveedores. Para cada uno, anota si tiene API o un conector listo.
        </p>
        <p className={styles.p}>
          Si todos lo tienen, una plataforma de flujos suele resolverlo. Si uno o
          más no lo tienen y la única forma de sacar o cargar datos es entrando a
          la pantalla, necesitas un robot RPA para esa parte. Esta sola pregunta
          descarta la mitad de las opciones. El detalle técnico está en{" "}
          <IntLink href="/blog/rpa-vs-desarrollo-a-medida">
            RPA vs desarrollo a medida
          </IntLink>
          .
        </p>
      </section>

      <section id="n8n-make" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. n8n y Make: cuándo bastan</h2>
        <p className={styles.p}>
          n8n y Make conectan aplicaciones con flujos visuales: llega un correo,
          se extrae un dato, se crea un registro en el CRM y se avisa por Slack.
          Las dos ya traen nodos de IA para clasificar textos, resumir o
          extraer datos con un modelo de lenguaje.
        </p>
        <p className={styles.p}>
          La diferencia práctica está en dónde corren y cómo cobran. n8n se puede
          usar en su nube o instalar en tu propio servidor. Su{" "}
          <ExtLink href="https://n8n.io/pricing/">nube cobra por ejecuciones</ExtLink>{" "}
          de flujos al mes, sin importar cuántos pasos tenga cada una, y la
          Community Edition instalada en tu servidor no paga licencia bajo la{" "}
          <ExtLink href="https://docs.n8n.io/sustainable-use-license/">
            Sustainable Use License
          </ExtLink>
          , que permite usarla para fines internos de tu empresa. Make corre en su
          propia nube y{" "}
          <ExtLink href="https://www.make.com/en/pricing">cobra por créditos</ExtLink>
          , que se consumen con cada acción de un módulo, así que el costo crece
          con el volumen y el largo de cada escenario.
        </p>
        <p className={styles.p}>Bastan cuando se cumplen tres condiciones:</p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Todos los sistemas del proceso tienen API o conector.
          </li>
          <li className={styles.li}>
            El volumen es moderado o el costo por ejecución calza con tu
            presupuesto.
          </li>
          <li className={styles.li}>
            Alguien de tu equipo puede mantener los flujos cuando una API cambia.
          </li>
        </ul>
        <p className={styles.p}>
          Si tu empresa necesita SSO, control de versiones con Git o ambientes
          separados de prueba y producción, en n8n esas funciones están en los
          planes Business y Enterprise. Conviene saberlo antes de poner datos
          sensibles en un flujo.
        </p>
      </section>

      <section id="rpa" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. RPA: cuándo necesitas un robot</h2>
        <p className={styles.p}>
          Un robot RPA opera la interfaz como lo haría una persona: abre el
          sistema, escribe, hace clic, descarga archivos y los carga en otro
          lugar. Es la opción cuando el proceso pasa por un ERP sin API
          disponible, un portal bancario, una aplicación de escritorio o un
          sistema antiguo que nadie quiere tocar.
        </p>
        <p className={styles.p}>
          Dos ejemplos de nuestros proyectos. En una vitivinícola exportadora
          chilena, un robot lee los archivos TXT del SII, actualiza SAP y emite un
          reporte cada 30 minutos. En una agroindustria argentina, la conciliación
          de varios bancos contra Finnegans pasó de 2 horas a 5 minutos. En
          ninguno de los dos casos había una API que hiciera ese trabajo.
        </p>
        <p className={styles.p}>
          Un proyecto de RPA cuesta en promedio USD 6.000 con nosotros y suele
          terminar con el robot corriendo en tres semanas. El desglose está en{" "}
          <IntLink href="/blog/cuanto-cuesta-automatizar-un-proceso">
            cuánto cuesta automatizar un proceso
          </IntLink>
          . Si estás comparando plataformas RPA, revisa{" "}
          <IntLink href="/blog/rocketbot-vs-uipath">Rocketbot vs UiPath</IntLink>.
        </p>
      </section>

      <section id="ia" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Dónde entra la IA</h2>
        <p className={styles.p}>
          La IA aporta en los pasos que antes necesitaban criterio humano: leer
          una factura en PDF, entender un correo de reclamo, clasificar un
          documento o decidir a quién derivar un caso. Esos pasos se pueden
          agregar dentro de un flujo de n8n, de un robot RPA o de un sistema a
          medida. La IA no elige la herramienta por ti.
        </p>
        <p className={styles.p}>
          Tampoco conviene usarla para todo. Gartner reporta que la mayoría de
          las organizaciones mantiene sus soluciones de RPA y usa los agentes de
          IA para complementarlas, entre otras razones por costo: en un proceso
          que corre muchas veces al día, un agente puede salir bastante más caro
          por ejecución que un robot (
          <ExtLink href="https://atmarkit.itmedia.co.jp/ait/articles/2601/16/news001.html">
            resumen del estudio
          </ExtLink>
          ). La combinación que mejor nos funciona es la IA para leer y decidir y
          el robot o el flujo para ejecutar. Lo explicamos en{" "}
          <IntLink href="/blog/agentes-de-ia-y-rpa-como-se-combinan">
            agentes de IA y RPA: cómo se combinan
          </IntLink>{" "}
          y en{" "}
          <IntLink href="/blog/rpa-vs-ia-agentica">RPA vs IA agéntica</IntLink>.
          Si buscas quién lo construya, revisa nuestro servicio de{" "}
          <IntLink href="/es/chatbot">agentes de IA para empresas</IntLink>.
        </p>
      </section>

      <section id="medida" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Desarrollo a medida</h2>
        <p className={styles.p}>
          Cuando el problema deja de ser &quot;conectar sistemas&quot; y pasa a ser
          &quot;no existe un sistema que haga esto&quot;, ninguna plataforma de
          flujos lo resuelve bien. Un portal para tus clientes, un cotizador con
          la lógica de tu negocio o una app para el equipo en terreno son casos de
          desarrollo a medida.
        </p>
        <p className={styles.p}>
          Es la opción con más control y con más inversión inicial. Para decidir
          entre construir, comprar o adaptar un ERP, revisa{" "}
          <PostLink slug="software-a-medida-o-saas">
            software a medida o SaaS
          </PostLink>{" "}
          y nuestro servicio de{" "}
          <IntLink href="/es/desarrollo-software">desarrollo de software</IntLink>.
        </p>
      </section>

      <section id="tabla" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. Tabla comparativa</h2>
        <p className={styles.p}>
          Un resumen de cada opción. Los precios cambian seguido: revisa siempre
          la página oficial de cada herramienta antes de decidir.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Criterio</th>
                <th className={ui.th}>n8n</th>
                <th className={ui.th}>Make</th>
                <th className={ui.th}>RPA</th>
                <th className={ui.th}>A medida</th>
              </tr>
            </thead>
            <tbody>
              {comparacion.map((c, i) => (
                <tr key={i}>
                  <td className={`${ui.td} font-semibold text-white`}>{c.criterio}</td>
                  <td className={ui.td}>{c.n8n}</td>
                  <td className={ui.td}>{c.make}</td>
                  <td className={ui.td}>{c.rpa}</td>
                  <td className={ui.td}>{c.medida}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="produccion" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Del flujo de prueba a producción</h2>
        <p className={styles.p}>
          Armar un flujo que funciona una vez es rápido con cualquiera de estas
          herramientas. Lo difícil es que siga funcionando todos los días. Antes
          de confiarle un proceso real, revisa que tenga:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Manejo de errores: qué pasa si un sistema no responde o llega un dato
            raro, y a quién se avisa.
          </li>
          <li className={styles.li}>
            Monitoreo: un registro de cada ejecución y una alerta cuando algo
            falla. Lo detallamos en{" "}
            <IntLink href="/blog/como-monitorear-robots-rpa-en-produccion">
              cómo monitorear robots en producción
            </IntLink>
            .
          </li>
          <li className={styles.li}>
            Credenciales guardadas en un lugar seguro, con accesos de solo lo
            necesario.
          </li>
          <li className={styles.li}>
            Un responsable que lo mantenga cuando cambie una API, una pantalla o
            el proceso.
          </li>
        </ul>
        <div className={ui.callout}>
          <p className={styles.p}>
            Si el proceso toca dinero, datos de clientes o sistemas sin API, vale
            la pena que lo implemente alguien con experiencia en producción. Si
            es un flujo interno entre apps en la nube, probablemente tu equipo
            pueda hacerlo con n8n o Make.
          </p>
        </div>
        <p className={styles.p}>
          Para elegir el primer proceso, sirve{" "}
          <IntLink href="/blog/como-priorizar-que-procesos-automatizar">
            cómo priorizar qué procesos automatizar
          </IntLink>
          . Y si quieres revisar tu caso con nosotros,{" "}
          <IntLink href="/es/contact-us?servicio=automatizacion&origen=blog-automatizar-procesos-con-ia-n8n-rpa-o-a-medida">escríbenos</IntLink>.
        </p>
      </section>

      <section id="faq" className="space-y-4 scroll-mt-24">
        <h2 className={styles.h2}>Preguntas frecuentes</h2>
        <div className="my-2">
          {faqs.map((f, i) => (
            <details key={i} className={ui.faqItem} open={i === 0}>
              <summary className={ui.faqQ}>
                <span>{f.q}</span>
                <span className="text-accent text-2xl font-light flex-shrink-0">
                  +
                </span>
              </summary>
              <div className={ui.faqA}>{f.a}</div>
            </details>
          ))}
        </div>
      </section>
    </>
  ),
};
