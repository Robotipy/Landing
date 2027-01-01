import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/automatizar-pedidos-por-whatsapp-al-erp/header.jpeg";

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

const CHEETRACK = "https://www.cheetrack.com/";
const SOFTLAND = "https://softland.com/cl/productos/softland-pedidos-ia";
const DIGITAL_MANAGER = "https://www.digitalmanager.cl/automatizacion-con-ia";
const META = "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing";

const faqs = [
  {
    q: "¿Se pueden ingresar al ERP los pedidos que llegan por WhatsApp?",
    a: "Sí. Un agente de IA lee el mensaje, identifica al cliente y los productos, revisa precio y stock, y deja el pedido creado o listo para aprobar. Necesitas la API de WhatsApp Business, un catálogo con códigos y una forma de escribir en el ERP, que puede ser su API o un robot que usa las pantallas.",
  },
  {
    q: "¿Cuánto cuesta automatizar los pedidos de una distribuidora?",
    a: "Un producto listo parte en 3,75 UF más IVA al mes y cuesta 15 UF más IVA al mes con conexión directa al ERP, según los precios que publica Cheetrack al 1 de enero de 2027. Un desarrollo a medida se cotiza según los canales, el ERP y las reglas de precio.",
  },
  {
    q: "¿Qué pasa si el cliente escribe mal el producto?",
    a: "El agente lo busca en una tabla de equivalencias y en las compras anteriores de ese cliente. Si no queda claro, pregunta o deriva la línea a un vendedor. Un sistema que siempre entrega una respuesta, sin marcar dudas, termina despachando productos equivocados.",
  },
  {
    q: "¿Mis clientes tienen que cambiar la forma en que piden?",
    a: "No. Siguen escribiendo al mismo WhatsApp o al mismo correo. Si hoy piden al celular personal de un vendedor, lo que cambia es el número, porque la automatización trabaja sobre un número de la empresa conectado a la API.",
  },
];

const opciones = [
  {
    nombre: "El módulo de tu ERP",
    ejemplo: <ExtLink href={SOFTLAND}>Softland Pedidos IA</ExtLink>,
    precio: "Sin precio publicado",
    conviene: "Ya usas ese ERP y tus reglas de venta son las estándar",
  },
  {
    nombre: "Un producto especializado",
    ejemplo: <ExtLink href={CHEETRACK}>Cheetrack</ExtLink>,
    precio:
      "3,75 UF al mes (hasta 300 pedidos), 7,5 UF (700), 15 UF con conexión directa al ERP (1.500) y 30 UF (3.500), más IVA y puesta en marcha",
    conviene: "Tu ERP está entre los que conecta y quieres partir en semanas",
  },
  {
    nombre: "Un desarrollo a medida",
    ejemplo: (
      <>
        <ExtLink href={DIGITAL_MANAGER}>Digital Manager</ExtLink>, entre otros, y
        nosotros
      </>
    ),
    precio: "Digital Manager publica desde $3.400.000 más IVA. Nosotros cotizamos según alcance",
    conviene: "El ERP es antiguo o muy modificado, o el pedido pasa por otros sistemas",
  },
];

