import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import thumbnail from "@/public/blog/cuanto-cuesta-un-software-a-medida/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);
const Lead = ({ children }) => (
  <strong className="font-bold text-white">{children}</strong>
);

const faqs = [
  {
    q: "¿Cuánto cuesta un software a medida en Robotipy?",
    a: "Los proyectos de software a medida parten en USD 10.000 y pueden llegar a cerca de USD 100.000, según el alcance. El número exacto sale del descubrimiento, que es gratuito y termina con un presupuesto detallado y un plan de sprints.",
  },
  {
    q: "¿Cuánto demora desarrollar un software a medida?",
    a: "Depende del alcance. Como referencia, una intranet y extranet en Odoo 18 para una empresa industrial argentina, con facturación, logística, integración con ARCA y migración de SQL a PostgreSQL, se planificó en cuatro meses por sprints. Un sistema con menos módulos e integraciones puede tomar menos.",
  },
  {
    q: "¿Qué costos hay después de entregar el software?",
    a: "Tres principales: el hosting en la nube, el mantenimiento (actualizaciones de seguridad, corrección de errores y monitoreo) y la evolución, es decir, las funciones nuevas que vas a querer agregar con el uso. Pide que la propuesta los estime por separado del desarrollo.",
  },
  {
    q: "¿Por qué no pueden darme un precio sin hacer un descubrimiento?",
    a: "Porque el precio depende de factores que no se ven en una primera reunión: cuántos módulos y roles hay, qué integraciones existen y en qué estado están los datos que hay que migrar. Un precio sin descubrimiento suele traer un margen alto para cubrir lo desconocido, o cambios de alcance más adelante.",
  },
  {
    q: "¿Cuándo conviene RPA en vez de un software a medida?",
    a: "Cuando el problema es un proceso repetitivo entre sistemas que ya funcionan, como copiar datos de un portal al ERP. En Robotipy un proyecto de RPA cuesta en promedio USD 6.000, más una licencia de USD 2.640 solo si no tienes una propia, y suele terminar con un robot corriendo en tres semanas.",
  },
];

const factores = [
  {
    factor: "Alcance y número de módulos",
    impacto:
      "Cada módulo suma pantallas, reglas de negocio y pruebas. Es el factor que más mueve el total.",
    preguntar: "¿Qué módulos son imprescindibles para la primera versión?",
  },
  {
    factor: "Usuarios y roles",
    impacto:
      "Más roles significa más permisos, vistas distintas y flujos de aprobación que probar.",
    preguntar: "¿Quiénes usan el sistema y qué puede ver o hacer cada uno?",
  },
  {
    factor: "Integraciones con ERP y terceros",
    impacto:
      "Una API documentada es rápida de integrar. Un sistema sin API o con datos inconsistentes multiplica el trabajo.",
    preguntar: "¿Con qué sistemas conversa y cómo exponen sus datos?",
  },
  {
    factor: "Migración de datos",
    impacto:
      "Limpiar, transformar y validar datos históricos suele tomar más de lo que se cree.",
    preguntar: "¿Cuántos datos hay que traer y en qué estado están?",
  },
  {
    factor: "App móvil",
    impacto:
      "Suma diseño, desarrollo y publicación en tiendas, aunque comparta backend con la versión web.",
    preguntar: "¿La app móvil es necesaria desde el inicio o puede esperar?",
  },
  {
    factor: "Requisitos de seguridad",
    impacto:
      "Auditoría, cifrado, autenticación con el directorio de la empresa o normas del sector agregan trabajo y pruebas.",
    preguntar: "¿Qué exige tu área de TI o tu regulador?",
  },
  {
    factor: "Soporte",
    impacto:
      "El nivel de respuesta pactado (horario hábil o continuo) define el costo mensual posterior.",
    preguntar: "¿Qué pasa si el sistema falla un domingo?",
  },
];

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
  table: "w-full border-collapse my-7 text-[15px] rounded-xl overflow-hidden",
  th: "bg-primary text-white text-left text-[13px] font-semibold px-4 py-3 border-b border-white/10",
  td: "px-4 py-3 border-b border-white/10 text-white/90 align-top",
  toc: "rounded-xl border border-white/10 border-l-4 border-l-accent bg-white/5 p-6 my-8",
  tocTitle: "text-xs uppercase tracking-widest font-bold text-accent mb-3",
  tocList: "list-decimal pl-5 space-y-1.5 text-white/90 text-[15px]",
};

