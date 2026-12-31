import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/agente-de-ia-para-whatsapp-business/header.jpeg";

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
    q: "¿WhatsApp Business tiene un agente de IA propio?",
    a: "Sí. Se llama Meta Business Agent y se activa en la app de WhatsApp Business, en Herramientas y luego Agente de IA. Meta anunció su llegada global en junio de 2026, pero la ayuda oficial de WhatsApp dice que está disponible en algunos países y para empresas seleccionadas, así que hay que revisar si aparece en tu cuenta.",
  },
  {
    q: "¿El agente de IA de WhatsApp Business es gratis?",
    a: "La ayuda de WhatsApp no publica un precio. Según TechCrunch, Meta planea cobrarlo dentro de algunos planes de la suscripción WhatsApp Business Premium, y a las empresas grandes según los tokens que usen. Si lo activas hoy sin costo, cuenta con que eso puede cambiar.",
  },
  {
    q: "¿Puedo conectar un agente de IA de WhatsApp con mi ERP o mi CRM?",
    a: "Con el agente de Meta, la ayuda oficial solo menciona el catálogo, el perfil, el sitio web y los datos del negocio. Para consultar stock, pedidos o facturas en tu ERP necesitas la API de WhatsApp Business y un agente construido con n8n, con una plataforma que tenga esa integración o a medida.",
  },
  {
    q: "¿Está permitido usar IA en la API de WhatsApp Business?",
    a: "Sí, para atender a tus propios clientes. Desde el 15 de enero de 2026 Meta prohíbe en la API los asistentes de IA de propósito general, como un ChatGPT dentro de WhatsApp. Meta aclaró que la regla no afecta a las empresas que usan IA para atención al cliente.",
  },
];

const opciones = [
  {
    opcion: "Meta Business Agent",
    donde: "En la app de WhatsApp Business",
    sabe: "Catálogo, perfil, sitio web, dirección y horario",
    costo: "Sin precio publicado. Meta planea cobrarlo en planes Premium",
    sirve: "Negocio con un solo teléfono y preguntas de horario, precios y despacho",
  },
  {
    opcion: "Plataforma por suscripción",
    donde: "En la API de WhatsApp, operada por el proveedor",
    sabe: "Lo que cargues en la plataforma y las integraciones que traiga",
    costo: "Mensualidad publicada, más el consumo de mensajes",
    sirve: "Equipo de atención o ventas con varias personas y consultas repetidas",
  },
  {
    opcion: "n8n o Make",
    donde: "En la API de WhatsApp, con flujos que arma tu equipo",
    sabe: "Cualquier sistema con API o conector",
    costo: "Licencia baja o cero, más servidor y horas de quien lo mantiene",
    sirve: "Empresa con alguien técnico que pueda vigilarlo todos los días",
  },
  {
    opcion: "A medida",
    donde: "En la API de WhatsApp, construido para tu operación",
    sabe: "ERP, CRM y sistemas sin API, con un robot que saca los datos",
    costo: "Proyecto de construcción, más plataforma y consumo",
    sirve: "Respuestas que dependen de pedidos, stock, deuda o estados internos",
  },
];

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
  table: "w-full min-w-[760px] border-collapse my-7 text-[15px] rounded-xl overflow-hidden",
  th: "bg-primary text-white text-left text-[13px] font-semibold px-4 py-3 border-b border-white/10",
  td: "px-4 py-3 border-b border-white/10 text-white/90 align-top",
};

const slug = "agente-de-ia-para-whatsapp-business";

