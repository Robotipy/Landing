import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/ia-para-licitaciones-mercado-publico/header.jpeg";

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

const CONDICIONES = "https://www.chilecompra.cl/terminos-y-condiciones-de-uso/";
const LLAMADO_2024 =
  "https://www.chilecompra.cl/2024/07/chilecompra-llama-a-proveedores-a-hacer-buen-uso-de-herramientas-robotizadas-para-ofertar-a-las-compras-del-estado/";
const MEDIDAS_2025 =
  "https://www.chilecompra.cl/2025/12/chilecompra-fortalece-seguridad-para-sus-usuarios-identidad-digital-y-datos-en-su-sitio-apis/";
const API = "https://www.chilecompra.cl/api/";

const faqs = [
  {
    q: "¿Se puede usar inteligencia artificial para postular a licitaciones en Mercado Público?",
    a: "Sí. En las condiciones de uso de ChileCompra no encontramos una prohibición general de preparar ofertas con IA. Lo que sí puede terminar en un bloqueo es operar la plataforma con un bot que comprometa su seguridad o disponibilidad. Leer bases y redactar borradores fuera del portal es distinto de dejar que un robot entre con tu clave y envíe ofertas.",
  },
  {
    q: "¿Cuánto cuesta un software de licitaciones con IA en Chile?",
    a: "Entre los que publican precio, los planes pagados que leen bases con IA van de $5.990 a $89.990 al mes, según sus páginas al 30 de diciembre de 2026. Algunos precios incluyen IVA y otros no, y varios limitan la cantidad de análisis al mes.",
  },
  {
    q: "¿Cuándo conviene un agente propio en vez de un software de licitaciones?",
    a: "Cuando la oferta depende de datos que solo están en tus sistemas, como costos, stock, contratos anteriores o certificados, o cuando también postulas a licitaciones privadas que esos productos no cubren. Si tu problema es enterarte a tiempo y entender las bases, parte por un software.",
  },
  {
    q: "¿La IA puede enviar la oferta sola?",
    a: "No lo recomendamos. ChileCompra presume que todo lo que se hace desde una cuenta lo hizo su titular, así que un dato inventado o un anexo equivocado queda a tu nombre. Conviene que la IA prepare y que una persona revise y envíe.",
  },
];

const productos = [
  {
    nombre: "Licitados",
    url: "https://licitados.cl/pricing",
    precio: "$14.990, $44.990 y $89.990 al mes, IVA incluido",
    ia: "Análisis de bases con cupo mensual (15 créditos en el plan de entrada) y borrador de propuesta",
    ojo: "El precio de $14.990 es de lanzamiento, con cupos",
  },
  {
    nombre: "Vendify",
    url: "https://vendify.cl/precios",
    precio: "$29.990, $39.990 y $69.990 al mes más IVA. Primer mes a $14.990 más IVA",
    ia: "Hasta 100 análisis al mes y cotización con IA en el plan de $69.990",
    ojo: "El plan más barato cubre solo Compra Ágil",
  },
  {
    nombre: "AdjudicaPro",
    url: "https://adjudicapro.cl/",
    precio: "Gratis, $5.990 y $19.990 al mes",
    ia: "Preguntas sobre el PDF de las bases y revisión de requisitos desde $5.990",
    ojo: "Los borradores de oferta figuran como próximos",
  },
  {
    nombre: "AiLicitacion",
    url: "https://www.ailicitacion.cl/",
    precio: "Gratis y $19.000 al mes",
    ia: "Análisis con IA y veredicto automático en el plan pagado",
    ojo: "Su página menciona calce de stack tecnológico: revisa si sirve para tu rubro",
  },
];

