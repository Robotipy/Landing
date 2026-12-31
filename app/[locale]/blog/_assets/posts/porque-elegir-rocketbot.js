import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles.js";
import thumbnail from "@/public/blog/porque-elegir-rocketbot/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);

const faqs = [
  {
    q: "¿Qué es Rocketbot?",
    a: "Rocketbot es una plataforma de RPA nacida en Latinoamérica para construir robots de software que hacen tareas repetitivas en sistemas como SAP, Excel o portales web. Es nativa en Python y corre en Linux, Windows y macOS.",
  },
  {
    q: "¿En qué se diferencia el licenciamiento de Rocketbot del de UiPath?",
    a: "Las herramientas tradicionales como UiPath o Automation Anywhere cobran una licencia por robot y cada robot ocupa una máquina. Con Rocketbot, una sola licencia On-Premise L permite ejecutar hasta 10 procesos en paralelo en la misma máquina, lo que baja el costo total cuando escalas.",
  },
  {
    q: "¿Quién implementa Rocketbot en Chile?",
    a: "Robotipy implementa Rocketbot en Chile como Platinum Partner del fabricante, el tier más alto de certificación, con más de 80 proyectos en la región. Su fundador, Danilo Toro, fue desarrollador de Rocketbot durante 6 años.",
  },
  {
    q: "¿Cuánto cuesta implementar Rocketbot?",
    a: "En Robotipy, el desarrollo de un proyecto de automatización cuesta en promedio USD 6.000. A eso se suma una licencia de USD 2.640 solo si tu empresa todavía no tiene una propia.",
  },
];

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
};