export const post = {
  slug,
  locale: "es",
  title: "Agente de IA para WhatsApp Business: el de Meta, una plataforma, n8n o a medida",
  description:
    "Cuatro formas de poner un agente de IA en el WhatsApp de tu empresa: qué hace el agente de Meta, cuándo basta una plataforma o n8n y cuándo conviene uno a medida conectado al ERP.",
  keywords: [
    "agente de ia para whatsapp business",
    "agente de ia para whatsapp",
    "agente ia whatsapp business",
    "agente de ia para whatsapp n8n",
    "agente de ia para whatsapp meta",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-19",
  updatedAt: "2027-01-19",
  image: {
    src: thumbnail,
    urlRelative: "/blog/agente-de-ia-para-whatsapp-business/header.jpeg",
    alt: "Conversación de WhatsApp con un agente de IA junto a cuatro opciones: el agente de Meta, una plataforma, n8n o Make y un agente a medida",
  },
  faq: faqs,
  cta: {
    titulo: "¿Cuál de las cuatro te sirve?",
    texto:
      "Cuéntanos qué preguntan tus clientes por WhatsApp y en qué sistema está la respuesta. El diagnóstico inicial no se cobra, y si te basta una opción más simple te lo vamos a decir.",
    botonLabel: "Revisar mi caso",
    botonUrl:
      "/es/contact-us?servicio=chatbot&origen=blog-agente-whatsapp&additionalInfo=Quiero+un+agente+de+IA+para+el+WhatsApp+de+mi+empresa.",
    linkLabel: "Agentes de IA para empresas",
    linkUrl: "/es/chatbot",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Hay cuatro formas de poner un agente de IA en el WhatsApp de tu
          empresa: activar el que trae la app de WhatsApp Business, contratar
          una plataforma por suscripción, armarlo con n8n o Make, o construirlo
          a medida. La pregunta que las separa es una sola:{" "}
          <strong className={styles.strong}>
            ¿dónde está el dato que tu cliente pide?
          </strong>
        </p>
        <p className={styles.p}>
          Si está en tu catálogo o en tu sitio web, las dos primeras alcanzan.
          Si está en el ERP, el CRM o un sistema de despacho, necesitas alguna de
          las otras dos. Abajo va cada opción con lo que hace, lo que no y lo que
          cuesta, con datos revisados el 26 de diciembre de 2026.
        </p>
      </section>

      <section id="comparacion" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Las cuatro opciones en una tabla</h2>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Opción</th>
                <th className={ui.th}>Dónde funciona</th>
                <th className={ui.th}>Qué información usa</th>
                <th className={ui.th}>Costo</th>
                <th className={ui.th}>Le sirve a</th>
              </tr>
            </thead>
            <tbody>
              {opciones.map((o) => (
                <tr key={o.opcion}>
                  <td className={`${ui.td} font-semibold`}>{o.opcion}</td>
                  <td className={ui.td}>{o.donde}</td>
                  <td className={ui.td}>{o.sabe}</td>
                  <td className={ui.td}>{o.costo}</td>
                  <td className={ui.td}>{o.sirve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="meta" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. El agente de Meta en la app de WhatsApp Business</h2>
        <p className={styles.p}>
          Se llama Meta Business Agent. Según la{" "}
          <ExtLink href="https://faq.whatsapp.com/291930066973116/?locale=es_LA">
            ayuda oficial de WhatsApp
          </ExtLink>
          , se activa en la pestaña Herramientas, opción Agente de IA, y
          responde con lo que sabe de tu negocio: catálogo, perfil, sitio web,
          descripción, dirección y horario. Contesta preguntas sobre productos,
          precios, descuentos, pagos y envíos.
        </p>
        <p className={styles.p}>
          Meta{" "}
          <ExtLink href="https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/">
            anunció en junio de 2026
          </ExtLink>{" "}
          que lo abría a todo el mundo. La ayuda de WhatsApp, en cambio, dice
          que está en algunos países y para empresas seleccionadas. Revisa si la
          opción aparece en tu app antes de planificar con ella.
        </p>
        <p className={styles.p}>Lo que conviene saber antes de activarlo:</p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            La misma ayuda advierte que los mensajes generados pueden no ser
            precisos ni adecuados.
          </li>
          <li className={styles.li}>
            Si respondes tú en un chat, el agente deja de contestar ahí, y te
            avisa cuando cree que un cliente necesita tu atención.
          </li>
          <li className={styles.li}>
            Al activarlo se desconectan los dispositivos vinculados. Si tu
            equipo atiende desde varios computadores con el mismo número, eso
            cambia la operación.
          </li>
          <li className={styles.li}>
            La ayuda no menciona conexión con un ERP o un CRM, y tampoco publica
            un precio. Meta planea cobrarlo dentro de algunos planes de WhatsApp
            Business Premium, y por tokens a las empresas grandes.
          </li>
        </ul>
      </section>

      <section id="plataforma" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Una plataforma por suscripción</h2>
        <p className={styles.p}>
          Son productos que conectan tu número a la API de WhatsApp Business y
          traen el agente listo para configurar. En Chile hay precios publicados
          desde{" "}
          <ExtLink href="https://superpyme.cl/precios-bot-whatsapp/">
            CLP $14.990 al mes
          </ExtLink>{" "}
          para un bot básico y desde{" "}
          <ExtLink href="https://www.upg.cl/blog/cuanto-cuesta-chatbot-ia-whatsapp-chile/">
            CLP $79.990 más IVA al mes
          </ExtLink>{" "}
          para un agente administrado por el proveedor. Los dos enlaces son de
          empresas que venden el servicio, así que tómalos como referencia de
          entrada y no como comparación neutral.
        </p>
        <p className={styles.p}>
          Funcionan bien cuando varias personas atienden el mismo número y las
          consultas se repiten. Antes de firmar, pregunta tres cosas: con qué
          sistemas se integra hoy, quién paga los mensajes de WhatsApp y qué te
          llevas si te cambias.
        </p>
        <p className={styles.p}>
          Sobre los mensajes: desde el 1 de octubre de 2026 cada número de
          empresa tiene 1.000 mensajes de servicio gratis al mes en la API y
          paga desde el 1.001, según la{" "}
          <ExtLink href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing">
            documentación de precios de Meta
          </ExtLink>
          . El detalle del cálculo está en{" "}
          <PostLink slug="cuanto-cuesta-un-agente-de-ia">
            cuánto cuesta un agente de IA
          </PostLink>
          .
        </p>
      </section>

      <section id="n8n" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Armarlo con n8n o Make</h2>
        <p className={styles.p}>
          n8n tiene un{" "}
          <ExtLink href="https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/">
            nodo para WhatsApp Business Cloud
          </ExtLink>{" "}
          y nodos para modelos de IA, así que un flujo puede recibir el mensaje,
          consultar un sistema por API y responder. La{" "}
          <ExtLink href="https://n8n.io/pricing/">nube de n8n</ExtLink> parte en
          20 euros al mes con 2.500 ejecuciones, pagando el año, y la versión
          que instalas en tu servidor no tiene costo de licencia.
        </p>
        <p className={styles.p}>
          El costo real está en otra parte. Un agente que habla con clientes
          necesita manejo de errores, registro de cada conversación, un traspaso
          claro a una persona y alguien que lo revise cuando un sistema cambia.
          Sirve para probar la idea en pocas semanas. Para dejarlo atendiendo
          todos los días, alguien de tu equipo tiene que hacerse cargo. La
          comparación completa está en{" "}
          <IntLink href="/blog/automatizar-procesos-con-ia-n8n-rpa-o-a-medida">
            n8n, Make, RPA o desarrollo a medida
          </IntLink>
          .
        </p>
      </section>

      <section id="a-medida" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Un agente a medida conectado a tus sistemas</h2>
        <p className={styles.p}>
          Tiene sentido cuando la respuesta depende de un dato que cambia todo
          el día: si el pedido salió, cuánto stock queda, qué factura está
          vencida. El agente consulta el ERP o el CRM, responde con ese dato y
          deja registro. Cuando el sistema no tiene API, un robot de{" "}
          <IntLink href="/es/rpa">RPA</IntLink> saca la información y la deja
          disponible para el agente.
        </p>
        <p className={styles.p}>
          También es la opción cuando el agente tiene que hacer algo y no solo
          informar, como crear un pedido o reagendar una visita. Ahí se define
          qué puede hacer solo y qué necesita la aprobación de una persona. Así
          construimos los{" "}
          <IntLink href="/es/chatbot">agentes de IA para empresas</IntLink>.
        </p>
      </section>

      <section id="reglas" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. La regla de Meta que debes conocer</h2>
        <p className={styles.p}>
          Desde el 15 de enero de 2026, las condiciones de la API de WhatsApp
          Business prohíben los asistentes de IA de propósito general, los que
          responden cualquier cosa. Meta{" "}
          <ExtLink href="https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/">
            aclaró a TechCrunch
          </ExtLink>{" "}
          que la regla no afecta a las empresas que usan IA para atender a sus
          clientes.
        </p>
        <p className={styles.p}>
          En la práctica: tu agente tiene que hablar de tu negocio. Si alguien
          le pide una receta o un resumen de noticias, debe decir que no puede
          ayudar con eso. Pide a tu proveedor que te muestre cómo lo limita.
        </p>
      </section>

      <section id="elegir" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Cómo elegir en cinco preguntas</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>
            ¿La respuesta está en tu catálogo o sitio web? Prueba primero el
            agente de Meta, si lo tienes disponible.
          </li>
          <li className={styles.li}>
            ¿Atienden varias personas el mismo número? Necesitas la API, con
            una plataforma o con un desarrollo.
          </li>
          <li className={styles.li}>
            ¿La respuesta está en el ERP o el CRM? Descarta las opciones que no
            se integran con ese sistema.
          </li>
          <li className={styles.li}>
            ¿Tienes a alguien que mantenga flujos en producción? Si no, n8n por
            tu cuenta termina abandonado.
          </li>
          <li className={styles.li}>
            ¿Cuántas conversaciones llegan al mes? Con pocas, ordena primero
            las respuestas rápidas y el catálogo antes de pagar un proyecto.
          </li>
        </ol>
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
