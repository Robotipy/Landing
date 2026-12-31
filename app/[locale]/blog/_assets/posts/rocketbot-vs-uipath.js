import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/rocketbot-vs-uipath/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);
const ExtLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener" className={linkCls}>
    {children}
  </a>
);

const faqs = [
  {
    q: "¿Rocketbot es más barato que UiPath?",
    a: "Para operar varios robots en producción, sí suele serlo, porque Rocketbot no cobra por robot. Su plan Entry cuesta USD 7.990 al año e incluye 5 automatizaciones en paralelo, 2 licencias de desarrollo, el orquestador y la IA: si cada robot tarda una hora, son hasta 120 ejecuciones al día. El plan Basic de UiPath, desde US$25 al mes, permite como máximo 2 robots y un número limitado de usuarios, y los planes Standard y Enterprise no tienen precio publicado. Para comparar en serio, pide a UiPath una cotización por la misma cantidad de robots en paralelo, con orquestador e IA incluidos.",
  },
  {
    q: "¿Qué alternativas más baratas a UiPath hay en Latinoamérica?",
    a: "Las más evaluadas son Rocketbot, que cobra por automatizaciones en paralelo y no por robot (plan Entry de USD 7.990 al año con 5 en paralelo); Microsoft Power Automate, con robots desatendidos a USD 150 por robot al mes en pago anual; y herramientas de código abierto como Robot Framework, con licencia gratis pero orquestación y soporte a tu cargo. Para procesos entre aplicaciones con API, n8n o Make pueden bastar sin RPA.",
  },
  {
    q: "Quiero dejar UiPath, pero no tengo equipo para hacer los robots. ¿Quién me ayuda?",
    a: "Una empresa que construya los robots y se quede a cargo de mantenerlos. En Robotipy lo hacemos con Rocketbot, UiPath y Power Automate en Chile y Argentina: cada proceso cuesta en promedio USD 6.000, con un mes de marcha blanca y 2 meses de garantía, y el soporte mensual, opcional, parte en USD 300. Antes de migrar conviene un inventario de los robots actuales, porque algunos salen más baratos si se mantienen donde están.",
  },
  {
    q: "¿Puedo migrar mis robots de UiPath a Rocketbot?",
    a: "No hay una conversión automática entre las dos plataformas: los flujos se reconstruyen. Lo que sí se reutiliza es el trabajo de análisis, la documentación del proceso, las reglas de negocio y los casos de prueba. Conviene migrar primero un proceso de volumen medio y medir el resultado antes de mover el resto.",
  },
  {
    q: "¿Cuál es mejor para una empresa mediana en Chile o Argentina?",
    a: "Si tu equipo trabaja en español, necesita soporte en tu zona horaria y quiere escalar procesos sin pagar por cada robot, Rocketbot suele calzar mejor. Si tu casa matriz ya estandarizó UiPath o necesitas su suite de pruebas automatizadas, lo razonable es seguir con UiPath. Robotipy ha trabajado con ambas.",
  },
  {
    q: "¿Quién implementa Rocketbot en Chile y Argentina?",
    a: "Robotipy es Platinum Partner de Rocketbot, el nivel más alto de su programa, con más de 80 proyectos de automatización. Un proyecto típico cuesta en promedio USD 6.000 e incluye un mes de trabajo y la marcha blanca; la licencia solo se suma si tu empresa no tiene una propia.",
  },
];

const ui = {
  table: "w-full border-collapse my-2 text-[15px]",
  th: "bg-primary text-white text-left text-[13px] font-semibold px-4 py-3 border-b border-white/10",
  td: "px-4 py-3 border-b border-white/10 text-white/90 align-top",
  callout: "rounded-xl border-l-4 border-accent bg-accent/10 p-5 my-7",
  calloutTitle: "text-xs uppercase tracking-widest font-bold mb-2 text-accent",
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
};

