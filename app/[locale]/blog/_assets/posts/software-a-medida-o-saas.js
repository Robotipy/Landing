import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/software-a-medida-o-saas/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);

const faqs = [
  {
    q: "¿Qué conviene más a una empresa mediana: software a medida o SaaS?",
    a: "Depende del proceso. Si es igual al de cualquier empresa de tu rubro, como la contabilidad o la facturación, un SaaS o un ERP estándar suele ser más barato y más rápido de poner en marcha. Si el proceso es lo que te diferencia de la competencia, o ningún producto lo cubre sin forzarlo, el software a medida se justifica. La mayoría de las empresas medianas termina con una mezcla de ambos.",
  },
  {
    q: "¿El software a medida siempre es más caro que un SaaS?",
    a: "Al comienzo casi siempre cuesta más, porque hay que construirlo. A tres años la comparación cambia: el SaaS se paga por usuario cada mes y crece con tu equipo, y a eso se suman la implementación, las integraciones y las adaptaciones. El software a medida concentra el costo en el desarrollo y después paga hosting y mantenimiento. Hay que sumar todos esos componentes con tus números antes de decidir.",
  },
  {
    q: "¿Qué es un ERP estándar adaptado, como Odoo?",
    a: "Es un ERP con módulos ya hechos (contabilidad, ventas, inventario, compras) al que se le agregan desarrollos para cubrir lo que tu empresa hace distinto. Queda a medio camino entre un SaaS cerrado y un sistema construido desde cero. Sirve cuando la mayoría de tus procesos son estándar y solo algunos necesitan lógica propia.",
  },
  {
    q: "¿De quién es el código de un software a medida?",
    a: "Depende del contrato, por eso hay que revisarlo antes de firmar. En Robotipy el código fuente y la propiedad intelectual quedan del cliente. Eso te permite cambiar de proveedor, sumar un equipo interno o seguir evolucionando el sistema sin pedir permiso a nadie.",
  },
  {
    q: "¿Se puede combinar un SaaS con desarrollos a medida y RPA?",
    a: "Sí, y en empresas medianas suele ser la opción más razonable. El SaaS o el ERP cubre lo estándar, las integraciones por API conectan los sistemas que tienen API y los robots RPA operan los que no la tienen. El desarrollo a medida queda para el proceso que de verdad te diferencia.",
  },
];

