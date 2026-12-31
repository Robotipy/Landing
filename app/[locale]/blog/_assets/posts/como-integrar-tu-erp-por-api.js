import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/como-integrar-tu-erp-por-api/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);

const faqs = [
  {
    q: "¿Qué se necesita para integrar un ERP con otros sistemas por API?",
    a: "Tres cosas: que el ERP tenga una API que cubra los datos que quieres mover, que tu empresa tenga acceso habilitado a esa API y alguien que programe la integración. Antes de eso conviene hacer un inventario de los sistemas y los datos que se intercambian, porque define qué servicios de la API vas a usar y en qué orden.",
  },
  {
    q: "¿Defontana tiene API para integrar otros sistemas?",
    a: "Sí. Según su documentación a octubre de 2026, Defontana tiene una API REST con token JWT que cubre contabilidad, ventas, compras, órdenes de compra, inventario, pedidos, despachos y precios. El acceso se pide a Postventa de Defontana módulo por módulo y el desarrollo de la integración corre por cuenta del cliente o de su proveedor. No encontramos servicios de conciliación bancaria ni un precio publicado del acceso.",
  },
  {
    q: "¿Qué hago si mi ERP no tiene API?",
    a: "Hay tres caminos. Un robot RPA puede operar la interfaz del ERP como lo haría una persona. Muchos ERP permiten cargas masivas por archivo, que se pueden generar y subir de forma automática. Y en algunos casos se puede leer la base de datos directamente, con cuidado de no escribir en ella sin el respaldo del fabricante. Lo habitual es combinar más de uno.",
  },
  {
    q: "¿Cuándo conviene RPA en vez de una integración por API?",
    a: "Cuando la API no existe, no cubre la tarea o el acceso depende de un tercero que no lo ha habilitado. También cuando el volumen es moderado y el proceso tiene que funcionar en semanas. Con volúmenes altos y una API estable, la integración directa es más rápida y se rompe menos.",
  },
  {
    q: "¿Cuánto tarda una integración de ERP por API?",
    a: "Depende de cuántos sistemas y flujos de datos haya, y de cuánto tarde el fabricante en habilitar el acceso. Por eso no damos un plazo antes de revisar el caso. En Robotipy el descubrimiento es gratuito y termina con un presupuesto detallado y un plan de sprints, con el plazo de cada etapa.",
  },
];