const rows = [
  [
    "Modelo de licencia",
    "Por plan anual según cuántas automatizaciones corren en paralelo, no por robot",
    "Por usuario y por robot, según el plan",
  ],
  [
    "Precio publicado",
    "Entry USD 7.990 al año (5 en paralelo); Standard USD 14.990 (20); Enterprise USD 24.990 (50); Corporate USD 49.990 (200)",
    "Community gratis; Basic desde US$25 al mes (hasta 2 robots); Standard y Enterprise a cotizar",
  ],
  [
    "Qué incluye el plan",
    "RPA Studio, orquestador, IA (AI Studio), Saturn Studio, Xperience y Nexus en todos los planes; Entry trae 2 licencias de desarrollo",
    "Varía según el plan; Basic limita usuarios y robots",
  ],
  [
    "Lenguaje de base",
    "Python, con módulos de código abierto",
    ".NET (expresiones en VB.NET o C#)",
  ],
  [
    "Orquestación",
    "Orquestador incluido en todos los planes; RPA Studio corre en tus servidores",
    "Orchestrator en la nube de UiPath; instalación propia en Standard y Enterprise",
  ],
  [
    "Soporte y partners",
    "Fabricante latinoamericano; soporte por Slack con respuesta en 60 min (Entry) a 15 min (Corporate)",
    "Fabricante global con red de partners en la región",
  ],
];

const slug = "rocketbot-vs-uipath";

