import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import thumbnail from "@/public/blog/cuanto-cuesta-un-agente-de-ia/header.jpeg";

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
    q: "¿Cuánto cuesta un agente de IA para WhatsApp?",
    a: "Tiene tres costos separados: la construcción o configuración, la plataforma y el consumo, que suma el modelo de IA y los mensajes de WhatsApp. En las referencias publicadas en 2026 que revisamos, un agente simple va de USD 2.000 a 12.000 de construcción, y uno conectado al ERP o al CRM parte cerca de USD 8.000 y puede pasar de USD 40.000.",
  },
  {
    q: "¿WhatsApp cobra por los mensajes que responde el agente?",
    a: "Sí, sobre cierto volumen. Desde el 1 de octubre de 2026, Meta da 1.000 mensajes de servicio gratis al mes por cada número de empresa y cobra desde el mensaje 1.001. Los mensajes que te escriben los clientes no se cobran.",
  },
  {
    q: "¿Cuánto cuesta mantener un agente de IA?",
    a: "Las referencias que revisamos van desde USD 150 al mes en agentes simples hasta 2 millones de pesos chilenos al mes cuando el proveedor se encarga de la operación y el monitoreo. Pide que la propuesta diga qué incluye: consumo, corrección de respuestas, actualización de la información y soporte.",
  },
  {
    q: "¿Por qué Robotipy no publica un precio fijo de agentes de IA?",
    a: "Porque depende de cuántos sistemas consulta, si ejecuta acciones y cuántas conversaciones atiende. El diagnóstico inicial no se cobra, y la propuesta separa la construcción, la plataforma y el consumo mensual.",
  },
];

const referencias = [
  {
    alcance: "Agente simple, un canal o hasta dos sistemas",
    construccion: "USD 2.000 a 5.000 en Argentina; USD 5.000 a 12.000 en Chile",
    mensual: "USD 150 a 300 en Chile",
    fuentes: ["develop", "ecosistema"],
  },
  {
    alcance: "Agente en WhatsApp, web y correo",
    construccion: "USD 5.000 a 15.000 en Argentina",
    mensual: "Modelos de IA, USD 50 a 500; nube, USD 30 a 200",
    fuentes: ["develop"],
  },
  {
    alcance: "Agente conectado a ERP o CRM",
    construccion: "USD 8.000 a 30.000 en Argentina; USD 20.000 a 45.000 en Chile",
    mensual: "USD 400 a 800 en Chile",
    fuentes: ["develop", "ecosistema"],
  },
  {
    alcance: "Agente que ejecuta varios pasos",
    construccion: "CLP $8.000.000 a $25.000.000 más IVA",
    mensual: "Operación y monitoreo, CLP $500.000 a $2.000.000",
    fuentes: ["yourdevs"],
  },
  {
    alcance: "Empresas de 16 a 100 personas",
    construccion: "USD 3.000 a 15.000 en Argentina",
    mensual: "USD 300 a 1.500, con soporte y consumo",
    fuentes: ["iprofesional"],
  },
];

const fuentes = {
  develop: {
    nombre: "Develop Argentina (proveedor)",
    url: "https://developargentina.com/blog/agentes-ia-para-empresas-argentinas-guia-completa-2026",
  },
  ecosistema: {
    nombre: "El Ecosistema Startup (medio)",
    url: "https://ecosistemastartup.com/agentes-ia-en-chile-2026-costos-desde-5-000-usd/",
  },
  yourdevs: {
    nombre: "Yourdevs (proveedor)",
    url: "https://www.yourdevs.cl/blog/cuanto-cuesta-implementar-ia-chile-2026",
  },
  iprofesional: {
    nombre: "iProfesional (medio)",
    url: "https://www.iprofesional.com/tecnologia/461508-cuanto-cuesta-implementar-inteligencia-artificial-en-una-empresa",
  },
};

const factores = [
  {
    factor: "Sistemas que consulta",
    efecto:
      "Responder con documentos es lo más simple. Leer un ERP en línea exige conexión, permisos y pruebas.",
    pregunta: "¿Qué sistemas tienen API y cuáles no?",
  },
  {
    factor: "Informar o ejecutar",
    efecto:
      "Crear un pedido o cambiar un estado necesita validaciones, registro y aprobación de una persona en algunos casos.",
    pregunta: "¿Qué puede hacer solo y qué tiene que aprobar alguien?",
  },
  {
    factor: "Estado de la información",
    efecto:
      "Si las respuestas están en la cabeza de tres personas, escribirlas es parte del proyecto.",
    pregunta: "¿Dónde está escrito lo que hoy responde tu equipo?",
  },
  {
    factor: "Volumen de conversaciones",
    efecto: "Mueve el costo mensual más que el de construcción.",
    pregunta: "¿Cuántas conversaciones llegan al mes y cuántos mensajes tiene cada una?",
  },
  {
    factor: "Quién lo mantiene",
    efecto:
      "Alguien revisa respuestas, corrige y actualiza precios o políticas. Puede ser tu equipo o el proveedor.",
    pregunta: "¿Quién revisa las respuestas durante los primeros tres meses?",
  },
];

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
  table: "w-full min-w-[640px] border-collapse my-7 text-[15px] rounded-xl overflow-hidden",
  th: "bg-primary text-white text-left text-[13px] font-semibold px-4 py-3 border-b border-white/10",
  td: "px-4 py-3 border-b border-white/10 text-white/90 align-top",
};