const comparacion = [
  {
    criterio: "Ajuste a tus procesos",
    saas: "Te adaptas al producto. Configuras, pero no cambias la lógica.",
    erp: "Lo estándar viene hecho y lo propio se desarrolla encima.",
    medida: "Se construye en torno a cómo trabajas.",
  },
  {
    criterio: "Tiempo para empezar a usarlo",
    saas: "El más corto: configuración, carga de datos y capacitación.",
    erp: "Intermedio: implementación más los desarrollos propios.",
    medida: "El más largo: descubrimiento, diseño y sprints de desarrollo.",
  },
  {
    criterio: "Estructura de costo",
    saas: "Suscripción por usuario o por plan, mes a mes, más implementación.",
    erp: "Implementación, adaptaciones y licencias o suscripción según la edición.",
    medida: "Desarrollo al inicio, luego hosting y mantenimiento.",
  },
  {
    criterio: "Integraciones",
    saas: "Las que trae el producto y las que permita su API.",
    erp: "Conectores existentes más los que se programen.",
    medida: "Las que diseñes, con la API que quieras exponer.",
  },
  {
    criterio: "Dependencia del proveedor",
    saas: "Alta: precio, funciones y datos dependen de él.",
    erp: "Media: el producto base es del fabricante, los desarrollos son tuyos si el contrato lo dice.",
    medida: "Baja, si el código fuente queda a tu nombre.",
  },
  {
    criterio: "Quién lo mantiene",
    saas: "El proveedor, para todos sus clientes a la vez.",
    erp: "El fabricante en la base, tu partner en las adaptaciones.",
    medida: "Tu equipo o el proveedor que elijas.",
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

const slug = "software-a-medida-o-saas";

export const post = {
  slug,
  locale: "es",
  title: "Software a medida o SaaS: cómo decidir en una empresa mediana",
  description:
    "Software a medida, SaaS o un ERP adaptado como Odoo: criterios concretos, costo total a tres años, dependencia del proveedor y cuándo conviene combinarlos.",
  keywords: [
    "software a medida o saas",
    "desarrollo de software a medida",
    "software a medida vs saas",
    "erp a medida o estándar",
    "odoo o desarrollo a medida",
    "desarrollo de software a medida en Chile",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-12-17",
  image: {
    src: thumbnail,
    urlRelative: "/blog/software-a-medida-o-saas/header.jpeg",
    alt: "Comparación entre software a medida, SaaS y ERP adaptado para una empresa mediana",
  },
  faq: faqs,
  cta: {
    titulo: "¿No sabes si tu proceso necesita software a medida?",
    texto:
      "Revisamos tus procesos, tus sistemas actuales y tus integraciones, y te decimos qué conviene construir, qué conviene comprar y qué conviene conectar. El descubrimiento no tiene costo.",
    botonLabel: "Agendar descubrimiento",
    botonUrl: "/es/contact-us",
    linkLabel: "Desarrollo de software en Chile",
    linkUrl: "/es/desarrollo-software/chile",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Una empresa mediana que necesita un sistema nuevo tiene tres caminos.
          Puede contratar un SaaS, implementar un ERP estándar y adaptarlo (Odoo
          es el ejemplo más común) o construir software a medida. Cada uno
          resuelve bien un tipo de problema y sale caro en otro.
        </p>
        <p className={styles.p}>
          En Robotipy llevamos más de 80 proyectos de software y automatización
          en Chile y Argentina. Hemos construido sistemas desde cero, adaptado
          Odoo y conectado SaaS con ERP que ya estaban funcionando. Lo que sigue
          son los criterios que usamos para recomendar uno u otro, incluidos los
          casos en que la respuesta es no desarrollar nada.
        </p>
      </section>

      <nav className={ui.toc} aria-label="Tabla de contenidos">
        <div className={ui.tocTitle}>En este artículo</div>
        <ol className={ui.tocList}>
          <li>
            <a href="#opciones" className="link link-hover">
              Las tres opciones, en concreto
            </a>
          </li>
          <li>
            <a href="#diferenciador" className="link link-hover">
              ¿Tu proceso es estándar o diferenciador?
            </a>
          </li>
          <li>
            <a href="#integraciones" className="link link-hover">
              Integraciones con lo que ya tienes
            </a>
          </li>
          <li>
            <a href="#costo" className="link link-hover">
              Costo total a tres años
            </a>
          </li>
          <li>
            <a href="#dependencia" className="link link-hover">
              Dependencia del proveedor y dueño del código
            </a>
          </li>
          <li>
            <a href="#tabla" className="link link-hover">
              Tabla comparativa
            </a>
          </li>
          <li>
            <a href="#preguntas" className="link link-hover">
              Ocho preguntas para decidir
            </a>
          </li>
          <li>
            <a href="#hibrida" className="link link-hover">
              La opción híbrida
            </a>
          </li>
          <li>
            <a href="#faq" className="link link-hover">
              Preguntas frecuentes
            </a>
          </li>
        </ol>
      </nav>

      <section id="opciones" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Las tres opciones, en concreto</h2>
        <p className={styles.p}>
          Un SaaS es un producto que arriendas por suscripción y usas desde el
          navegador. El proveedor lo hospeda, lo actualiza y define qué hace.
          Tú lo configuras dentro de los márgenes que te da: campos, flujos de
          aprobación, permisos. HubSpot, un sistema de remuneraciones en la nube
          o un software de mesa de ayuda son ejemplos típicos.
        </p>
        <p className={styles.p}>
          Un ERP estándar adaptado parte de módulos ya hechos (contabilidad,
          ventas, compras, inventario) y suma desarrollos para lo que tu empresa
          hace distinto. Con Odoo, por ejemplo, adaptamos para una agropecuaria
          argentina la consignación, la facturación y el stock por lotes. Para
          una empresa industrial, también argentina, planificamos en cuatro meses
          por sprints una intranet y extranet en Odoo 18 con facturación,
          logística, integración con ARCA y migración de SQL a PostgreSQL.
        </p>
        <p className={styles.p}>
          El software a medida se construye desde cero para tu proceso. Nosotros
          lo hacemos con React y Next.js en el frontend, Node.js o Python
          (Django o FastAPI) en el backend, PostgreSQL o MongoDB como base de
          datos, React Native si hay app móvil, y despliegue en AWS o Google
          Cloud. Es la opción con más control y con más trabajo inicial.
        </p>
      </section>

      <section id="diferenciador" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. ¿Tu proceso es estándar o diferenciador?</h2>
        <p className={styles.p}>
          Esta es la pregunta que más pesa. Un proceso estándar es el que hace
          igual cualquier empresa de tu rubro: llevar la contabilidad, emitir
          facturas, pagar remuneraciones, registrar compras. Para esos procesos
          ya existe software maduro, probado por miles de usuarios. Construirlo
          de nuevo rara vez se justifica.
        </p>
        <p className={styles.p}>
          Un proceso diferenciador es el que explica por qué tus clientes te
          eligen. Puede ser la forma en que cotizas, cómo asignas despachos o
          cómo trazas un lote desde el campo hasta el cliente. Si lo metes a la
          fuerza en un SaaS genérico, terminas trabajando como trabaja tu
          competencia, o lo resuelves en planillas al lado del sistema.
        </p>
        <p className={styles.p}>
          Una señal práctica: si en la demo de un SaaS la respuesta a tus
          preguntas es seguido &quot;eso se hace por fuera&quot; o &quot;eso
          está en el roadmap&quot;, el producto no calza con ese proceso. Si
          calza con casi todo y lo que falta se resuelve configurando, cómpralo.
        </p>
      </section>

      <section id="integraciones" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Integraciones con lo que ya tienes</h2>
        <p className={styles.p}>
          Ningún sistema nuevo vive solo. Va a tener que intercambiar datos con
          tu ERP, tus bancos, el SII o ARCA, tu CRM y probablemente algún
          sistema antiguo que nadie quiere tocar. Antes de elegir, haz la lista
          de esas conexiones y pregunta cómo se resuelve cada una.
        </p>
        <p className={styles.p}>
          Con un SaaS, la respuesta depende de su API y de sus conectores. Si
          la API no expone lo que necesitas, o el acceso cuesta extra, la
          integración se complica. Con un desarrollo a medida puedes diseñar la
          API que quieras, pero cada integración es trabajo que se paga. En un
          holding chileno de industria y hotelería, por ejemplo, el trabajo
          estuvo en integrar HubSpot con SAP para las notas de venta: ambos
          productos ya existían y lo que faltaba era la conexión.
        </p>
        <p className={styles.p}>
          Cuando el sistema del otro lado no tiene API, existe un tercer camino:
          un robot RPA que opera la pantalla como lo haría una persona.
          Explicamos cuándo conviene cada uno en{" "}
          <IntLink href="/blog/rpa-vs-desarrollo-a-medida">
            RPA vs desarrollo a medida
          </IntLink>{" "}
          y el paso a paso técnico en{" "}
          <PostLink slug="como-integrar-tu-erp-por-api">
            cómo integrar tu ERP por API
          </PostLink>
          .
        </p>
      </section>

      <section id="costo" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Costo total a tres años</h2>
        <p className={styles.p}>
          Comparar el precio mensual de un SaaS con la cotización de un
          desarrollo lleva a malas decisiones. Lo que hay que comparar es el
          costo total a tres años, sumando todos los componentes. No te vamos a
          dar cifras genéricas, porque dependen de tu número de usuarios, del
          proveedor y del alcance. Sí te damos la estructura para que hagas el
          cálculo con tus datos.
        </p>
        <p className={styles.p}>
          En un SaaS, suma:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            La suscripción por usuario o por plan durante 36 meses, con el
            crecimiento de tu equipo y los cambios de plan que vas a necesitar.
          </li>
          <li className={styles.li}>
            La implementación: configuración, migración de datos y
            capacitación.
          </li>
          <li className={styles.li}>
            Las integraciones con tus otros sistemas y los módulos o add-ons
            que se cobran aparte.
          </li>
          <li className={styles.li}>
            El costo de lo que queda fuera: planillas, trabajo manual o
            herramientas extra para cubrir lo que el producto no hace.
          </li>
        </ul>
        <p className={styles.p}>
          En un ERP adaptado, suma la implementación, el desarrollo de las
          adaptaciones, las licencias o la suscripción según la edición, y el
          mantenimiento de esas adaptaciones cuando el ERP cambia de versión.
          Ese último punto se olvida seguido y pesa.
        </p>
        <p className={styles.p}>
          En un software a medida, suma el descubrimiento y el desarrollo, el
          hosting en la nube, el soporte y las mejoras que vas a pedir después
          de la salida a producción. Un sistema que se usa de verdad nunca está
          terminado.
        </p>
        <p className={styles.p}>
          Con los tres totales lado a lado, la comparación se vuelve honesta.
          Para el caso de automatizaciones puntuales tienes una referencia en{" "}
          <IntLink href="/blog/cuanto-cuesta-automatizar-un-proceso">
            cuánto cuesta automatizar un proceso
          </IntLink>{" "}
          y puedes estimar el retorno en la{" "}
          <IntLink href="/es/roi-calculator">calculadora de ROI</IntLink>.
        </p>
      </section>

      <section id="dependencia" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Dependencia del proveedor y dueño del código</h2>
        <p className={styles.p}>
          Con un SaaS, el proveedor decide el precio de la renovación, qué
          funciones se mantienen y cómo puedes sacar tus datos. Si sube la
          tarifa o descontinúa un módulo, tus opciones son aceptar o migrar.
          Antes de firmar, revisa cómo se exportan los datos y en qué formato.
        </p>
        <p className={styles.p}>
          Con software a medida, la dependencia se traslada al equipo que lo
          construyó. Si el código queda a nombre del proveedor, o nadie más
          entiende cómo está hecho, el riesgo es el mismo. Por eso hay que
          preguntar tres cosas: de quién es el código fuente, dónde está
          alojado y si hay documentación suficiente para que otro equipo lo
          tome.
        </p>
        <div className={ui.callout}>
          <p className={styles.p}>
            En nuestros proyectos el código fuente y la propiedad intelectual
            quedan del cliente. Puedes sumar un equipo interno o cambiar de
            proveedor sin reconstruir el sistema.
          </p>
        </div>
        <p className={styles.p}>
          En un ERP adaptado conviven ambas situaciones. El producto base es
          del fabricante y las adaptaciones son tuyas solo si el contrato lo
          dice. Pregúntalo por escrito. Si estás comparando proveedores,{" "}
          <PostLink slug="como-elegir-una-consultora-de-software">
            cómo elegir una consultora de software
          </PostLink>{" "}
          tiene una lista de verificación.
        </p>
      </section>

      <section id="tabla" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. Tabla comparativa</h2>
        <p className={styles.p}>
          Un resumen de cómo se comporta cada opción en los criterios
          anteriores.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Criterio</th>
                <th className={ui.th}>SaaS</th>
                <th className={ui.th}>ERP estándar adaptado</th>
                <th className={ui.th}>Software a medida</th>
              </tr>
            </thead>
            <tbody>
              {comparacion.map((c, i) => (
                <tr key={i}>
                  <td className={`${ui.td} font-semibold text-white`}>{c.criterio}</td>
                  <td className={ui.td}>{c.saas}</td>
                  <td className={ui.td}>{c.erp}</td>
                  <td className={ui.td}>{c.medida}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="preguntas" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Ocho preguntas para decidir</h2>
        <p className={styles.p}>
          Respóndelas con tu equipo antes de pedir cotizaciones. Si la mayoría
          apunta en una dirección, la decisión está tomada.
        </p>
        <ol className={styles.ol}>
          <li className={styles.li}>
            ¿Este proceso lo hace igual cualquier empresa de mi rubro? Si la
            respuesta es sí, empieza por un SaaS o un ERP.
          </li>
          <li className={styles.li}>
            ¿Existe un producto que cubra casi todo el proceso sin forzarlo? Pide
            una demo con tus datos y tus casos raros.
          </li>
          <li className={styles.li}>
            ¿Con cuántos sistemas tiene que conversar y cuáles tienen API?
          </li>
          <li className={styles.li}>
            ¿Cuántos usuarios voy a tener en tres años? En un SaaS por usuario,
            esa cifra define buena parte del costo.
          </li>
          <li className={styles.li}>
            ¿Qué pasa si el proveedor sube el precio o cierra el producto?
          </li>
          <li className={styles.li}>
            ¿Quién va a mantener el sistema? Si es a medida, ¿tengo equipo
            interno o dependo de un proveedor?
          </li>
          <li className={styles.li}>
            ¿Para cuándo lo necesito funcionando? Un SaaS se pone en marcha
            antes que cualquier desarrollo.
          </li>
          <li className={styles.li}>
            ¿El proceso está estable o sigue cambiando? Si nadie puede
            describirlo sin decir &quot;depende&quot;, ordénalo antes de
            comprar o construir.
          </li>
        </ol>
      </section>

      <section id="hibrida" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>8. La opción híbrida</h2>
        <p className={styles.p}>
          En la práctica, la mayoría de las empresas medianas con las que
          trabajamos termina con una combinación. El SaaS o el ERP cubre lo
          estándar. Las integraciones por API conectan los sistemas que lo
          permiten. Los robots RPA operan los que no tienen API, como portales
          bancarios o sistemas antiguos. Y el desarrollo a medida queda para el
          proceso que de verdad te diferencia.
        </p>
        <p className={styles.p}>
          Dos ejemplos de esa mezcla. Una vitivinícola exportadora chilena
          tenía SAP y los datos del SII llegaban en archivos TXT: un robot los
          lee, actualiza SAP y emite un reporte cada 30 minutos. En una
          agroindustria argentina, los movimientos de varios bancos se concilian
          contra Finnegans y la tarea pasó de 2 horas a 5 minutos (el método
          está en{" "}
          <IntLink href="/blog/como-automatizar-la-conciliacion-bancaria">
            cómo automatizar la conciliación bancaria
          </IntLink>
          ). En ninguno de los dos casos hubo que reemplazar el ERP.
        </p>
        <p className={styles.p}>
          La ventaja del enfoque híbrido es que cada pieza se cambia por
          separado. Un proyecto de automatización con RPA cuesta en promedio
          USD 6.000 con nosotros y suele terminar con un robot corriendo en tres
          semanas, así que puedes resolver primero lo urgente y decidir el
          desarrollo grande con más información. Revisa{" "}
          <IntLink href="/blog/como-integrar-rpa-con-tu-erp-sap-finnegans-y-otros">
            cómo integrar RPA con tu ERP
          </IntLink>{" "}
          y nuestro <IntLink href="/es/rpa">servicio de RPA</IntLink> si ese es tu
          caso.
        </p>
        <p className={styles.p}>
          Cuando sí corresponde construir, trabajamos en etapas: un
          descubrimiento gratuito que termina con un presupuesto detallado y un
          plan de sprints, diseño UX/UI, desarrollo ágil por sprints, pruebas y
          QA, despliegue y soporte. El detalle está en{" "}
          <IntLink href="/es/desarrollo-software">desarrollo de software</IntLink>{" "}
          y, para empresas chilenas, en{" "}
          <IntLink href="/es/desarrollo-software/chile">
            desarrollo de software a medida en Chile
          </IntLink>
          . Si quieres revisar tu caso,{" "}
          <IntLink href="/es/contact-us?servicio=software&origen=blog-software-a-medida-o-saas">escríbenos</IntLink>.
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
