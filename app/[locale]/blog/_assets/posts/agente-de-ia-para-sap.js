import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/agente-de-ia-para-sap/header.jpeg";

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

const POLITICA = "https://help.sap.com/doc/sap-api-policy/latest/en-US/API_Policy_latest.pdf";
const RESUMEN = "https://assets.dm.ux.sap.com/sap-user-groups/pdfs/260530_sap_api_policy_overview.pdf";
const PRECIOS = "https://www.sap.com/products/artificial-intelligence/pricing.html";
const SAPINSIDER = "https://sapinsider.org/blogs/sap-api-policy-integrations-custom-abap-ai-agents/";

const faqs = [
  {
    q: "¿SAP permite conectar un agente de IA que no sea Joule?",
    a: "Sí, con condiciones. La política de API de SAP (versión 4.2026a) prohíbe que un sistema de IA autónomo o generativo planifique, elija o ejecute secuencias de llamadas a sus API fuera de las arquitecturas que SAP respalda. SAP aclara que se puede usar cualquier plataforma de IA de terceros si se conecta por una de esas vías, con protocolos abiertos como MCP y A2A.",
  },
  {
    q: "¿Cuánto cuesta un agente de Joule?",
    a: "SAP cobra los agentes de Joule en AI Units: 0,02 por acción en los agentes estándar y 0,05 en los avanzados, según su página de precios al 28 de diciembre de 2026. Una tarea puede necesitar varias acciones. La página no publica el valor en dinero de cada AI Unit, así que hay que pedirlo al ejecutivo de SAP.",
  },
  {
    q: "¿La política de SAP también prohíbe los robots de RPA?",
    a: "SAPinsider publicó en septiembre de 2026 la respuesta de SAP: la automatización determinística, incluido el RPA con reglas que sigue secuencias de llamadas predefinidas, no cae en la restricción específica para IA autónoma. Sí le aplican los controles generales de la política, como no hacer extracción masiva de datos ni poner en riesgo el sistema.",
  },
  {
    q: "¿Un agente de IA puede crear pedidos o contabilizar facturas en SAP?",
    a: "Técnicamente sí, pero conviene que proponga y que una persona apruebe todo lo que crea compromisos o mueve dinero. Una forma ordenada es que la IA lea el documento y sugiera los datos, y que un proceso de pasos fijos, con usuario propio y registro, cree el documento en SAP.",
  },
];