export const post = {
  slug: "porque-elegir-rocketbot",
  locale: "es",
  title: "¿Por qué elegir Rocketbot? Ventajas, licencias y partner en Chile",
  description:
    "Rocketbot corre hasta 10 procesos en paralelo con una licencia, es nativo en Python y funciona en Linux. Sus ventajas frente a UiPath y quién lo implementa en Chile.",
  keywords: [
    "rocketbot",
    "rocketbot partner",
    "rocketbot vs uipath",
    "implementar rocketbot chile",
    "rpa rocketbot",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.rpa),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-01-01",
  updatedAt: "2026-12-07",
  image: {
    src: thumbnail,
    urlRelative: "/blog/porque-elegir-rocketbot/header.jpeg",
    alt: "Por qué elegir Rocketbot para automatizar procesos",
  },
  faq: faqs,
  cta: {
    titulo: "¿Pagas licencias de RPA que penalizan tu escalabilidad?",
    texto: "Evaluamos tu ecosistema y te mostramos el ahorro de TCO con Rocketbot.",
    botonLabel: "Agenda una evaluación técnica",
    botonUrl: "/es/contact-us",
    linkLabel: "Conoce RPA con Rocketbot",
    linkUrl: "/es/rpa",
  },
  content: (
    <>
      <section className="space-y-3">
        <p className={styles.p}>
        Si llevas tiempo en el mundo de la automatización, seguramente te has topado con la "paradoja de la escalabilidad": empiezas automatizando un par de procesos con resultados increíbles, pero cuando quieres escalar a toda la empresa, los costos de licencias e infraestructura se disparan, comiéndose tu ROI.
        </p>
        <p className={styles.p}>
        Aquí es donde entra <strong>Rocketbot</strong>. No es solo otra herramienta de RPA; es una reingeniería completa de cómo pensamos la automatización. Mientras los gigantes como UiPath o Automation Anywhere te cobran por cada robot, Rocketbot te cobra por productividad. Si estás decidiendo entre las dos plataformas más pedidas, revisa nuestra comparativa <IntLink href="/blog/rocketbot-vs-uipath">Rocketbot vs UiPath</IntLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className={styles.h3}>Se eliminó el Modelo "1 Bot = 1 Máquina" (Y tu presupuesto lo agradecerá)</h3>
        <p className={styles.p}>
        El estándar de la industria ha sido siempre cobrarte una licencia por cada robot, y ese robot bloquea una máquina completa mientras trabaja. Si quieres hacer tres cosas a la vez, necesitas tres licencias y tres máquinas. Eso es el pasado.
        </p>
        <p className={styles.p}>
        Rocketbot introduce una arquitectura de Procesamiento Paralelo.
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
          ¿Qué significa? Que bajo una sola licencia (como la On-Premise L), puedes ejecutar hasta 10 procesos simultáneamente en una misma máquina.
          </li>
          <li className={styles.li}>
          El Impacto: Imagina triplicar tu fuerza de trabajo digital sin pagar de más en licencias de software. Esto reduce drásticamente tu TCO (Costo Total de Propiedad) y hace viable automatizar procesos que antes eran demasiado costosos.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className={styles.h3}>Python en el ADN: Flexibilidad sin "Cajas Negras"</h3>
        <p className={styles.p}>
        Mientras otros te encierran en ecosistemas propietarios basados en .NET, Rocketbot es nativo en Python.
        </p>
        <ol className={styles.ol}>
          <li className={styles.li}>
          <strong className={styles.strong}>Para los Desarrolladores:</strong> Acceso directo al ecosistema de programación más grande del mundo. 
          ¿Necesitas usar una librería avanzada de Machine Learning como TensorFlow o manipular datos masivos con Pandas? 
          En Rocketbot es nativo. No necesitas comprar "skills" extra ni complementos costosos de IA. <strong>Los módulos son de código abierto</strong>.
          </li>
          <li className={styles.li}>
          <strong className={styles.strong}>Para el Negocio:</strong> Significa que tus robots son más inteligentes, más rápidos y capaces de adaptarse a cualquier tecnología nueva que aparezca mañana, sin depender del roadmap de un proveedor cerrado.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h3 className={styles.h3}>¿Servidores Linux? Sí, por favor</h3>
        <p className={styles.p}>
          La mayoría de los RPAs tradicionales te obligan a usar servidores Windows. Eso significa pagar licencias de Windows Server, consumir más recursos de hardware y lidiar con actualizaciones constantes.
        </p>
        <p className={styles.p}>
        <strong className={styles.strong}>Rocketbot</strong> es verdaderamente <strong className={styles.strong}>Multiplataforma.</strong> Corre nativamente en Linux, Windows y MacOS.
        </p>
      </section>
      <section className="space-y-3">
        <h3 className={styles.h3}>Soporte que Entiende tu Idioma y tu Cultura</h3>
        <p className={styles.p}>
          Seamos honestos, cuando tienes un problema crítico en producción, no quieres abrir un ticket que será respondido en 48 horas desde un huso horario opuesto.
        </p>
        <p className={styles.p}>
        <strong className={styles.strong}>Rocketbot</strong>, con sus raíces en Latinoamérica, ofrece un soporte técnico que ha sido calificado con 9.1/10 en G2, superando a competidores globales.
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Cercanía: Soporte en español directo con el equipo de desarrollo de Rocketbot, en tu zona horaria y con una comprensión real de cómo operan los negocios en la región.
          </li>
          <li className={styles.li}>Comunidad: Una red creciente de partners y desarrolladores que comparten soluciones reales para problemas locales.
          </li>
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className={styles.h2}>¿Quién implementa Rocketbot en Chile?</h2>
        <p className={styles.p}>
          Rocketbot se implementa a través de su red de partners. Robotipy es{" "}
          <IntLink href="/es/rocketbot">Platinum Partner de Rocketbot</IntLink>, el
          nivel más alto del programa, con más de 80 proyectos de automatización
          en la región. Danilo Toro, nuestro fundador, fue desarrollador de
          Rocketbot durante 6 años, así que conocemos la plataforma por dentro.
        </p>
        <p className={styles.p}>
          Trabajamos con empresas en{" "}
          <IntLink href="/es/rocketbot/chile">Chile</IntLink> y{" "}
          <IntLink href="/es/rocketbot/argentina">Argentina</IntLink>. Si quieres
          saber qué exige el tier Platinum, lo explicamos en{" "}
          <IntLink href="/blog/robotipy-platinum-partner-rocketbot">
            Robotipy es Platinum Partner de Rocketbot
          </IntLink>
          , y si estás armando presupuesto, en{" "}
          <IntLink href="/blog/cuanto-cuesta-automatizar-un-proceso">
            cuánto cuesta automatizar un proceso
          </IntLink>{" "}
          está el detalle de desarrollo, licencia y soporte.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className={styles.h3}>Casos de Éxito que Hablan por Sí Solos
        </h3>
        <p className={styles.p}>
        No tienes que confiar solo en nuestra palabra. Grandes corporaciones ya han validado el modelo:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}><a href="https://www.agrosuper.cl/" target="_blank">Agrosuper:</a> Transformó su logística ahorrando más de 200,000 horas-hombre y acelerando sus procesos 5 veces.
          </li>
          <li className={styles.li}><a href="https://www.consorcio.cl/" target="_blank">Consorcio:</a> Logró un 100% de uso de sus licencias, generando ahorros anuales superiores a $109,000 USD al automatizar procesos críticos en el sector financiero.
          </li>
          <li className={styles.li}><a href="https://www.latamairlines.com/" target="_blank">LATAM Airlines:</a> Utiliza la tecnología para optimizar operaciones críticas en un mercado de alta demanda.
          </li>
        </ul>
      </section>
      <section className="space-y-3">
        <h3 className={styles.h3}>¿El veredicto?
        </h3>
        <p className={styles.p}>
        Si buscas una herramienta que te permita escalar sin penalizarte, que te dé la libertad técnica de Python y que te ofrezca un soporte cercano de clase mundial, la respuesta es clara.
        </p>
        <p className={styles.p}>Rocketbot no es solo una alternativa económica; es la evolución lógica del RPA hacia un modelo más eficiente, abierto y escalable.</p>
        <p className={styles.p}>Deja de pagar costos de licencias que penalizan tu escalabilidad.
          Agenda una evaluación técnica de tu ecosistema actual y recibe una propuesta concreta que demuestra la reducción inmediata en tu Costo Total de Propiedad (TCO) gracias a la arquitectura de <a href="https://rocketbot.io/" target="_blank">Rocketbot</a>.</p>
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