const errores = [
  {
    error: "Empezar a programar sin inventario",
    consecuencia:
      "Aparecen flujos de datos a mitad del proyecto y hay que rediseñar.",
    prevencion: "Mapear sistemas, datos, frecuencia y dueño antes de diseñar.",
  },
  {
    error: "Suponer que la API cubre todo",
    consecuencia:
      "Una parte del proceso sigue manual porque el servicio no existe.",
    prevencion:
      "Revisar la documentación servicio por servicio contra el inventario.",
  },
  {
    error: "No pedir el acceso a tiempo",
    consecuencia: "El desarrollo queda listo y espera la habilitación del fabricante.",
    prevencion: "Solicitar el acceso el primer día, en paralelo al diseño.",
  },
  {
    error: "Compartir el usuario de la integración",
    consecuencia:
      "No se sabe quién hizo qué. En algunas API, un token nuevo invalida los anteriores.",
    prevencion: "Un usuario dedicado por integración, con permisos acotados.",
  },
  {
    error: "Probar solo con datos de ejemplo",
    consecuencia:
      "Los RUT mal escritos, los decimales y los casos raros aparecen en producción.",
    prevencion: "Probar con una muestra de datos reales del último mes.",
  },
  {
    error: "Integrar sin monitoreo",
    consecuencia:
      "Un error silencioso descuadra la contabilidad durante semanas.",
    prevencion: "Alertas por error, registro de cada envío y conciliación periódica.",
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

const slug = "como-integrar-tu-erp-por-api";

export const post = {
  slug,
  locale: "es",
  title: "Integración ERP por API: cómo conectar tu ERP con otros sistemas",
  description:
    "Cómo integrar tu ERP por API con CRM, bancos, SII o ARCA y sistemas propios: pasos, cuándo usar RPA, errores típicos y qué hacer si tu ERP no tiene API.",
  keywords: [
    "integración erp api",
    "integrar erp con otros sistemas",
    "api defontana",
    "integración de sistemas erp",
    "erp sin api",
    "integrar erp con crm",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-12-29",
  image: {
    src: thumbnail,
    urlRelative: "/blog/como-integrar-tu-erp-por-api/header.jpeg",
    alt: "Diagrama de un ERP conectado por API con CRM, bancos y sistemas tributarios",
  },
  faq: faqs,
  cta: {
    titulo: "¿Tu ERP tiene que conversar con otros sistemas?",
    texto:
      "Revisamos qué datos se mueven, qué API tienes disponible y dónde conviene un robot. El descubrimiento no tiene costo y termina con un presupuesto y un plan de sprints.",
    botonLabel: "Revisar mi integración",
    botonUrl: "/es/contact-us",
    linkLabel: "Integración de ERP",
    linkUrl: "/es/integracion-erp",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Integrar tu ERP por API significa que los datos pasan de un sistema a
          otro sin que nadie los copie. Una nota de venta creada en el CRM
          aparece en el ERP. Un movimiento del banco queda conciliado. Una orden
          de compra recibida por correo se registra sola. La API es la puerta
          que el fabricante del ERP deja abierta para eso.
        </p>
        <p className={styles.p}>
          El problema es que esa puerta no siempre existe, no siempre cubre lo
          que necesitas y casi nunca está abierta por defecto. En Robotipy
          llevamos más de 80 proyectos de software y automatización en Chile y
          Argentina, con ERP como SAP, Finnegans, Defontana y Odoo. Este es el orden de trabajo que seguimos y los errores que más
          vemos.
        </p>
      </section>

      <nav className={ui.toc} aria-label="Tabla de contenidos">
        <div className={ui.tocTitle}>En este artículo</div>
        <ol className={ui.tocList}>
          <li>
            <a href="#inventario" className="link link-hover">
              Inventario de sistemas y datos
            </a>
          </li>
          <li>
            <a href="#api" className="link link-hover">
              Revisar la API disponible y su acceso
            </a>
          </li>
          <li>
            <a href="#api-o-rpa" className="link link-hover">
              Decidir entre API y RPA
            </a>
          </li>
          <li>
            <a href="#diseno" className="link link-hover">
              Diseñar la integración
            </a>
          </li>
          <li>
            <a href="#pruebas" className="link link-hover">
              Probar con datos reales
            </a>
          </li>
          <li>
            <a href="#monitoreo" className="link link-hover">
              Monitorear en producción
            </a>
          </li>
          <li>
            <a href="#errores" className="link link-hover">
              Errores típicos
            </a>
          </li>
          <li>
            <a href="#sin-api" className="link link-hover">
              Qué hacer si tu ERP no tiene API
            </a>
          </li>
          <li>
            <a href="#faq" className="link link-hover">
              Preguntas frecuentes
            </a>
          </li>
        </ol>
      </nav>

      <section id="inventario" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Inventario de sistemas y datos</h2>
        <p className={styles.p}>
          Antes de abrir la documentación de cualquier API, haz una lista de lo
          que se mueve hoy entre sistemas, aunque se mueva a mano. Para cada
          flujo anota cinco cosas:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Origen y destino: por ejemplo, del CRM al ERP, o del portal del
            banco al módulo de tesorería.
          </li>
          <li className={styles.li}>
            Qué dato viaja: nota de venta, factura, cliente, movimiento
            bancario, orden de compra.
          </li>
          <li className={styles.li}>
            Con qué frecuencia y en qué volumen: una vez al día, cada hora, en
            el momento.
          </li>
          <li className={styles.li}>
            Qué sistema manda en ese dato. Si el cliente existe en el CRM y en
            el ERP, uno de los dos tiene que ser la fuente oficial.
          </li>
          <li className={styles.li}>
            Quién es el dueño del proceso y quién responde si falla.
          </li>
        </ul>
        <p className={styles.p}>
          En Chile suelen aparecer el SII y los bancos. En Argentina, ARCA y los
          bancos. Casi siempre hay además un CRM y algún sistema propio, como
          una planilla compartida que cumple el rol de sistema. Este inventario
          define el alcance real del proyecto.
        </p>
      </section>

      <section id="api" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. Revisar la API disponible y su acceso</h2>
        <p className={styles.p}>
          Con el inventario en la mano, revisa la documentación de la API del
          ERP servicio por servicio. La pregunta concreta es si existe un
          servicio para cada flujo de la lista, tanto para leer como para
          escribir. Que el ERP &quot;tenga API&quot; dice poco si justo falta el
          servicio que necesitas.
        </p>
        <p className={styles.p}>
          Defontana sirve de ejemplo. Según su documentación a octubre de 2026,
          su API REST con token JWT cubre contabilidad, ventas, compras, órdenes
          de compra, inventario, pedidos, despachos y precios. El acceso se pide
          a Postventa de Defontana módulo por módulo, y el desarrollo de la
          integración corre por cuenta del cliente o de su proveedor. No
          encontramos servicios de conciliación bancaria ni un precio publicado
          del acceso. El detalle está en{" "}
          <IntLink href="/blog/como-automatizar-defontana">
            API de Defontana: qué cubre y cómo pedir acceso
          </IntLink>
          .
        </p>
        <p className={styles.p}>
          El acceso es el otro frente. En muchos ERP hay que pedirlo al
          fabricante o al partner que lo implementó, y a veces tiene costo. Una
          clínica nos preguntó una vez por qué no conectarse directo a la API de
          Softland en vez de usar un robot. La respuesta fue que ese acceso
          dependía de que Softland lo habilitara, y eso no estaba confirmado.
          Pide el acceso el primer día, en paralelo con todo lo demás.
        </p>
      </section>

      <section id="api-o-rpa" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Decidir entre API y RPA</h2>
        <p className={styles.p}>
          Con la revisión hecha, cada flujo del inventario cae en uno de tres
          grupos. Los que tienen servicio en la API y acceso habilitado van por
          API. Los que no tienen servicio, o cuyo acceso depende de un tercero,
          van con un robot RPA que opera la pantalla. Los que cruzan ambos
          mundos se resuelven con una mezcla.
        </p>
        <p className={styles.p}>
          La API gana cuando el volumen es alto y el servicio es estable: no
          depende de la ubicación de un botón y devuelve errores claros. El robot
          gana cuando no hay otra puerta o cuando el proceso tiene que funcionar
          pronto. Un proyecto de automatización con RPA cuesta en promedio USD
          6.000 con nosotros y suele terminar con un robot corriendo en tres
          semanas. Comparamos ambos caminos en{" "}
          <IntLink href="/blog/rpa-vs-desarrollo-a-medida">
            RPA vs desarrollo a medida
          </IntLink>{" "}
          y en{" "}
          <IntLink href="/blog/como-integrar-rpa-con-tu-erp-sap-finnegans-y-otros">
            cómo integrar RPA con tu ERP
          </IntLink>
          .
        </p>
      </section>

      <section id="diseno" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Diseñar la integración</h2>
        <p className={styles.p}>
          El diseño responde preguntas que, si se dejan para después, se pagan
          en producción. Las más importantes:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Disparador: ¿la integración corre por evento, por horario o a
            pedido? Una vitivinícola exportadora chilena, por ejemplo, necesitaba
            que los TXT del SII actualizaran SAP con un reporte cada 30 minutos.
          </li>
          <li className={styles.li}>
            Mapeo de campos: cómo se traduce cada campo de un sistema al otro,
            incluidos códigos de producto, centros de costo y formatos de RUT o
            CUIT.
          </li>
          <li className={styles.li}>
            Duplicados: qué pasa si el mismo documento se envía dos veces. La
            integración debe reconocerlo y no crear un segundo registro.
          </li>
          <li className={styles.li}>
            Errores y reintentos: qué se reintenta solo, qué queda en una lista
            para revisión humana y a quién se avisa.
          </li>
          <li className={styles.li}>
            Credenciales: un usuario dedicado por integración, con permisos
            solo para lo que usa, y secretos guardados fuera del código.
          </li>
        </ul>
        <p className={styles.p}>
          Si los sistemas son SaaS, el código de la integración suele vivir en
          un servicio pequeño propio. Nosotros lo construimos con Node.js o
          Python (FastAPI) y lo desplegamos en AWS o Google Cloud. En un holding
          chileno de industria y hotelería, la integración entre HubSpot y SAP
          para las notas de venta siguió este esquema. Si todavía estás
          decidiendo qué sistemas comprar y cuáles construir, revisa{" "}
          <IntLink href="/blog/software-a-medida-o-saas">
            software a medida o SaaS
          </IntLink>
          .
        </p>
      </section>

      <section id="pruebas" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Probar con datos reales</h2>
        <p className={styles.p}>
          Los datos de ejemplo pasan todas las pruebas. Los reales traen RUT con
          dígito verificador mal escrito, glosas bancarias truncadas, productos
          dados de baja y notas de crédito que nadie esperaba. Toma una muestra
          del último mes, con sus casos raros, y pásala completa por la
          integración en un ambiente de pruebas.
        </p>
        <p className={styles.p}>
          Compara el resultado contra lo que hizo la persona a mano en ese
          mismo período. Las diferencias muestran reglas que nadie había
          escrito. En un proyecto de siderurgia, las órdenes de compra pasan del
          documento a SAP entre tres sistemas, y el resultado fue cero errores
          de transcripción. Esa cifra solo se puede afirmar cuando las
          pruebas incluyeron los casos difíciles.
        </p>
        <p className={styles.p}>
          Revisa también las condiciones del ambiente de pruebas del ERP.
          Algunos tienen horario restringido (el de Defontana, por ejemplo,
          funciona de lunes a viernes), y eso afecta el calendario.
        </p>
      </section>

      <section id="monitoreo" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. Monitorear en producción</h2>
        <p className={styles.p}>
          Una integración sin monitoreo falla en silencio. El síntoma aparece
          semanas después, cuando contabilidad no cuadra. Para evitarlo, deja
          tres mecanismos funcionando desde el primer día:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Registro de cada envío, con su resultado y la respuesta del ERP.
          </li>
          <li className={styles.li}>
            Alertas por correo o chat cuando algo falla o cuando la integración
            deja de correr.
          </li>
          <li className={styles.li}>
            Una conciliación periódica entre origen y destino: cuántos
            documentos salieron y cuántos llegaron.
          </li>
        </ul>
        <p className={styles.p}>
          Define también quién atiende esas alertas. Una alerta que llega a un
          buzón que nadie revisa equivale a no tener alertas.
        </p>
      </section>

      <section id="errores" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Errores típicos</h2>
        <p className={styles.p}>
          Estos son los que más vemos al tomar integraciones que empezó otro
          equipo, o al revisar las que la empresa hizo por su cuenta.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Error</th>
                <th className={ui.th}>Qué provoca</th>
                <th className={ui.th}>Cómo evitarlo</th>
              </tr>
            </thead>
            <tbody>
              {errores.map((e, i) => (
                <tr key={i}>
                  <td className={`${ui.td} font-semibold text-white`}>{e.error}</td>
                  <td className={ui.td}>{e.consecuencia}</td>
                  <td className={ui.td}>{e.prevencion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sin-api" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>8. Qué hacer si tu ERP no tiene API</h2>
        <p className={styles.p}>
          Pasa más de lo que parece, sobre todo con ERP instalados hace años o
          con versiones locales. Tienes tres alternativas, y se pueden combinar.
        </p>
        <p className={styles.p}>
          La primera es un robot RPA que entra al ERP con su propio usuario y
          hace en los menús lo que hace hoy tu analista. En una agroindustria
          argentina, un robot concilia los movimientos de varios bancos contra
          Finnegans y la tarea pasó de 2 horas a 5 minutos. El flujo completo
          está en{" "}
          <IntLink href="/blog/como-automatizar-la-conciliacion-bancaria">
            cómo automatizar la conciliación bancaria
          </IntLink>
          . Para SAP tenemos una guía en{" "}
          <IntLink href="/blog/que-procesos-de-sap-se-pueden-automatizar-con-rpa">
            qué procesos de SAP se pueden automatizar con RPA
          </IntLink>
          .
        </p>
        <p className={styles.p}>
          La segunda es la carga masiva por archivo. Muchos ERP aceptan
          planillas o archivos planos con un formato fijo. Un script o un robot
          puede generarlos a partir del otro sistema y subirlos a la hora que
          corresponda.
        </p>
        <p className={styles.p}>
          La tercera es leer la base de datos directamente. Sirve para extraer
          información, pero escribir en ella sin respaldo del fabricante es
          riesgoso, porque te saltas las validaciones del ERP. La evaluamos caso
          a caso.
        </p>
        <div className={ui.callout}>
          <p className={styles.p}>
            Si el ERP ya no da para más, a veces la integración correcta es una
            migración. Para una empresa industrial argentina planificamos en
            cuatro meses por sprints una intranet y extranet en Odoo 18, con
            facturación, logística, integración con ARCA y migración de SQL a
            PostgreSQL.
          </p>
        </div>
        <p className={styles.p}>
          Nuestro servicio de{" "}
          <IntLink href="/es/integracion-erp">integración de ERP</IntLink> cubre
          los tres caminos, y los proyectos más grandes van por{" "}
          <IntLink href="/es/desarrollo-software">desarrollo de software</IntLink>{" "}
          (en Chile, por{" "}
          <IntLink href="/es/desarrollo-software/chile">
            desarrollo de software a medida en Chile
          </IntLink>
          ). Partimos con un descubrimiento gratuito que termina con un
          presupuesto detallado y un plan de sprints, y el código que
          escribimos queda de tu propiedad. Si estás comparando proveedores,{" "}
          <PostLink slug="como-elegir-una-consultora-de-software">
            cómo elegir una consultora de software
          </PostLink>{" "}
          te puede servir. Para revisar tu caso,{" "}
          <IntLink href="/es/contact-us?servicio=software&origen=blog-como-integrar-tu-erp-por-api">escríbenos</IntLink>.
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
