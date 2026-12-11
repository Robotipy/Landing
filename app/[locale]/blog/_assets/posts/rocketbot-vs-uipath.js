import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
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
    a: "Depende de cuántos procesos vas a correr y de qué plan de UiPath compares. UiPath publica un plan Basic desde US$25 al mes con un límite de 2 robots, y los planes Standard y Enterprise se cotizan con su equipo de ventas. Con Rocketbot, una licencia On-Premise L permite ejecutar hasta 10 procesos en paralelo en una misma máquina, y en Robotipy la licencia cuesta USD 2.500. Para comparar en serio, pide a ambos una cotización por el mismo número de procesos simultáneos y suma la implementación y el soporte.",
  },
  {
    q: "¿Puedo migrar mis robots de UiPath a Rocketbot?",
    a: "No hay una conversión automática entre las dos plataformas: los flujos se reconstruyen. Lo que sí se reutiliza es el trabajo de análisis, la documentación del proceso, las reglas de negocio y los casos de prueba. Conviene migrar primero un proceso de volumen medio y medir el resultado antes de mover el resto.",
  },
  {
    q: "¿Cuál es mejor para una empresa mediana en Chile o Argentina?",
    a: "Si tu equipo trabaja en español, necesita soporte en tu zona horaria y quiere escalar procesos sin sumar una máquina por robot, Rocketbot suele calzar mejor. Si tu casa matriz ya estandarizó UiPath o necesitas su suite de pruebas automatizadas, lo razonable es seguir con UiPath. Robotipy ha trabajado con ambas.",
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
    "Por licencia de máquina; la On-Premise L ejecuta hasta 10 procesos en paralelo en un mismo equipo",
    "Por usuario y por robot, según el plan",
  ],
  [
    "Precio publicado",
    "Licencia de USD 2.500 cotizada por Robotipy (partner)",
    "Community gratis; Basic desde US$25 al mes (hasta 2 robots); Standard y Enterprise a cotizar",
  ],
  [
    "Lenguaje de base",
    "Python, con módulos de código abierto",
    ".NET (expresiones en VB.NET o C#)",
  ],
  [
    "Orquestación",
    "Orquestador de Rocketbot en planes Entry, Standard, Enterprise y Corporate",
    "Orchestrator en la nube de UiPath; instalación propia en Standard y Enterprise",
  ],
  [
    "Soporte y partners",
    "Fabricante latinoamericano, soporte en español y en tu zona horaria",
    "Fabricante global con red de partners en la región",
  ],
];

const slug = "rocketbot-vs-uipath";

export const post = {
  slug,
  locale: "es",
  title: "Rocketbot vs UiPath: licencias, costos y cuál conviene en Chile y Argentina",
  description:
    "Comparamos Rocketbot y UiPath en modelo de licencia, precio publicado, lenguaje, orquestación y soporte, con criterios para decidir cuál conviene a tu empresa.",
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
    botonUrl: "/contact-us",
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
          (consultada el 11 de diciembre de 2026). Los de Rocketbot, de nuestra
          experiencia como partner.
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
          Rocketbot permite ejecutar hasta 10 procesos en paralelo en una misma
          máquina con una licencia On-Premise L. Para una empresa mediana con
          varios procesos de volumen bajo o medio, eso significa menos
          servidores y menos licencias que administrar.
        </p>
        <p className={styles.p}>
          UiPath publica un plan Community gratuito, un plan Basic desde US$25
          al mes con un máximo de 2 robots, y planes Standard y Enterprise sin
          precio publicado (se cotizan con su equipo de ventas). Su licencia se
          organiza por usuarios y robots. Para comparar en serio, pide a los dos
          una cotización por el mismo número de procesos corriendo al mismo
          tiempo.
        </p>
        <div className={ui.callout}>
          <p className={ui.calloutTitle}>Lo que cuesta un proyecto con Robotipy</p>
          <p className={styles.p}>
            Un proyecto de automatización con Rocketbot cuesta en promedio USD
            6.000 e incluye un mes de trabajo y la marcha blanca. La licencia de
            USD 2.500 solo se suma si tu empresa no tiene una propia, y el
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
          repartir la carga y revisar ejecuciones. El de Rocketbot se ofrece en
          planes Entry, Standard, Enterprise y Corporate. UiPath ofrece su
          Orchestrator en su nube y, en los planes Standard y Enterprise,
          también instalado en tus propios servidores.
        </p>
        <p className={styles.p}>
          En IA, UiPath empaqueta varias capacidades dentro de su plataforma.
          En Rocketbot la IA entra por Python y por módulos que se conectan a
          modelos externos. Si quieres ver cómo se combinan robots y agentes en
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
            Quieres correr varios procesos en paralelo sin sumar una máquina por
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
          <IntLink href="/rocketbot/chile">Rocketbot en Chile</IntLink> y en{" "}
          <IntLink href="/rpa">nuestra página de RPA</IntLink> tienes el detalle
          de cómo trabajamos, y en{" "}
          <IntLink href="/blog/porque-elegir-rocketbot">
            por qué elegir Rocketbot
          </IntLink>{" "}
          explicamos sus diferencias técnicas con más calma.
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