const caminos = [
  {
    camino: "Joule y sus agentes",
    que: "Asistente y agentes de SAP dentro de sus aplicaciones",
    costo: "Funciones base incluidas en las suscripciones cloud. Los agentes se pagan en AI Units por acción",
    sirve: "Empresas con SAP en la nube y procesos que viven casi completos en SAP",
  },
  {
    camino: "Agente propio por una vía que SAP respalda",
    que: "Tu agente llama a SAP a través del MCP Gateway de SAP Integration Suite, o se comunica con Joule por A2A",
    costo: "Construcción, consumo del modelo y los servicios de SAP que use",
    sirve: "Consultas y acciones que cruzan SAP con CRM, correo o WhatsApp",
  },
  {
    camino: "Agente sobre reportes ya extraídos",
    que: "Un robot genera los reportes acordados y el agente responde sobre esa copia, sin tocar SAP",
    costo: "Construcción del robot y del agente, más consumo del modelo",
    sirve: "Preguntas de gerencia sobre costos, ventas o stock que toleran datos de ayer",
  },
  {
    camino: "RPA con IA en un solo paso",
    que: "La IA lee el documento. Un robot de pasos fijos registra en SAP",
    costo: "Proyecto de RPA y consumo del modelo por documento",
    sirve: "Carga de facturas, pedidos u órdenes de servicio desde correos y PDF",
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

const slug = "agente-de-ia-para-sap";

export const post = {
  slug,
  locale: "es",
  title: "Agente de IA para SAP: qué permite SAP, cuánto cuesta y cuatro formas de hacerlo",
  description:
    "Joule, un agente propio, un agente sobre reportes o RPA con IA: qué sirve en cada caso, qué cobra SAP por acción y qué prohíbe su política de API desde 2026.",
  keywords: [
    "agente de ia para sap",
    "agente ia sap",
    "agentes de ia sap joule",
    "inteligencia artificial en sap",
    "sap api policy agentes",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-26",
  updatedAt: "2027-01-26",
  image: {
    src: thumbnail,
    urlRelative: "/blog/agente-de-ia-para-sap/header.jpeg",
    alt: "Pregunta a un agente de IA sobre el gasto de mantención en SAP junto a cuatro caminos: Joule, agente propio por MCP, agente sobre reportes y RPA con IA",
  },
  faq: faqs,
  cta: {
    titulo: "¿Qué camino calza con tu SAP?",
    texto:
      "Cuéntanos qué versión de SAP usas y qué le quieres preguntar o pedir. En el diagnóstico, que no se cobra, revisamos si basta con lo que ya trae SAP o si conviene construir algo.",
    botonLabel: "Revisar mi caso",
    botonUrl:
      "/es/contact-us?servicio=chatbot&origen=blog-agente-sap&additionalInfo=Quiero+evaluar+un+agente+de+IA+para+SAP.",
    linkLabel: "Agentes de IA para empresas",
    linkUrl: "/es/chatbot",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Un agente de IA para SAP responde preguntas sobre los datos del ERP o
          ejecuta tareas en él a partir de una instrucción escrita. Hay cuatro
          formas de tenerlo, y desde abril de 2026 la elección ya no es solo
          técnica:{" "}
          <strong className={styles.strong}>
            SAP publicó reglas sobre qué agentes pueden llamar a sus API y por
            dónde
          </strong>
          .
        </p>
        <p className={styles.p}>
          Si un proveedor te ofrece conectar un modelo de IA directo a tu SAP,
          pregúntale cómo cumple esa política. Abajo está lo que dice el texto
          oficial, los precios que SAP publica y un criterio para elegir, con
          datos revisados el 28 de diciembre de 2026.
        </p>
      </section>

      <section id="politica" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Qué permite y qué prohíbe SAP</h2>
        <p className={styles.p}>
          La <ExtLink href={POLITICA}>política de API de SAP</ExtLink>, versión
          4.2026a, forma parte de la documentación de sus productos. Su punto
          2.2.2 prohíbe dos usos fuera de las vías que SAP respalda: la
          integración con sistemas de IA autónomos o semiautónomos que
          planifican, eligen o ejecutan secuencias de llamadas, y la extracción
          masiva o sistemática de datos. SAP puede limitar, suspender o cortar
          el acceso si no se cumple.
        </p>
        <p className={styles.p}>
          Eso no obliga a usar Joule. En su{" "}
          <ExtLink href={RESUMEN}>presentación para grupos de usuarios</ExtLink>
          , SAP responde que se puede usar cualquier plataforma de IA de
          terceros, siempre que se conecte por una arquitectura respaldada y con
          protocolos abiertos como MCP y A2A. También dice que:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Las integraciones que ya usan API publicadas para su propósito
            documentado no deberían verse afectadas.
          </li>
          <li className={styles.li}>
            Los desarrollos propios en el espacio Z o Y siguen permitidos, pero
            no sirven para esquivar la política.
          </li>
          <li className={styles.li}>
            Primero conversa el caso con el cliente. No hay bloqueos automáticos
            ni un esquema de multas.
          </li>
        </ul>
        <p className={styles.p}>
          Sobre los robots,{" "}
          <ExtLink href={SAPINSIDER}>SAPinsider recogió la respuesta de SAP</ExtLink>{" "}
          en septiembre: el RPA con reglas, que sigue una secuencia predefinida,
          no entra en la restricción para IA autónoma. La diferencia es quién
          decide el siguiente paso. Si lo decide el modelo, aplica la
          restricción. Si está escrito de antemano, no.
        </p>
        <p className={styles.p}>
          Esto es un resumen y no reemplaza la revisión de tu contrato. Antes de
          partir, confirma tu caso con tu ejecutivo de SAP.
        </p>
      </section>

      <section id="caminos" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. Los cuatro caminos en una tabla</h2>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Camino</th>
                <th className={ui.th}>Cómo funciona</th>
                <th className={ui.th}>Qué se paga</th>
                <th className={ui.th}>Le sirve a</th>
              </tr>
            </thead>
            <tbody>
              {caminos.map((c) => (
                <tr key={c.camino}>
                  <td className={`${ui.td} font-semibold`}>{c.camino}</td>
                  <td className={ui.td}>{c.que}</td>
                  <td className={ui.td}>{c.costo}</td>
                  <td className={ui.td}>{c.sirve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="precio" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Cuánto cobra SAP por sus agentes</h2>
        <p className={styles.p}>
          Según la <ExtLink href={PRECIOS}>página de precios de SAP</ExtLink>,
          las funciones base de Joule vienen con cada suscripción cloud, sin
          costo adicional. Los agentes se pagan aparte, en una moneda interna
          que se llama AI Units y se compra por año:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Agente estándar: 0,02 AI Units por acción.</li>
          <li className={styles.li}>Agente avanzado: 0,05 AI Units por acción.</li>
          <li className={styles.li}>
            Joule for Consultants: 35 AI Units por usuario al mes.
          </li>
        </ul>
        <p className={styles.p}>
          Una acción es un paso, como llamar a un servicio o generar una
          respuesta, y una tarea puede tener varios. Ejemplo de cálculo: si
          revisar una factura toma 6 acciones de un agente estándar, 2.000
          facturas al mes consumen 240 AI Units. La página no muestra cuánto vale
          cada unidad en dinero, así que pide ese número antes de comparar.
        </p>
        <p className={styles.p}>
          La página habla de suscripciones cloud. Si tienes ECC, S/4HANA en tus
          propios servidores o SAP Business One, pregunta a tu partner de SAP qué
          parte de Joule puedes usar antes de armar un caso de negocio con él.
        </p>
      </section>

      <section id="agente-propio" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Un agente propio conectado a SAP</h2>
        <p className={styles.p}>
          Conviene cuando la pregunta cruza sistemas. Un vendedor quiere saber
          si puede comprometer una entrega, y la respuesta mezcla el stock de
          SAP, el historial del CRM y el correo del cliente. El agente vive
          fuera de SAP y lo consulta por el MCP Gateway de SAP Integration
          Suite, que según SAP permite exponer como herramientas las API en la
          nube, las de instalaciones propias y funciones RFC de ECC y S/4HANA.
        </p>
        <p className={styles.p}>
          El gateway agrega una pieza que hay que contratar y administrar. A
          cambio te da permisos por agente, límites de uso y registro de cada
          llamada, que es justo lo que auditoría va a pedir.
        </p>
      </section>

      <section id="reportes" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Un agente que responde sobre reportes</h2>
        <p className={styles.p}>
          Muchas gerencias no necesitan que la IA opere SAP. Necesitan preguntar
          cuánto se lleva gastado en un área sin esperar a quien arma el
          informe. En una{" "}
          <IntLink href="/blog/caso-exito-rpa-ia-mineria-costos">
            minera de cobre en Chile
          </IntLink>{" "}
          lo resolvimos así: un robot genera los reportes de costos desde SAP con
          los mismos filtros que usaba el equipo, y un agente responde preguntas
          en lenguaje natural sobre ese resultado.
        </p>
        <p className={styles.p}>
          El agente nunca entra a SAP, y por eso tampoco puede modificar nada.
          Los límites también son claros: los datos tienen la edad del último
          reporte, y conviene extraer solo lo que se va a consultar, porque la
          política de SAP restringe las copias masivas.
        </p>
      </section>

      <section id="rpa-con-ia" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. IA para leer, un robot para registrar</h2>
        <p className={styles.p}>
          Cuando el trabajo es pasar documentos a SAP, la parte difícil es
          entender el correo o el PDF. Ahí la IA aporta. Registrar en la
          transacción sigue siempre el mismo orden y no necesita un modelo que
          improvise. Un robot con usuario propio lo hace igual cada vez y deja
          constancia. Si un dato no calza, el caso pasa a una persona.
        </p>
        <p className={styles.p}>
          Es también el camino más predecible en costo. Los procesos donde
          funciona mejor están en{" "}
          <IntLink href="/blog/que-procesos-de-sap-se-pueden-automatizar-con-rpa">
            qué procesos de SAP se pueden automatizar
          </IntLink>
          , y la lógica general en{" "}
          <IntLink href="/blog/agentes-de-ia-y-rpa-como-se-combinan">
            cómo se combinan los agentes de IA y RPA
          </IntLink>
          .
        </p>
      </section>

      <section id="elegir" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Cómo elegir</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>
            ¿El proceso ocurre completo dentro de SAP y ya estás en la nube?
            Revisa primero si Joule trae ese agente.
          </li>
          <li className={styles.li}>
            ¿Solo quieres preguntar, y te sirve el dato de ayer? Un agente sobre
            reportes es más simple y no toca el ERP.
          </li>
          <li className={styles.li}>
            ¿La tarea parte en un correo, un PDF o un portal y termina en SAP?
            IA para leer y un robot para registrar.
          </li>
          <li className={styles.li}>
            ¿Necesitas datos en línea y varios sistemas a la vez? Agente propio
            por una vía respaldada por SAP, con aprobación humana para lo que
            compromete dinero.
          </li>
        </ol>
        <p className={styles.p}>
          Y si son pocas consultas al mes, un buen reporte programado resuelve
          lo mismo sin sumar un sistema. Para estimar el presupuesto, revisa{" "}
          <PostLink slug="cuanto-cuesta-un-agente-de-ia">
            cuánto cuesta un agente de IA
          </PostLink>
          .
        </p>
      </section>

      <section id="preguntas-al-proveedor" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>8. Qué preguntarle a quien te lo ofrezca</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            ¿Por qué vía se conecta el agente a SAP y en qué documento de SAP
            está respaldada?
          </li>
          <li className={styles.li}>
            ¿Con qué usuario entra y qué transacciones o datos puede ver?
          </li>
          <li className={styles.li}>
            ¿Qué acciones quedan sujetas a la aprobación de una persona?
          </li>
          <li className={styles.li}>
            ¿Dónde queda registrado lo que el agente consultó e hizo?
          </li>
          <li className={styles.li}>
            ¿Cuánto se paga al mes por consumo con mi volumen, y qué pasa si se
            duplica?
          </li>
        </ul>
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