export const post = {
  slug,
  locale: "es",
  title: "Rocketbot vs UiPath: licencias, costos y cuál conviene en Chile y Argentina",
  description:
    "Comparamos Rocketbot y UiPath en licencia, precio publicado, lenguaje, orquestación y soporte, y otras alternativas más baratas como Power Automate y el código abierto.",
  keywords: [
    "rocketbot vs uipath",
    "uipath vs rocketbot",
    "alternativa a uipath",
    "rocketbot precio",
    "comparativa herramientas rpa",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.rpa),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-12-11",
  image: {
    src: thumbnail,
    urlRelative: "/blog/rocketbot-vs-uipath/header.jpeg",
    alt: "Rocketbot vs UiPath: comparativa de licencias, costos y soporte",
  },
  faq: faqs,
  cta: {
    titulo: "¿Rocketbot o UiPath para tu proceso?",
    texto:
      "Revisamos sin costo tu proceso y te decimos qué herramienta conviene, cuánto costaría y si de verdad justifica automatizarlo.",
    botonLabel: "Evaluar mi proceso",
    botonUrl: "/es/contact-us?servicio=automatizacion&origen=blog-rocketbot-uipath",
    linkLabel: "Cuánto cuesta automatizar un proceso",
    linkUrl: "/blog/cuanto-cuesta-automatizar-un-proceso",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Si estás eligiendo una plataforma de RPA en Chile o Argentina, lo más
          probable es que la decisión termine entre UiPath, el fabricante más
          conocido del mercado, y Rocketbot, la plataforma latinoamericana que
          usan muchas empresas medianas de la región.
        </p>
        <p className={styles.p}>
          Te lo decimos de entrada: Robotipy es Platinum Partner de Rocketbot y
          Danilo Toro, nuestro fundador, trabajó seis años desarrollando esa
          plataforma. También hemos implementado proyectos con UiPath. Por eso
          en esta comparación separamos lo que es dato publicado de lo que es
          nuestra opinión, y te decimos en qué casos UiPath es la mejor opción.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Rocketbot vs UiPath en una tabla</h2>
        <p className={styles.p}>
          Los datos de UiPath vienen de su{" "}
          <ExtLink href="https://www.uipath.com/pricing">
            página de precios
          </ExtLink>{" "}
          y los de Rocketbot, de su{" "}
          <ExtLink href="https://www.rocketbot.com/planes/">
            página de planes y precios
          </ExtLink>
          , ambas consultadas el 11 de diciembre de 2026. Los precios son
          anuales en dólares y no incluyen impuestos.
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Criterio</th>
                <th className={ui.th}>Rocketbot</th>
                <th className={ui.th}>UiPath</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([c, r, u]) => (
                <tr key={c}>
                  <td className={`${ui.td} font-semibold text-white`}>{c}</td>
                  <td className={ui.td}>{r}</td>
                  <td className={ui.td}>{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>1. Licencias: dónde se va el presupuesto</h2>
        <p className={styles.p}>
          La diferencia que más pesa en el costo total está en cómo se cuenta
          cada robot. En el modelo clásico, cada robot ocupa una máquina
          mientras trabaja: si quieres correr tres procesos a la vez, necesitas
          tres licencias y tres equipos.
        </p>
        <p className={styles.p}>
          Rocketbot no cobra por robot. Sus planes se miden por cuántas
          automatizaciones pueden correr al mismo tiempo, y un mismo cupo se
          reutiliza durante todo el día. El plan Entry, de USD 7.990 al año,
          permite 5 automatizaciones en paralelo: si cada robot tarda una hora,
          son hasta 120 ejecuciones diarias (5 por 24 horas) sin pagar más. El
          plan incluye además 2 licencias de desarrollo, el orquestador y los
          créditos de IA.
        </p>
        <p className={styles.p}>
          En UiPath, el precio que aparece primero es el plan Basic, desde US$25
          al mes. Parece más barato, pero ese plan permite como máximo 2 robots
          y un número limitado de usuarios, y UiPath avisa en la misma página
          que lo va a reemplazar por una oferta nueva. Para operar robots en
          producción a mayor escala están los planes Standard y Enterprise, que
          no tienen precio publicado: se cotizan con su equipo de ventas. Para
          comparar en serio, pide a UiPath una cotización por la misma cantidad
          de robots en paralelo, con orquestador e IA incluidos, y ponla al
          lado del plan de Rocketbot que te corresponda.
        </p>
        <div className={ui.callout}>
          <p className={ui.calloutTitle}>Lo que cuesta un proyecto con Robotipy</p>
          <p className={styles.p}>
            Un proyecto de automatización con Rocketbot cuesta en promedio USD
            6.000 e incluye un mes de trabajo y la marcha blanca. La licencia
            de Rocketbot solo se suma si tu empresa no tiene una propia, y el
            soporte mensual es opcional, desde USD 300. El desglose completo
            está en{" "}
            <IntLink href="/blog/cuanto-cuesta-automatizar-un-proceso">
              cuánto cuesta automatizar un proceso
            </IntLink>
            .
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>2. Python o .NET: quién va a mantener los robots</h2>
        <p className={styles.p}>
          Rocketbot está construido sobre Python y sus módulos son de código
          abierto. Si un proceso necesita leer un Excel con Pandas, llamar a una
          API o usar un modelo de IA, tu equipo puede hacerlo con librerías que
          ya conoce.
        </p>
        <p className={styles.p}>
          UiPath usa .NET, y las expresiones de sus flujos se escriben en
          VB.NET o C#. Si tu área de TI ya trabaja en el ecosistema Microsoft,
          eso juega a favor de UiPath. Antes de decidir, pregunta quién va a
          mantener los robots en dos años y qué lenguaje maneja esa persona.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>3. Orquestación e IA</h2>
        <p className={styles.p}>
          Las dos plataformas tienen un orquestador para programar robots,
          repartir la carga y revisar ejecuciones. El de Rocketbot viene incluido
          en todos sus planes, junto con AI Studio para la IA. UiPath ofrece su
          Orchestrator en su nube y, en los planes Standard y Enterprise,
          también instalado en tus propios servidores.
        </p>
        <p className={styles.p}>
          En IA, cada plan de Rocketbot trae un total de créditos de AI Studio
          al año (25 millones en Entry), y desde Standard puedes conectar tu
          propio modelo externo. UiPath también integra capacidades de IA en
          su plataforma, según el plan que contrates. Si quieres ver cómo se combinan robots y agentes en
          la práctica, lo explicamos en{" "}
          <IntLink href="/blog/rpa-vs-ia-agentica">RPA vs IA agéntica</IntLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>4. Soporte e idioma</h2>
        <p className={styles.p}>
          Cuando un robot se cae a fin de mes, importa a quién llamas y a qué
          hora te responde. Rocketbot es un fabricante latinoamericano, con
          soporte en español y en la zona horaria de Chile y Argentina. UiPath
          es un fabricante global y en la región trabaja con una red de
          partners, así que la calidad del soporte depende bastante del partner
          que elijas.
        </p>
        <p className={styles.p}>
          En ambos casos, revisa el nivel del partner y pide el nombre de quien
          va a trabajar en tu proyecto. Dejamos una lista de preguntas en{" "}
          <IntLink href="/blog/como-elegir-un-partner-de-rpa-en-latam">
            cómo elegir un partner de RPA en LatAm
          </IntLink>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          Otras alternativas a UiPath y Automation Anywhere
        </h2>
        <p className={styles.p}>
          Si buscas algo más barato que UiPath o Automation Anywhere, Rocketbot
          no es la única opción. Estas son las otras que más se evalúan en la
          región:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <strong className={styles.strong}>Microsoft Power Automate:</strong>{" "}
            el plan Premium cuesta USD 15 por usuario al mes e incluye robots de
            escritorio en modo asistido; para robots desatendidos, el plan
            Process cuesta USD 150 por robot al mes, ambos con pago anual
            (según la{" "}
            <ExtLink href="https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing">
              página de precios de Microsoft
            </ExtLink>
            ). Calza si tu empresa ya trabaja en Microsoft 365 y tienes pocos
            procesos. Como referencia, 5 robots desatendidos suman USD 9.000 al
            año, y el plan Entry de Rocketbot, con 5 automatizaciones en
            paralelo, cuesta USD 7.990.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Robot Framework y otras herramientas de código abierto:</strong>{" "}
            la licencia es gratis, pero el orquestador, el monitoreo y el
            soporte los armas y los mantienes tú. Sirven si tienes un equipo de
            desarrollo propio con tiempo para eso.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>n8n o Make:</strong> conectan
            aplicaciones que tienen API, pero no operan pantallas como un robot
            de RPA. Lo comparamos en{" "}
            <PostLink slug="automatizar-procesos-con-ia-n8n-rpa-o-a-medida">
              automatizar procesos con IA: n8n, RPA o desarrollo a medida
            </PostLink>
            .
          </li>
        </ul>
        <p className={styles.p}>
          La licencia es solo una parte del costo. Suma el desarrollo, la
          puesta en producción y quién mantiene los robots cuando cambia una
          pantalla, y compara las alternativas con la misma cantidad de
          procesos.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuándo elegir UiPath</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Tu casa matriz ya estandarizó UiPath y necesitas usar la misma
            plataforma.
          </li>
          <li className={styles.li}>
            Tu equipo de TI trabaja en .NET y ya tiene personas certificadas en
            UiPath.
          </li>
          <li className={styles.li}>
            Necesitas su suite de pruebas automatizadas (Test Cloud) además de
            RPA.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuándo elegir Rocketbot</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Quieres correr varios procesos en paralelo sin pagar por cada
            robot.
          </li>
          <li className={styles.li}>
            Tu equipo maneja Python o prefieres que los robots no dependan de un
            lenguaje propietario.
          </li>
          <li className={styles.li}>
            Necesitas soporte en español y en tu zona horaria, con un partner
            local en Chile o Argentina.
          </li>
        </ul>
        <p className={styles.p}>
          Si te inclinas por Rocketbot, en{" "}
          <IntLink href="/es/rocketbot/chile">Rocketbot en Chile</IntLink> y en{" "}
          <IntLink href="/es/rpa">nuestra página de RPA</IntLink> tienes el detalle
          de cómo trabajamos, y en{" "}
          <IntLink href="/blog/porque-elegir-rocketbot">
            por qué elegir Rocketbot
          </IntLink>{" "}
          explicamos sus diferencias técnicas con más calma.
        </p>
      </section>

      <section id="sin-equipo" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>
          Si no tienes equipo para hacer los robots
        </h2>
        <p className={styles.p}>
          Entonces la licencia es la segunda decisión. La primera es quién los
          construye y quién responde cuando fallan. Una plataforma gratuita sale
          cara si nadie en tu empresa puede arreglarla un lunes a las ocho.
        </p>
        <p className={styles.p}>
          Pide a cada proveedor dos números separados: cuánto cuesta construir o
          migrar cada proceso y cuánto se paga al mes por monitorearlo y
          ajustarlo. Con nosotros, construir cuesta en promedio USD 6.000 por
          proceso, con un mes de marcha blanca y 2 meses de garantía, y el soporte
          parte en USD 300 al mes. Un presupuesto de USD 500
          mensuales alcanza para operar algunos robots, pero no para pagar
          además la migración.
        </p>
        <p className={styles.p}>
          Trabajamos con Rocketbot, UiPath y Power Automate, así que se puede
          mantener lo que ya funciona y mover solo lo que se paga. El detalle de
          qué incluye está en{" "}
          <IntLink href="/es/rpa-administrado">
            hacemos y mantenemos los robots de tu empresa
          </IntLink>
          .
        </p>
      </section>

      <section className="space-y-4">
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
