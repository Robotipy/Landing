import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/como-automatizar-facturas-arca/header.jpeg";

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
    q: "¿Cambió algo para facturar desde que la AFIP pasó a llamarse ARCA?",
    a: "El Decreto 953/2024 disolvió la AFIP y creó la ARCA como su continuadora, con las mismas funciones. Para facturar se mantienen la CUIT, la clave fiscal y los web services de factura electrónica. Lo que sí hay que seguir son las resoluciones generales que cambian el contenido de los comprobantes, porque obligan a actualizar los sistemas que emiten facturas.",
  },
  {
    q: "¿Qué web service de ARCA uso para emitir facturas?",
    a: "Según la documentación de ARCA, wsfev1 sirve para comprobantes A, B, C y M sin detalle de ítems; wsmtxca para comprobantes A y B con detalle de ítems; y wsfexv1 para facturas de exportación tipo E. Todos requieren autenticarse antes con el WSAA usando un certificado digital emitido por ARCA.",
  },
  {
    q: "¿Qué hago si el web service de ARCA está caído y tengo que facturar?",
    a: "Si emites por web service, la primera opción de contingencia es el CAEA, según la Resolución General 5.785. Es un código que se pide por web service para cada quincena, desde cinco días antes de que empiece, y se usa en puntos de venta habilitados para eso. Después hay que informar los comprobantes emitidos, a más tardar el octavo día corrido posterior al fin de la quincena.",
  },
  {
    q: "¿Cómo descargo automáticamente las facturas que me emiten mis proveedores?",
    a: "Los comprobantes electrónicos recibidos se consultan en el servicio Mis Comprobantes del sitio de ARCA, con CUIT y clave fiscal, y se pueden exportar. Un robot RPA puede entrar cada día, descargar el listado, revisarlo y cargarlo en tu ERP o cruzarlo con órdenes de compra y remitos.",
  },
  {
    q: "¿Necesito un robot o basta con una integración por API?",
    a: "Para emitir facturas, lo correcto es integrar tu sistema con los web services de ARCA, y muchos ERP ya lo traen resuelto. El robot conviene para lo que se hace en las pantallas del sitio, como descargar comprobantes recibidos desde Mis Comprobantes, o cuando tu sistema de facturación no tiene la integración y no se puede cambiar.",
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

const webservices = [
  {
    ws: "wsfev1",
    uso: "Comprobantes A, B, C y M sin detalle de ítems. Es el más usado.",
  },
  {
    ws: "wsmtxca",
    uso: "Comprobantes A y B con detalle de ítems.",
  },
  {
    ws: "wsfexv1",
    uso: "Facturas de exportación (tipo E).",
  },
  {
    ws: "WSAA",
    uso: "No emite facturas: entrega el ticket de acceso que piden todos los anteriores, a partir de tu certificado digital.",
  },
];

const slug = "como-automatizar-facturas-arca";

export const post = {
  slug,
  locale: "es",
  title: "Cómo automatizar facturas en ARCA (ex AFIP): emisión y comprobantes recibidos",
  description:
    "Cómo automatizar la emisión de facturas con los web services de ARCA, qué hacer si están caídos (CAEA) y cómo descargar los comprobantes recibidos desde Mis Comprobantes, con un robot o por API.",
  keywords: [
    "automatizar facturas arca",
    "automatizar facturas afip",
    "factura electrónica arca web service",
    "wsfev1 arca",
    "mis comprobantes recibidos arca",
    "web service arca caído",
    "caea contingencia",
    "automatizar carga de facturas argentina",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.fintech),
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-12-26",
  image: {
    src: thumbnail,
    urlRelative: "/blog/como-automatizar-facturas-arca/header.jpeg",
    alt: "Flujo de facturas automatizado entre ARCA y el ERP de una empresa argentina",
  },
  faq: faqs,
  cta: {
    titulo: "¿Tu equipo carga facturas de ARCA a mano, o tu sistema se detiene cuando ARCA se cae?",
    texto:
      "Revisamos cómo emites y cómo recibes comprobantes, qué sistemas usas y dónde se va el tiempo. Te decimos qué se integra por API y qué conviene hacer con un robot.",
    botonLabel: "Evaluar mi proceso",
    botonUrl: "/es/contact-us",
    linkLabel: "Rocketbot en Argentina",
    linkUrl: "/es/rocketbot/argentina",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          En la mayoría de las empresas argentinas, las facturas pasan por ARCA
          dos veces. Una cuando las emites y necesitas el CAE. Otra cuando tus
          proveedores te facturan y alguien tiene que bajar esos comprobantes,
          revisarlos y cargarlos en el ERP. Las dos se pueden automatizar, pero
          con herramientas distintas.
        </p>
        <p className={styles.p}>
          Esta guía explica qué ofrece ARCA para cada caso, según su
          documentación oficial, y cómo lo resolvemos en proyectos de
          automatización en Argentina.
        </p>
      </section>

      <nav className={ui.toc} aria-label="Tabla de contenidos">
        <div className={ui.tocTitle}>En este artículo</div>
        <ol className={ui.tocList}>
          <li>
            <a href="#arca" className="link link-hover">
              De AFIP a ARCA: qué cambió para facturar
            </a>
          </li>
          <li>
            <a href="#emision" className="link link-hover">
              Emitir facturas: los web services
            </a>
          </li>
          <li>
            <a href="#certificado" className="link link-hover">
              El certificado digital, el paso que más demora
            </a>
          </li>
          <li>
            <a href="#contingencia" className="link link-hover">
              Si ARCA no responde: el CAEA
            </a>
          </li>
          <li>
            <a href="#recibidas" className="link link-hover">
              Comprobantes recibidos: Mis Comprobantes
            </a>
          </li>
          <li>
            <a href="#api-o-rpa" className="link link-hover">
              ¿API o robot?
            </a>
          </li>
          <li>
            <a href="#faq" className="link link-hover">
              Preguntas frecuentes
            </a>
          </li>
        </ol>
      </nav>

      <section id="arca" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. De AFIP a ARCA: qué cambió para facturar</h2>
        <p className={styles.p}>
          El{" "}
          <ExtLink href="https://www.argentina.gob.ar/normativa/nacional/decreto-953-2024-405666">
            Decreto 953/2024
          </ExtLink>{" "}
          disolvió la AFIP y creó la Agencia de Recaudación y Control Aduanero
          (ARCA), que asumió sus funciones, su personal y sus sistemas. Para
          facturar, la CUIT, la clave fiscal y los web services siguen siendo los
          mismos. Por eso todavía se busca &quot;automatizar facturas AFIP&quot;:
          es el mismo trámite con otro nombre.
        </p>
        <p className={styles.p}>
          Lo que sí cambia con el tiempo son las reglas sobre el contenido de los
          comprobantes. ARCA publicó manuales para desarrolladores con las
          adecuaciones de la Resolución General 5.616/2024, y cada cambio de ese
          tipo obliga a actualizar el sistema que emite. Si tu facturación
          depende de un desarrollo propio, alguien tiene que seguir esas
          resoluciones.
        </p>
      </section>

      <section id="emision" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. Emitir facturas: los web services</h2>
        <p className={styles.p}>
          Para emitir comprobantes electrónicos desde tu propio sistema, ARCA
          ofrece web services SOAP. Según su{" "}
          <ExtLink href="https://www.arca.gob.ar/ws/documentacion/ws-factura-electronica.asp">
            documentación de factura electrónica
          </ExtLink>
          , los principales son estos:
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Web service</th>
                <th className={ui.th}>Para qué sirve</th>
              </tr>
            </thead>
            <tbody>
              {webservices.map((w) => (
                <tr key={w.ws}>
                  <td className={`${ui.td} font-semibold text-white`}>{w.ws}</td>
                  <td className={ui.td}>{w.uso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          El flujo es siempre el mismo: tu sistema pide un ticket de acceso al
          WSAA con su certificado, envía el comprobante al web service que
          corresponde y recibe el CAE, que se imprime en la factura. Cada
          ambiente (homologación para pruebas y producción) es independiente y
          tiene su propio certificado.
        </p>
        <p className={styles.p}>
          Antes de programar esto desde cero, revisa si tu ERP o tu sistema de
          facturación ya trae la integración. Muchos la tienen. En Odoo, por
          ejemplo, la integración con ARCA formó parte de un proyecto que
          planificamos para una empresa industrial argentina junto con
          facturación, logística y la migración de su base de datos. Si tu ERP
          no la trae, el camino general está en{" "}
          <PostLink slug="como-integrar-tu-erp-por-api">
            cómo integrar tu ERP por API
          </PostLink>
          .
        </p>
      </section>

      <section id="certificado" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. El certificado digital, el paso que más demora</h2>
        <p className={styles.p}>
          Para usar cualquier web service necesitas un certificado X.509 emitido
          por ARCA. La{" "}
          <ExtLink href="https://www.arca.gob.ar/ws/documentacion/wsaa.asp">
            documentación del WSAA
          </ExtLink>{" "}
          describe los pasos:
        </p>
        <ol className={styles.ol}>
          <li className={styles.li}>
            Generar una clave privada y una solicitud de certificado (archivo
            .csr), normalmente con OpenSSL.
          </li>
          <li className={styles.li}>
            Para pruebas, pedir el certificado en la aplicación WSASS de
            homologación. Para producción, en el Administrador de Certificados
            Digitales, con clave fiscal.
          </li>
          <li className={styles.li}>
            Asociar el certificado al web service que vas a usar. En producción
            se hace desde el Administrador de Relaciones de Clave Fiscal.
          </li>
        </ol>
        <div className={ui.callout}>
          <p className={styles.p}>
            Este paso parece trámite, pero suele trabar los proyectos. Necesita
            a alguien con la clave fiscal de la empresa, que a veces está en el
            estudio contable, y a alguien que sepa generar la clave y el .csr. En
            un proyecto con Odoo, conseguir el certificado tomó semanas mientras
            el resto del desarrollo avanzaba. Pídelo el primer día.
          </p>
        </div>
      </section>

      <section id="contingencia" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Si ARCA no responde: el CAEA</h2>
        <p className={styles.p}>
          Un sistema que factura solo también tiene que saber qué hacer cuando
          el web service está caído. Desde el 1 de agosto de 2026 hay una regla
          nueva: el CAE en línea es la forma normal de emitir y el CAEA, el
          código que se pide por anticipado, queda{" "}
          <ExtLink href="https://www.argentina.gob.ar/normativa/nacional/norma-419496/texto">
            solo para contingencias
          </ExtLink>
          . Si emites por web service, es la{" "}
          <ExtLink href="https://www.boletinoficial.gob.ar/detalleAviso/primera/333886/20251103">
            primera opción que debes usar
          </ExtLink>
          . La fecha original era el 1 de junio y{" "}
          <ExtLink href="https://www.boletinoficial.gob.ar/detalleAviso/primera/342594/20260529">
            se postergó
          </ExtLink>{" "}
          porque varias cámaras empresariales no alcanzaban a adaptar sus
          sistemas.
        </p>
        <p className={styles.p}>
          Pregunta a quien mantiene tu facturación si estos cuatro puntos están
          resueltos:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Pide el CAEA antes de necesitarlo. Hay uno por contribuyente para
            cada quincena, y se puede solicitar desde cinco días corridos antes
            de que empiece.
          </li>
          <li className={styles.li}>
            Tiene puntos de venta habilitados para emitir con CAEA, distintos de
            los que usas a diario.
          </li>
          <li className={styles.li}>
            Informa a ARCA lo que emitió con ese código, y también los puntos de
            venta que no usó. El plazo termina el octavo día corrido después de
            cerrar la quincena.
          </li>
          <li className={styles.li}>
            Distingue una caída de un rechazo. El wsfev1 trae un{" "}
            <ExtLink href="https://servicios1.afip.gov.ar/wsfev1/service.asmx?op=FEDummy">
              método para verificar si funciona
            </ExtLink>{" "}
            (FEDummy). Si responde bien y tu factura no sale, el problema está en
            los datos o en tu certificado.
          </li>
        </ul>
        <p className={styles.p}>
          El tercer punto es fácil de olvidar y tiene consecuencias: si no
          rindes esos comprobantes, ARCA puede dejar de darte el CAEA. Es una
          tarea quincenal con fecha fija, fácil de dejar en manos de un robot que
          avise si algo quedó sin informar.
        </p>
      </section>

      <section id="recibidas" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Comprobantes recibidos: Mis Comprobantes</h2>
        <p className={styles.p}>
          Las facturas que te emiten tus proveedores también quedan registradas
          en ARCA. Se consultan en el servicio Mis Comprobantes, con CUIT y clave
          fiscal, eligiendo &quot;Recibidos&quot; y un rango de fechas, y el
          listado se puede exportar para trabajarlo en planilla o importarlo en
          un sistema contable.
        </p>
        <p className={styles.p}>
          Ese es el trabajo que más horas consume en cuentas por pagar: entrar,
          descargar, revisar y cargar. Un robot puede hacerlo todos los días:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Entrar a Mis Comprobantes y descargar los recibidos del día.
          </li>
          <li className={styles.li}>
            Revisar cada comprobante: tipo, CUIT del emisor, montos, moneda y
            tipo de cambio. Los programas contables advierten que las notas de
            crédito y los comprobantes en moneda extranjera necesitan revisión
            antes de importar (ver la{" "}
            <ExtLink href="https://intercom.help/Colppy/es/articles/3181130-importar-tus-facturas-desde-mis-comprobantes-recibidos-afip">
              ayuda de Colppy
            </ExtLink>
            ).
          </li>
          <li className={styles.li}>
            Cruzar cada factura con la orden de compra o el remito pendiente y
            cargarla en el ERP. Si el ERP tiene API, la carga se hace por ahí y es
            más estable que tipear en pantalla.
          </li>
          <li className={styles.li}>
            Dejar en una lista de excepciones lo que no calza, para que lo revise
            una persona.
          </li>
        </ul>
        <p className={styles.p}>
          Para una empresa agroindustrial argentina diseñamos justamente ese
          cruce: cada factura de proveedor se vincula con sus remitos pendientes
          por la API del sistema interno, validando impuestos, CAE y tipo de
          cambio, sin depender de leer PDF con OCR. El proceso completo de
          cuentas por pagar está en{" "}
          <IntLink href="/blog/como-automatizar-cuentas-por-pagar-y-carga-de-facturas">
            cómo automatizar cuentas por pagar y la carga de facturas
          </IntLink>
          .
        </p>
      </section>

      <section id="api-o-rpa" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. ¿API o robot?</h2>
        <p className={styles.p}>
          La regla que usamos es simple. Lo que ARCA ofrece como web service se
          integra por API: emitir comprobantes es el caso típico. Lo que solo se
          hace en las pantallas del sitio, como descargar recibidos desde Mis
          Comprobantes, lo hace un robot. Y si tu sistema de facturación no tiene
          la integración y no se puede cambiar, el robot opera ese sistema.
        </p>
        <p className={styles.p}>
          Muchas veces conviven en el mismo proceso. El mismo enfoque lo usamos
          en la{" "}
          <IntLink href="/blog/como-automatizar-la-conciliacion-bancaria">
            conciliación bancaria
          </IntLink>
          , donde un robot concilia varios bancos contra el ERP Finnegans en una
          agroindustria argentina, y en el{" "}
          <IntLink href="/blog/como-automatizar-el-cierre-contable-mensual">
            cierre contable mensual
          </IntLink>
          . Si quieres revisar tu caso,{" "}
          <IntLink href="/es/contact-us?servicio=automatizacion&origen=blog-como-automatizar-facturas-arca">escríbenos</IntLink>.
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