const slug = "cuanto-cuesta-un-software-a-medida";

export const post = {
  slug,
  locale: "es",
  title: "Cuánto cuesta un software a medida en Chile y Argentina",
  description:
    "Cuánto cuesta un software a medida en Chile y Argentina: qué mueve el precio, cómo se cotiza por sprints, costos posteriores y cuándo conviene una alternativa.",
  keywords: [
    "cuánto cuesta un software a medida",
    "precio desarrollo de software",
    "costo de un software a medida",
    "cotización desarrollo de software",
    "precio software a medida chile",
    "precio software a medida argentina",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-14",
  updatedAt: "2027-01-14",
  image: {
    src: thumbnail,
    urlRelative: "/blog/cuanto-cuesta-un-software-a-medida/header.jpeg",
    alt: "Cuánto cuesta un software a medida en Chile y Argentina",
  },
  faq: faqs,
  cta: {
    titulo: "¿Quieres saber cuánto costaría tu sistema?",
    texto:
      "El descubrimiento no tiene costo y termina con un presupuesto detallado y un plan de sprints. Con eso decides si avanzar, con nosotros o con otro proveedor.",
    botonLabel: "Pedir presupuesto",
    botonUrl: "/es/contact-us",
    linkLabel: "Desarrollo de software a medida",
    linkUrl: "/es/desarrollo-software",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Cuánto cuesta un software a medida depende sobre todo de cuántos
          módulos tiene, con qué sistemas se integra y qué datos hay que migrar.
          Por eso dos sistemas que en una reunión parecen iguales pueden terminar
          con precios muy distintos.
        </p>
        <p className={styles.p}>
          Aquí va nuestro rango real, los factores que mueven el precio, cómo se
          arma una cotización seria, los costos que vienen después de la entrega
          y los casos en que conviene una alternativa más barata.
        </p>
      </section>

      <nav className={ui.toc} aria-label="Tabla de contenidos">
        <div className={ui.tocTitle}>En este artículo</div>
        <ol className={ui.tocList}>
          <li><a href="#rango" className="link link-hover">El rango de precio en Robotipy</a></li>
          <li><a href="#factores" className="link link-hover">Qué mueve el precio</a></li>
          <li><a href="#como-se-cotiza" className="link link-hover">Cómo se cotiza un software a medida</a></li>
          <li><a href="#plazos" className="link link-hover">Cuánto demora</a></li>
          <li><a href="#costos-posteriores" className="link link-hover">Costos después de la entrega</a></li>
          <li><a href="#comparables" className="link link-hover">Cómo pedir presupuestos comparables</a></li>
          <li><a href="#alternativas" className="link link-hover">Cuándo conviene una alternativa más barata</a></li>
          <li><a href="#faq" className="link link-hover">Preguntas frecuentes</a></li>
        </ol>
      </nav>

      <section id="rango" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. El rango de precio en Robotipy</h2>
        <p className={styles.p}>
          En Robotipy, los proyectos de software a medida{" "}
          <strong className={styles.strong}>
            parten en USD 10.000 y pueden llegar a cerca de USD 100.000
          </strong>
          , según el alcance. Hemos hecho más de 80 proyectos de software y
          automatización en Chile y Argentina, y ese es el rango en el que caen
          los desarrollos a medida.
        </p>
        <p className={styles.p}>
          El rango es amplio porque los proyectos también lo son. En el extremo
          bajo hay sistemas con pocos módulos, pocos roles y una o ninguna
          integración. En el alto, plataformas con varios módulos, integraciones
          con ERP y terceros, migración de datos históricos y app móvil.
        </p>
        <p className={styles.p}>
          El número exacto de tu proyecto sale del descubrimiento. Esa etapa es
          gratuita y termina con un presupuesto detallado y un plan de sprints.
        </p>
      </section>

      <section id="factores" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. Qué mueve el precio</h2>
        <p className={styles.p}>
          Estos son los factores que más pesan en el costo de un desarrollo. Para
          cada uno, la pregunta que conviene responder antes de pedir
          presupuesto.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Factor</th>
                <th className={ui.th}>Cómo afecta el precio</th>
                <th className={ui.th}>Qué definir antes</th>
              </tr>
            </thead>
            <tbody>
              {factores.map((f, i) => (
                <tr key={i}>
                  <td className={`${ui.td} font-semibold text-white`}>{f.factor}</td>
                  <td className={ui.td}>{f.impacto}</td>
                  <td className={ui.td}>{f.preguntar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          <Lead>Las integraciones son el factor más subestimado.</Lead> En la
          primera reunión suenan como una línea más del alcance. En la práctica,
          conectar un ERP sin API documentada o con datos inconsistentes puede
          tomar tanto como un módulo completo. Si tu proyecto depende de tu ERP,
          revisa antes{" "}
          <IntLink href="/blog/como-integrar-tu-erp-por-api">
            cómo integrar tu ERP por API
          </IntLink>
          .
        </p>
        <p className={styles.p}>
          <Lead>La migración de datos va segunda.</Lead> Traer años de
          información desde planillas o desde una base antigua obliga a limpiar
          duplicados, completar campos y validar cada carga con el área dueña de
          los datos.
        </p>
        <p className={styles.p}>
          La tecnología pesa menos de lo que se cree. Trabajamos con React y
          Next.js, Node.js, Python (Django o FastAPI), PostgreSQL o MongoDB,
          React Native y AWS o Google Cloud. Elegir entre una u otra opción del
          stack rara vez cambia el precio tanto como sumar un módulo o una
          integración.
        </p>
      </section>

      <section id="como-se-cotiza" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Cómo se cotiza un software a medida</h2>
        <p className={styles.p}>
          Una cotización seria se arma después de un descubrimiento. En esa
          etapa se levantan los flujos, los usuarios, las integraciones y los
          datos, y se define qué entra en la primera versión.
        </p>
        <p className={styles.p}>
          Con eso se estima cuántas personas necesita el proyecto y durante
          cuántos meses, y se reparte el trabajo en sprints. El precio sale de
          esos meses de equipo. Por eso un presupuesto bien hecho muestra qué
          se entrega en cada sprint y no solo un total.
        </p>
        <p className={styles.p}>
          Nuestro método sigue ese orden: descubrimiento gratuito, diseño UX/UI,
          desarrollo ágil por sprints, pruebas y QA, despliegue y soporte. Al
          cierre, el código fuente y la propiedad intelectual quedan a nombre
          del cliente.
        </p>
        <p className={styles.p}>
          Si te envían un precio cerrado sin haber hecho preguntas, el
          proveedor está cotizando a ciegas. O incluyó un margen alto para
          cubrir lo que no sabe, o va a pedir cambios de alcance más adelante.
        </p>
      </section>

      <section id="plazos" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Cuánto demora</h2>
        <p className={styles.p}>
          El plazo sigue al alcance, igual que el precio. Como referencia, una
          intranet y extranet en Odoo 18 para una empresa industrial argentina
          se planificó en cuatro meses por sprints. Incluía facturación,
          logística, integración con ARCA y migración de SQL a PostgreSQL.
        </p>
        <p className={styles.p}>
          Un sistema con menos módulos y sin migración puede tomar menos. Uno con
          varias integraciones y app móvil, más. En cualquier caso, el plan de
          sprints debería decirte qué vas a ver funcionando en cada entrega, para
          que no tengas que esperar al final para saber cómo va el proyecto.
        </p>
      </section>

      <section id="costos-posteriores" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Costos después de la entrega</h2>
        <p className={styles.p}>
          El precio del desarrollo es la parte más visible. Después vienen tres
          costos que conviene presupuestar desde el principio:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Hosting: servidores, base de datos, almacenamiento y respaldos en la
            nube. Depende del número de usuarios, del volumen de datos y de la
            disponibilidad que necesites.
          </li>
          <li className={styles.li}>
            Mantenimiento: actualizaciones de seguridad y de librerías,
            corrección de errores y monitoreo. Un sistema que nadie mantiene se
            vuelve inseguro y cada vez más caro de cambiar.
          </li>
          <li className={styles.li}>
            Evolución: las funciones nuevas que aparecen con el uso. Casi todos
            los sistemas crecen después de la primera versión, y eso se cotiza
            aparte.
          </li>
        </ul>
        <p className={styles.p}>
          Pide que la propuesta estime estos tres costos por separado. Así
          puedes comparar el costo total a dos o tres años y no solo el precio
          de entrada.
        </p>
      </section>

      <section id="comparables" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. Cómo pedir presupuestos comparables</h2>
        <p className={styles.p}>
          Si cada proveedor recibe una explicación distinta, vas a recibir
          presupuestos de proyectos distintos. Para evitarlo:
        </p>
        <ol className={styles.ol}>
          <li className={styles.li}>
            Envía a todos el mismo documento con el problema, los usuarios, los
            sistemas con los que hay que integrarse y los datos a migrar.
          </li>
          <li className={styles.li}>
            Pide el precio desglosado por módulos o sprints, con el equipo y la
            duración.
          </li>
          <li className={styles.li}>
            Exige que cada uno escriba qué incluye y qué no: QA, migración, app
            móvil, despliegue, garantía.
          </li>
          <li className={styles.li}>
            Pide los supuestos por escrito y cómo cambia el precio si alguno
            falla.
          </li>
          <li className={styles.li}>
            Confirma que el código y la propiedad intelectual quedan a nombre de
            tu empresa.
          </li>
          <li className={styles.li}>
            Pide la estimación de hosting, mantenimiento y evolución.
          </li>
        </ol>
        <p className={styles.p}>
          Con esa base puedes usar la tabla con puntaje que propusimos en{" "}
          <IntLink href="/blog/como-elegir-una-consultora-de-software">
            cómo elegir una consultora de software
          </IntLink>{" "}
          y comparar el precio junto con el resto de los criterios.
        </p>
      </section>

      <section id="alternativas" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Cuándo conviene una alternativa más barata</h2>
        <p className={styles.p}>
          Un desarrollo a medida se justifica cuando tu proceso es propio y
          ninguna herramienta del mercado lo cubre bien. Si no es tu caso, hay
          tres caminos más económicos.
        </p>
        <h3 className={styles.h3}>RPA</h3>
        <p className={styles.p}>
          Si el problema es un proceso repetitivo entre sistemas que ya
          funcionan, un robot puede resolverlo sin construir nada nuevo. En
          Robotipy un proyecto de RPA cuesta en promedio USD 6.000, más una
          licencia de USD 2.640 solo si no tienes una propia, y el soporte parte
          en USD 300 al mes. Suele terminar con un robot corriendo en tres
          semanas. El detalle está en{" "}
          <IntLink href="/blog/cuanto-cuesta-automatizar-un-proceso">
            cuánto cuesta automatizar un proceso
          </IntLink>{" "}
          y la comparación en{" "}
          <IntLink href="/blog/rpa-vs-desarrollo-a-medida">
            RPA vs desarrollo a medida
          </IntLink>
          .
        </p>
        <h3 className={styles.h3}>SaaS</h3>
        <p className={styles.p}>
          Para procesos estándar, como un CRM, una mesa de ayuda o la gestión de
          tareas, un SaaS suele salir más barato y estar listo antes. Analizamos
          cuándo conviene cada camino en{" "}
          <IntLink href="/blog/software-a-medida-o-saas">
            software a medida o SaaS
          </IntLink>
          .
        </p>
        <h3 className={styles.h3}>ERP adaptado</h3>
        <p className={styles.p}>
          Si lo que necesitas es parecido a un ERP con algunas reglas propias,
          adaptar uno existente puede costar menos que partir de cero. Para una
          agropecuaria argentina adaptamos Odoo con consignación, facturación y
          stock por lotes. Revisa nuestro servicio de{" "}
          <IntLink href="/es/integracion-erp">integración de ERP</IntLink> si ese
          es tu caso.
        </p>
        <p className={styles.p}>
          Si después de revisar estas alternativas el desarrollo a medida sigue
          siendo la mejor opción, conoce cómo trabajamos en{" "}
          <IntLink href="/es/desarrollo-software">desarrollo de software</IntLink>{" "}
          (con páginas para{" "}
          <IntLink href="/es/desarrollo-software/chile">Chile</IntLink> y{" "}
          <IntLink href="/es/desarrollo-software/argentina">Argentina</IntLink>) o{" "}
          <IntLink href="/es/contact-us?servicio=software&origen=blog-cuanto-cuesta-un-software-a-medida">escríbenos</IntLink> para partir con el
          descubrimiento.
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