const tareas = [
  {
    tarea: "Encontrar oportunidades de tu rubro",
    ia: "Muy bien",
    persona: "Definir qué rubros, montos y regiones interesan",
  },
  {
    tarea: "Leer bases y anexos",
    ia: "Bien, si cita la página de donde sacó cada requisito",
    persona: "Confirmar los requisitos que dejan fuera la oferta",
  },
  {
    tarea: "Decidir si postulas",
    ia: "Ayuda con el historial de adjudicaciones y los plazos",
    persona: "La decisión",
  },
  {
    tarea: "Redactar la propuesta técnica",
    ia: "Un primer borrador a partir de tus ofertas anteriores",
    persona: "Corregir y comprobar cada dato",
  },
  {
    tarea: "Poner el precio",
    ia: "Muestra referencias",
    persona: "Costos, margen y firma",
  },
  {
    tarea: "Subir y enviar en el portal",
    ia: "No conviene",
    persona: "Entrar con su clave y enviar",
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

const slug = "ia-para-licitaciones-mercado-publico";

export const post = {
  slug,
  locale: "es",
  title: "IA para licitaciones en Mercado Público: precios, qué automatizar y qué puede bloquearte",
  description:
    "Cuánto cuestan los software chilenos que leen bases y arman ofertas con IA, cuándo conviene un agente propio y qué dice ChileCompra sobre los bots.",
  keywords: [
    "ia para licitaciones",
    "ia para licitaciones publicas",
    "ia para analizar licitaciones publicas",
    "software de licitaciones mercado publico",
    "automatizar licitaciones mercado publico",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-02-02",
  updatedAt: "2027-02-02",
  image: {
    src: thumbnail,
    urlRelative: "/blog/ia-para-licitaciones-mercado-publico/header.jpeg",
    alt: "Requisitos de unas bases de licitación revisados por IA junto a las tareas que hace la IA y las que hace una persona",
  },
  faq: faqs,
  cta: {
    titulo: "¿Tus ofertas dependen de datos que están en tus sistemas?",
    texto:
      "Cuéntanos cuántas ofertas preparas al mes, para quién y de dónde sacas la información. Si te basta con uno de los software de esta guía, te lo decimos.",
    botonLabel: "Revisar mi caso",
    botonUrl:
      "/es/contact-us?servicio=chatbot&origen=blog-licitaciones&additionalInfo=Quiero+preparar+ofertas+de+licitaciones+con+IA.",
    linkLabel: "Agentes de IA para empresas",
    linkUrl: "/es/chatbot",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Una empresa que postula a 15 licitaciones al mes lee cientos de páginas
          de bases para enterarse, muchas veces al final, de que le faltaba un
          certificado. La IA sirve para esa lectura y para el primer borrador de
          la oferta. En Chile ya hay varios software que lo hacen por menos de
          $100.000 al mes.
        </p>
        <p className={styles.p}>
          Esta guía compara los que publican sus precios, explica cuándo conviene
          algo propio y revisa un punto que pocos vendedores mencionan:{" "}
          <strong className={styles.strong}>
            ChileCompra puede bloquear a un proveedor por operar la plataforma con
            un bot que la ponga en riesgo
          </strong>
          . Los datos son del 30 de diciembre de 2026.
        </p>
      </section>

      <section id="bloqueo" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Qué dice ChileCompra sobre los robots</h2>
        <p className={styles.p}>
          Las <ExtLink href={CONDICIONES}>condiciones de uso de Mercado Público</ExtLink>{" "}
          incluyen entre las causales de bloqueo realizar operaciones con un bot
          que puedan comprometer la seguridad o la disponibilidad de la
          plataforma. Para esa causal, el texto dice que el bloqueo se aplica de
          manera indefinida. Antes, el proveedor tiene cinco días hábiles para
          presentar sus descargos.
        </p>
        <p className={styles.p}>
          Hay dos comunicados que ayudan a entender cómo lo aplican:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            En <ExtLink href={LLAMADO_2024}>julio de 2024</ExtLink> reconoció que
            estas herramientas aumentan la productividad, y pidió no dejar los
            datos de la Clave Única al alcance de herramientas robotizadas.
          </li>
          <li className={styles.li}>
            En <ExtLink href={MEDIDAS_2025}>diciembre de 2025</ExtLink> informó
            que está bloqueando ingresos automatizados de ofertas inadmisibles o
            incompletas, y que entrar con Clave Única exige un segundo factor.
          </li>
        </ul>
        <p className={styles.p}>
          Para tu empresa, el riesgo está en el último paso. Si un proveedor te
          ofrece postular solo, pregúntale con qué cuenta entra, dónde guarda la
          clave y qué pasa si te bloquean. Esto es un resumen y no reemplaza la
          lectura de las condiciones vigentes.
        </p>
      </section>

      <section id="precios" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. Cuánto cuesta un software de licitaciones con IA</h2>
        <p className={styles.p}>
          Estos son cuatro productos chilenos con precios a la vista. No los
          probamos: la tabla resume lo que cada uno declara en su sitio.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Producto</th>
                <th className={ui.th}>Precio publicado</th>
                <th className={ui.th}>Qué hace la IA</th>
                <th className={ui.th}>Qué revisar</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.nombre}>
                  <td className={`${ui.td} font-semibold`}>
                    <ExtLink href={p.url}>{p.nombre}</ExtLink>
                  </td>
                  <td className={ui.td}>{p.precio}</td>
                  <td className={ui.td}>{p.ia}</td>
                  <td className={ui.td}>{p.ojo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          También existen Adjudica, LicitaFlow y SKARN, que no muestran precio en
          las páginas que revisamos. Para compararlos, entrega a cada uno tres licitaciones que ya
          trabajaste y mide cuánto tarda tu equipo en corregir el resultado.
        </p>
      </section>

      <section id="tareas" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Qué dejarle a la IA y qué no</h2>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Tarea</th>
                <th className={ui.th}>IA</th>
                <th className={ui.th}>Persona</th>
              </tr>
            </thead>
            <tbody>
              {tareas.map((t) => (
                <tr key={t.tarea}>
                  <td className={`${ui.td} font-semibold`}>{t.tarea}</td>
                  <td className={ui.td}>{t.ia}</td>
                  <td className={ui.td}>{t.persona}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          Un modelo de IA puede inventar una experiencia o un certificado con la
          misma seguridad con que resume un plazo. Por eso conviene pedirle que
          indique de qué documento sacó cada dato y que deje en blanco lo que no
          encontró. Las condiciones de uso presumen que toda actuación hecha desde
          una cuenta es de su titular.
        </p>
      </section>

      <section id="agente-propio" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Cuándo conviene un agente propio</h2>
        <p className={styles.p}>
          Un software estándar conoce las licitaciones, pero no tus costos ni tu
          historial. Un agente propio empieza a tener sentido en estos casos:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            La cotización sale de tu ERP, con costos, stock y plazos de entrega
            que cambian cada semana.
          </li>
          <li className={styles.li}>
            Tienes años de ofertas técnicas y quieres reutilizarlas sin buscar en
            carpetas.
          </li>
          <li className={styles.li}>
            Postulas también a licitaciones privadas, de mineras o constructoras,
            que llegan por correo o por portales que esos productos no cubren.
          </li>
          <li className={styles.li}>
            Las bases traen planillas o formularios largos que alguien completa a
            mano con datos que ya existen.
          </li>
        </ul>
        <p className={styles.p}>
          En ese diseño, el agente recibe las bases, arma una matriz de
          requisitos, busca en tus documentos cuáles cumples y redacta el
          borrador. Una persona lo revisa, entra al portal y lo envía. Para
          vigilar oportunidades, la{" "}
          <ExtLink href={API}>API oficial de Mercado Público</ExtLink> es
          gratuita. Entrega un ticket por persona y permite 10.000 solicitudes al
          día.
        </p>
        <p className={styles.p}>
          El costo depende de cuántos sistemas consulta y cuántas ofertas prepara.
          Reunimos precios de mercado en{" "}
          <PostLink slug="cuanto-cuesta-un-agente-de-ia">
            cuánto cuesta un agente de IA
          </PostLink>
          .
        </p>
      </section>

      <section id="elegir" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Cómo partir</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>
            Anota durante un mes cuántas horas se van en buscar, leer, redactar y
            completar formularios.
          </li>
          <li className={styles.li}>
            Si el tiempo se va en buscar y leer, contrata un software por un mes.
            Los cuatro de la tabla tienen plan gratuito o un primer mes rebajado.
          </li>
          <li className={styles.li}>
            Si se va en redactar y completar con datos internos, ordena primero
            tus ofertas anteriores y tus certificados. Sin eso, ningún agente
            funciona bien.
          </li>
          <li className={styles.li}>
            Prueba con licitaciones ya cerradas, donde sabes qué respuesta era la
            correcta, antes de usarlo en una abierta.
          </li>
        </ol>
        <p className={styles.p}>
          Con dos o tres postulaciones al mes, basta con un plan barato y una
          buena lista de documentos al día.
        </p>
      </section>

      <section id="preguntas-al-proveedor" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. Qué preguntarle a quien te lo ofrezca</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            ¿Usas la API oficial o lees las pantallas del portal?
          </li>
          <li className={styles.li}>
            ¿Necesitas mi clave? ¿Para qué y dónde queda guardada?
          </li>
          <li className={styles.li}>
            ¿La IA muestra la página de las bases de donde salió cada requisito?
          </li>
          <li className={styles.li}>
            ¿Mis ofertas y precios se usan para otros clientes o para entrenar un
            modelo?
          </li>
          <li className={styles.li}>
            ¿Qué pasa cuando se acaban los análisis incluidos en el plan?
          </li>
        </ul>
        <p className={styles.p}>
          Si tu cuello de botella son los PDF más que las licitaciones, lee{" "}
          <IntLink href="/blog/idp-procesamiento-inteligente-de-documentos">
            cómo funciona el procesamiento inteligente de documentos
          </IntLink>
          .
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