const casosDificiles = [
  {
    mensaje: "“5 del aceite de siempre”",
    problema: "Depende de lo que ese cliente compró antes",
    resolver: "Consultar su historial y confirmar con él antes de crear la línea",
  },
  {
    mensaje: "“10 de harina”",
    problema: "Pueden ser 10 sacos o 10 kilos",
    resolver: "Definir la unidad de venta de cada producto y preguntar si hay dos",
  },
  {
    mensaje: "“Lo mismo del martes, pero sin las bebidas”",
    problema: "Hay que encontrar el pedido anterior y modificarlo",
    resolver: "Mostrar el pedido armado y pedir confirmación",
  },
  {
    mensaje: "Un PDF con los códigos del cliente",
    problema: "Sus códigos no son los tuyos",
    resolver: "Una tabla de equivalencias por cliente",
  },
  {
    mensaje: "Un cliente con facturas vencidas",
    problema: "El pedido es correcto, pero no se debería despachar",
    resolver: "Revisar la deuda en el ERP y derivar a cobranza",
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

const slug = "automatizar-pedidos-por-whatsapp-al-erp";

export const post = {
  slug,
  locale: "es",
  title: "Automatizar pedidos por WhatsApp y correo: cómo entran al ERP y cuánto cuesta",
  description:
    "Tus clientes piden por WhatsApp, correo o PDF y alguien lo digita en el ERP. Tres formas de automatizarlo, precios publicados en Chile y qué debe revisar una persona.",
  keywords: [
    "automatizar pedidos por whatsapp",
    "automatizar pedidos",
    "tomar pedidos por whatsapp",
    "pedidos por whatsapp al erp",
    "automatizar ordenes de compra",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-24",
  updatedAt: "2027-01-24",
  image: {
    src: thumbnail,
    urlRelative: "/blog/automatizar-pedidos-por-whatsapp-al-erp/header.jpeg",
    alt: "Pedido de un cliente por WhatsApp convertido en líneas con código para el ERP, con una línea dudosa marcada para el vendedor",
  },
  faq: faqs,
  cta: {
    titulo: "¿Alguien de tu equipo digita pedidos todos los días?",
    texto:
      "Cuéntanos qué ERP usas, cuántos pedidos recibes al día y por dónde llegan. Si te basta con un producto de esta guía, te lo decimos.",
    botonLabel: "Revisar mi caso",
    botonUrl:
      "/es/contact-us?servicio=chatbot&origen=blog-pedidos-whatsapp&additionalInfo=Quiero+que+los+pedidos+de+mis+clientes+entren+solos+al+ERP.",
    linkLabel: "Agentes de IA para empresas",
    linkUrl: "/es/chatbot",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Un almacén pide por WhatsApp a las once de la noche, un restaurante
          manda una foto de su lista y un supermercado envía una orden de compra
          en PDF. A la mañana siguiente, alguien de tu equipo pasa todo eso al
          ERP, línea por línea.
        </p>
        <p className={styles.p}>
          Ese trabajo se puede automatizar sin pedirle a tus clientes que cambien
          de canal. En Chile ya hay productos que lo hacen desde 3,75 UF al mes,
          así que{" "}
          <strong className={styles.strong}>
            un desarrollo propio solo se justifica en algunos casos
          </strong>
          . Aquí están los precios publicados al 1 de enero de 2027 y los puntos
          donde estos proyectos suelen fallar.
        </p>
      </section>

      <section id="como-funciona" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Qué pasa entre el mensaje y el ERP</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>
            El pedido llega a un número de WhatsApp o a una casilla de correo de
            la empresa.
          </li>
          <li className={styles.li}>
            La IA lee el texto, el PDF, la foto o el audio y separa productos,
            cantidades y fecha de entrega.
          </li>
          <li className={styles.li}>
            Cada producto se cruza con tu catálogo para encontrar su código.
          </li>
          <li className={styles.li}>
            El sistema consulta en el ERP la lista de precios del cliente, el
            stock y su deuda.
          </li>
          <li className={styles.li}>
            Si todo calza, crea la nota de venta. Si algo queda en duda, lo deja
            en una bandeja para que lo vea un vendedor.
          </li>
        </ol>
        <p className={styles.p}>
          El quinto paso define si el proyecto sirve. Al partir conviene que una
          persona apruebe todos los pedidos, y abrir la creación automática
          después, primero con los clientes que piden siempre lo mismo.
        </p>
      </section>

      <section id="precios" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. Tres formas de hacerlo y qué cuestan</h2>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Opción</th>
                <th className={ui.th}>Ejemplo en Chile</th>
                <th className={ui.th}>Precio publicado</th>
                <th className={ui.th}>Cuándo conviene</th>
              </tr>
            </thead>
            <tbody>
              {opciones.map((o) => (
                <tr key={o.nombre}>
                  <td className={`${ui.td} font-semibold`}>{o.nombre}</td>
                  <td className={ui.td}>{o.ejemplo}</td>
                  <td className={ui.td}>{o.precio}</td>
                  <td className={ui.td}>{o.conviene}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          No probamos estos productos: la tabla resume lo que cada empresa declara
          en su sitio. Cheetrack dice conectarse con Defontana, Softland, SAP
          Business One, Kame y Odoo, y en sus planes la conexión directa al ERP
          aparece desde el de 15 UF. Los más baratos cargan el catálogo desde una
          planilla.
        </p>
        <p className={styles.p}>
          Suma los mensajes de WhatsApp, que cobra Meta. Desde octubre de 2026,
          cada número tiene{" "}
          <ExtLink href={META}>1.000 mensajes de servicio gratis al mes</ExtLink>{" "}
          y paga desde el siguiente. Confirmar un pedido en un solo mensaje sale
          más barato que hacerlo en cuatro.
        </p>
      </section>

      <section id="cuenta" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. La cuenta antes de cotizar</h2>
        <p className={styles.p}>
          Cronometra 20 pedidos reales, desde que se abre el mensaje hasta que
          queda grabado en el ERP. Después multiplica. Un ejemplo con números
          supuestos:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>40 pedidos al día, de 6 minutos cada uno: 4 horas diarias.</li>
          <li className={styles.li}>En 22 días hábiles: 88 horas al mes y 880 pedidos.</li>
          <li className={styles.li}>
            Si una persona sigue revisando 1 de cada 4 pedidos, y demora lo mismo
            que antes, el ahorro baja a 66 horas.
          </li>
        </ul>
        <p className={styles.p}>
          Compara esas 66 horas con el costo mensual de la opción que te
          interesa. Anota también cuántas notas de crédito del último trimestre
          nacieron de un error de digitación, porque suelen pesar más que las
          horas. Con 5 pedidos al día, la cuenta rara vez da: ahí rinde más un
          formulario o una planilla ordenada.
        </p>
      </section>

      <section id="casos-dificiles" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Los pedidos que complican a la IA</h2>
        <p className={styles.p}>
          En una demostración, el pedido siempre viene bien escrito. Estos son los
          que conviene llevar tú a la reunión:
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Qué llega</th>
                <th className={ui.th}>Por qué cuesta</th>
                <th className={ui.th}>Cómo se resuelve</th>
              </tr>
            </thead>
            <tbody>
              {casosDificiles.map((c) => (
                <tr key={c.mensaje}>
                  <td className={`${ui.td} font-semibold`}>{c.mensaje}</td>
                  <td className={ui.td}>{c.problema}</td>
                  <td className={ui.td}>{c.resolver}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          La tabla de equivalencias entre cómo pide el cliente y tu código es la
          parte menos vistosa y la que más trabajo toma. Alguien de tu empresa
          tiene que ser su dueño, porque cambia con cada producto nuevo.
        </p>
      </section>

      <section id="erp-sin-api" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Si tu ERP no tiene API</h2>
        <p className={styles.p}>
          Cuando el ERP tiene una API para ventas, como{" "}
          <IntLink href="/blog/como-automatizar-defontana">Defontana</IntLink>, el
          pedido entra por ahí. Si no la tiene, o la tuya está muy modificada, un
          robot puede ingresar la nota de venta en las mismas pantallas que usa tu
          equipo.
        </p>
        <p className={styles.p}>
          Lo hicimos en un{" "}
          <IntLink href="/blog/caso-exito-automatizacion-ordenes-sap-siderurgia">
            grupo siderúrgico
          </IntLink>
          . Las órdenes de compra llegaban en PDF adjuntas a un ticket. El robot
          lee el documento, aplica las reglas de negocio, crea el pedido en SAP y
          devuelve el número al sistema de tickets.
        </p>
      </section>

      <section id="a-medida" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. Cuándo vale la pena algo a medida</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            El ERP es propio, antiguo o no está entre los que conectan los
            productos listos.
          </li>
          <li className={styles.li}>
            El pedido pasa por más de un sistema, por ejemplo un portal de
            supermercado, el ERP y el software de despacho.
          </li>
          <li className={styles.li}>
            Tus precios dependen de reglas que hoy solo conoce un vendedor.
          </li>
          <li className={styles.li}>
            Quieres que el mismo agente responda por stock, entregas y deuda, además
            de tomar el pedido.
          </li>
        </ul>
        <p className={styles.p}>
          Si te reconoces en uno de estos puntos, revisa qué mueve el presupuesto
          en{" "}
          <PostLink slug="cuanto-cuesta-un-agente-de-ia">
            cuánto cuesta un agente de IA
          </PostLink>
          . Y si todavía no tienes claro qué hacer con el WhatsApp de la empresa,
          parte por{" "}
          <PostLink slug="agente-de-ia-para-whatsapp-business">
            las cuatro formas de ponerle un agente
          </PostLink>
          .
        </p>
      </section>

      <section id="prueba" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Cómo probarlo antes de firmar</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>
            Junta 50 pedidos del mes pasado, con su nota de venta. Incluye fotos,
            audios y los mal escritos.
          </li>
          <li className={styles.li}>
            Entrégalos al proveedor sin la respuesta y compara línea por línea:
            producto, cantidad, unidad y precio.
          </li>
          <li className={styles.li}>
            Cuenta por separado los errores que el sistema marcó como duda y los
            que dio por buenos. Los segundos son los que llegan al camión.
          </li>
          <li className={styles.li}>
            Pregunta qué pasa si el ERP está caído: el pedido debe quedar en espera
            y no duplicarse cuando vuelva.
          </li>
        </ol>
        <p className={styles.p}>
          Pide que el porcentaje de acierto de esa prueba quede en la propuesta.
          Los que aparecen en los sitios de los proveedores se midieron con los
          pedidos de otras empresas.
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