const slug = "cuanto-cuesta-un-agente-de-ia";

export const post = {
  slug,
  locale: "es",
  title: "Cuánto cuesta un agente de IA para empresas en Chile y Argentina",
  description:
    "Precios publicados de agentes de IA en Chile y Argentina, qué cobra WhatsApp desde octubre de 2026, cuánto suma el modelo y qué pedir para comparar propuestas.",
  keywords: [
    "cuánto cuesta un agente de ia",
    "cuánto cuesta un agente de ia para whatsapp",
    "agente de ia precio",
    "agente de ia para whatsapp precio",
    "precio agente de ia para empresas",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-12",
  updatedAt: "2027-01-12",
  image: {
    src: thumbnail,
    urlRelative: "/blog/cuanto-cuesta-un-agente-de-ia/header.jpeg",
    alt: "Conversación con un agente de IA junto a un presupuesto con construcción, plataforma, consumo mensual y mantención",
  },
  faq: faqs,
  cta: {
    titulo: "¿Cuánto costaría en tu empresa?",
    texto:
      "Cuéntanos qué consultas recibes y qué sistemas usas. El diagnóstico inicial no se cobra y termina con una propuesta que separa construcción, plataforma y consumo.",
    botonLabel: "Cotizar un agente",
    botonUrl:
      "/es/contact-us?servicio=chatbot&origen=blog-costo-agentes&additionalInfo=Quiero+saber+cu%C3%A1nto+cuesta+un+agente+de+IA+para+mi+empresa.",
    linkLabel: "Agentes de IA para empresas",
    linkUrl: "/es/chatbot",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          En las referencias publicadas durante 2026 en Chile y Argentina, un
          agente de IA simple cuesta entre{" "}
          <strong className={styles.strong}>USD 2.000 y 12.000</strong> de
          construcción. Uno conectado al ERP o al CRM parte cerca de{" "}
          <strong className={styles.strong}>USD 8.000</strong> y puede pasar de
          USD 40.000. A eso se suma un costo mensual, que conviene pedir por
          separado.
        </p>
        <p className={styles.p}>
          Abajo están las cifras con su fuente, el cálculo del consumo mensual y
          lo que conviene pedir para que dos propuestas se puedan comparar.
        </p>
      </section>

      <section id="precios" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Precios publicados en Chile y Argentina</h2>
        <p className={styles.p}>
          Son valores que revisamos el 23 de diciembre de 2026. Dos fuentes son
          medios y dos son proveedores que venden el servicio, así que sirven
          como orden de magnitud. No son precios de Robotipy.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Alcance</th>
                <th className={ui.th}>Construcción</th>
                <th className={ui.th}>Costo mensual</th>
                <th className={ui.th}>Fuente</th>
              </tr>
            </thead>
            <tbody>
              {referencias.map((r) => (
                <tr key={r.alcance}>
                  <td className={`${ui.td} font-semibold`}>{r.alcance}</td>
                  <td className={ui.td}>{r.construccion}</td>
                  <td className={ui.td}>{r.mensual}</td>
                  <td className={ui.td}>
                    {r.fuentes.map((f) => (
                      <span key={f} className="block">
                        <ExtLink href={fuentes[f].url}>{fuentes[f].nombre}</ExtLink>
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          También hay plataformas por suscripción que configuras por tu cuenta,
          con un pago mensual menor. Funcionan bien para preguntas frecuentes y
          agenda. Se quedan cortas cuando la respuesta depende de un dato que
          vive en tu ERP.
        </p>
      </section>

      <section id="consumo" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. El consumo mensual: WhatsApp y el modelo de IA</h2>
        <h3 className={styles.h3}>Lo que cobra WhatsApp</h3>
        <p className={styles.p}>
          Hasta septiembre de 2026, responder a un cliente dentro de las 24
          horas no se cobraba. Eso cambió el 1 de octubre. Según la{" "}
          <ExtLink href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing">
            documentación de Meta
          </ExtLink>
          , cada número de empresa tiene 1.000 mensajes de servicio gratis al mes
          y paga desde el 1.001. El saldo que no usas no pasa al mes siguiente, y
          la tarifa depende del país de quien recibe el mensaje.
        </p>
        <p className={styles.p}>
          Se cuenta cada mensaje, no cada conversación. Si el agente responde
          seis veces en promedio, los 1.000 gratis alcanzan para unas 166
          conversaciones. Un agente que contesta en un solo mensaje completo sale
          más barato que uno que manda cuatro globos seguidos.
        </p>
        <h3 className={styles.h3}>Lo que cobra el modelo</h3>
        <p className={styles.p}>
          Los modelos se pagan por texto leído y escrito, medido en tokens. Un
          ejemplo con el{" "}
          <ExtLink href="https://platform.claude.com/docs/en/about-claude/pricing">
            precio publicado de Claude Sonnet 5.6
          </ExtLink>
          , USD 2 por millón de tokens leídos y USD 10 por millón escritos:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Supuesto: seis respuestas por conversación, y en cada una el agente
            lee 5.000 tokens de contexto y escribe 200.
          </li>
          <li className={styles.li}>
            Costo por conversación: cerca de USD 0,07.
          </li>
          <li className={styles.li}>
            Con 1.000 conversaciones al mes: unos USD 72, sin contar WhatsApp ni
            la plataforma.
          </li>
        </ul>
        <p className={styles.p}>
          El número sube si el agente revisa documentos largos o consulta varios
          sistemas en cada respuesta. Pide el cálculo con tu volumen real.
        </p>
      </section>

      <section id="factores" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Qué mueve el precio</h2>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Factor</th>
                <th className={ui.th}>Efecto</th>
                <th className={ui.th}>Responde esto antes de cotizar</th>
              </tr>
            </thead>
            <tbody>
              {factores.map((f) => (
                <tr key={f.factor}>
                  <td className={`${ui.td} font-semibold`}>{f.factor}</td>
                  <td className={ui.td}>{f.efecto}</td>
                  <td className={ui.td}>{f.pregunta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          Cuando el ERP no tiene API, un robot puede sacar los datos y dejarlos
          listos para el agente. Así funciona el{" "}
          <IntLink href="/blog/caso-exito-rpa-ia-mineria-costos">
            caso de costos en una minera
          </IntLink>
          , donde la gerencia pregunta por el gasto de un área y el agente
          responde con datos de SAP.
        </p>
      </section>

      <section id="comparar" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Qué pedir para comparar propuestas</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>
            Construcción, plataforma, consumo y mantención en líneas separadas.
          </li>
          <li className={styles.li}>
            El costo mensual estimado con tu volumen, y cuánto sería con el
            doble.
          </li>
          <li className={styles.li}>
            Quién paga las cuentas de Meta y del modelo, y a nombre de quién
            quedan.
          </li>
          <li className={styles.li}>
            Qué pasa cuando el agente no sabe la respuesta y quién recibe esa
            conversación.
          </li>
          <li className={styles.li}>
            Una prueba con preguntas reales de tus clientes antes de publicarlo.
          </li>
          <li className={styles.li}>
            Qué te llevas si cambias de proveedor: textos, flujos e historial.
          </li>
        </ol>
      </section>

      <section id="no-conviene" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Cuándo no se paga</h2>
        <p className={styles.p}>
          Gartner proyecta que para 2030 el costo por caso resuelto con IA
          generativa en atención al cliente{" "}
          <ExtLink href="https://www.gartner.com/en/newsroom/press-releases/2026-01-26-gartner-predicts-genai-cost-per-resolution-for-customer-service-will-exceed-offshore-human-agent-costs-by-2030">
            superará los USD 3
          </ExtLink>
          , más que muchos equipos humanos externalizados. Contar solo con el
          ahorro en sueldos es una mala base para decidir.
        </p>
        <p className={styles.p}>
          Con pocas consultas al mes, la mantención pesa más que lo que ahorras.
          Si la tarea sigue siempre las mismas reglas con datos ordenados, un
          robot de RPA suele ser más predecible; los costos están en{" "}
          <IntLink href="/blog/cuanto-cuesta-automatizar-un-proceso">
            cuánto cuesta automatizar un proceso
          </IntLink>
          . El agente se justifica cuando hay muchas preguntas parecidas pero
          escritas de mil formas, fuera de horario o con datos repartidos en
          varios sistemas.
        </p>
        <p className={styles.p}>
          Si estás en ese caso, revisa cómo construimos{" "}
          <IntLink href="/es/chatbot">agentes de IA para empresas</IntLink>, qué
          decide el agente y qué queda en manos de una persona.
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
