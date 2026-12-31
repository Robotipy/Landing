import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/contador-de-personas/header.jpeg";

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
    q: "¿Cuánto cuesta un contador de personas para una tienda en Chile?",
    a: "En diciembre de 2026, un sensor inalámbrico de paso se publica en $119.000 y una cámara 3D de conteo, entre $472.539 y $751.174, con IVA. Falta sumar instalación y, según el modelo, software. Analizar el video de tus cámaras actuales cuesta USD 7 por hora de video.",
  },
  {
    q: "¿Qué precisión tiene un contador de personas con cámara?",
    a: "Depende del lugar. En una puerta con una cámara cenital la precisión es alta. Con una cámara en ángulo o en un espacio con mucha gente, las personas se tapan entre sí y la precisión baja. Lo recomendable es comparar una franja corta con un conteo manual antes de confiar en los datos.",
  },
  {
    q: "¿Puedo saber la tasa de conversión de mi tienda?",
    a: "Sí, si cruzas las entradas por hora con las boletas o ventas de la misma hora. El contador entrega el denominador, y tu sistema de ventas, el numerador.",
  },
  {
    q: "¿Necesito un sensor en cada puerta?",
    a: "Si quieres un conteo permanente en cada acceso, un sensor o una cámara dedicada por puerta es lo más preciso. Si lo que necesitas es un estudio, como comparar dos semanas o dimensionar el personal, analizar el video de las cámaras existentes suele bastar.",
  },
];

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
  th: "text-left text-white font-semibold py-3 pr-4 border-b border-white/20",
  td: "py-3 pr-4 align-top text-white/80 border-b border-white/10",
};

const opciones = [
  ["Sensor infrarrojo de haz", "Cuenta cada vez que alguien corta un haz en la puerta", "Barato y simple", "Cuenta mal a grupos y no siempre distingue si entran o salen"],
  ["Sensor térmico", "Detecta el calor de las personas desde el techo", "No graba imágenes", "Solo cuenta en el área que cubre"],
  ["Cámara 3D cenital", "Dos lentes miden profundidad sobre la puerta", "Muy precisa en accesos", "Un equipo por acceso y costo más alto"],
  ["Análisis de cámaras existentes", "Software sobre el video que ya grabas", "Cubre zonas, filas y recorridos, no solo puertas", "Depende de que la cámara vea bien la escena"],
];

const precios = [
  {
    que: "Sensor inalámbrico de paso (Milesight VS350)",
    precio: "$119.000",
    detalle: "Para pasillos y accesos interiores de hasta 3,1 m de ancho, sin grabar imágenes. Para ver los datos en una plataforma necesitas un gateway LoRaWAN",
    fuente: "Zona Industrial",
    url: "https://www.zonaindustrial.cl/shop/contador-personas-lorawan-milesight-vs350-915m-au915-vs350-915m-55102",
  },
  {
    que: "Cámara 3D de conteo (Infokrause IK-CCD20)",
    precio: "$472.539",
    detalle: "Se instala sobre la puerta y cuenta entradas y salidas",
    fuente: "IPShop",
    url: "https://ipshop.cl/dispositivos-infokrause/2472-infokrause-ik-ccd20-camara-de-conteo-de-personas-3d.html",
  },
  {
    que: "Cámara 3D de conteo Dahua (IPC-HDW8441XP-3D)",
    precio: "$751.174",
    detalle: "Cámara IP de 4 MP de la línea WizMind. La tienda pide confirmar stock",
    fuente: "Megacenter",
    url: "https://www.megacenter.cl/camara-ip-4mp-conteo-de-personas-wizmind-dahua",
  },
  {
    que: "Cámara de conteo Hikvision de doble lente (DS-2CD6825G0/C-IVS)",
    precio: "USD 907",
    detalle: "Modelo para exterior, de 2 MP. Figuraba agotado al revisarlo",
    fuente: "Videovision",
    url: "https://videovision.cl/products/camara-ip-exterior-conteo-ds-2cd6825g0-c-ivs-hikvision",
  },
];

const slug = "contador-de-personas";

export const post = {
  slug,
  locale: "es",
  title: "Contador de personas para tienda: precios en Chile y qué opción elegir",
  description:
    "Precios de sensores y cámaras para contar personas en Chile, desde $119.000. Cuándo comprar un equipo y cuándo basta con analizar el video que ya grabas.",
  keywords: [
    "contador de personas",
    "contador de personas para tienda",
    "contador de personas para tienda precio",
    "cámaras para contar personas",
    "contador de personas automático",
    "conteo de personas con cámaras",
    "tiempo de espera en filas",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-12-01",
  image: {
    src: thumbnail,
    urlRelative: "/blog/contador-de-personas/header.jpeg",
    alt: "Fila en un terminal con cada persona detectada y seguida por YOAO",
  },
  faq: faqs,
  cta: {
    titulo: "Mide tu flujo de personas con el video que ya tienes",
    texto:
      "Cuéntanos qué quieres saber: entradas por hora, ocupación o tiempo de espera. Revisamos una muestra de tus cámaras y te decimos qué se puede medir.",
    botonLabel: "Agenda una reunión",
    botonUrl: "/es/contact-us?servicio=videoanalisis&origen=blog-contador-personas&additionalInfo=Me+interesa+contar+personas+con+mis+c%C3%A1maras.",
    linkLabel: "Visión artificial para empresas e instituciones",
    linkUrl: "/es/vision-artificial",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Saber cuántas personas entran a una tienda, cuántas hay dentro a cada
          hora o cuánto esperan en una fila cambia decisiones concretas: cuántas
          cajas abrir, cuándo reforzar el turno o si una campaña trajo más
          gente. Un contador de personas entrega ese dato, pero hay varias
          formas de obtenerlo y no todas sirven para lo mismo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Opciones para contar personas</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr>
                <th className={ui.th}>Opción</th>
                <th className={ui.th}>Cómo funciona</th>
                <th className={ui.th}>A favor</th>
                <th className={ui.th}>En contra</th>
              </tr>
            </thead>
            <tbody>
              {opciones.map(([o, como, favor, contra]) => (
                <tr key={o}>
                  <td className={`${ui.td} font-semibold text-white`}>{o}</td>
                  <td className={ui.td}>{como}</td>
                  <td className={ui.td}>{favor}</td>
                  <td className={ui.td}>{contra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué conviene medir</h2>
        <ul className={styles.ul}>
          <li className={styles.li}><strong className={styles.strong}>Entradas por hora:</strong> para ver los peaks y comparar días, semanas o locales.</li>
          <li className={styles.li}><strong className={styles.strong}>Ocupación:</strong> cuántas personas hay dentro en cada momento, útil para aforos y para dimensionar personal.</li>
          <li className={styles.li}><strong className={styles.strong}>Permanencia:</strong> cuánto tiempo pasa la gente en una zona.</li>
          <li className={styles.li}><strong className={styles.strong}>Filas:</strong> cuánto espera cada persona, cuánto dura la atención y cuántos abandonan.</li>
          <li className={styles.li}><strong className={styles.strong}>Conversión:</strong> entradas cruzadas con ventas de la misma hora.</li>
        </ul>
        <p className={styles.p}>
          Los sensores de puerta resuelven bien las dos primeras. Para
          permanencia y filas hace falta ver la escena, y ahí el análisis de
          video tiene ventaja.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>El caso de las oficinas de atención</h2>
        <p className={styles.p}>
          En una oficina de atención, como una sucursal bancaria, un servicio
          público o un mesón de un municipio, la pregunta suele ser cuánto
          espera la gente y cuánto dura cada atención. Con una cámara que vea la
          zona de espera y los mesones, el video entrega el tiempo de espera
          por persona, el tiempo de atención por mesón y los abandonos, sin
          pedirle a nadie que anote horas en una planilla.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto cuesta un contador de personas en Chile</h2>
        <p className={styles.p}>
          Son precios publicados por tiendas chilenas, con IVA, que revisamos el
          24 de diciembre de 2026. Cubren solo el equipo de un acceso.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr>
                <th className={ui.th}>Qué compras</th>
                <th className={ui.th}>Precio</th>
                <th className={ui.th}>Qué tener en cuenta</th>
                <th className={ui.th}>Fuente</th>
              </tr>
            </thead>
            <tbody>
              {precios.map((p) => (
                <tr key={p.que}>
                  <td className={`${ui.td} font-semibold text-white`}>{p.que}</td>
                  <td className={ui.td}>{p.precio}</td>
                  <td className={ui.td}>{p.detalle}</td>
                  <td className={ui.td}>
                    <ExtLink href={p.url}>{p.fuente}</ExtLink>
                  </td>
                </tr>
              ))}
              <tr>
                <td className={`${ui.td} font-semibold text-white`}>Analizar el video que ya grabas</td>
                <td className={ui.td}>USD 7 por hora de video</td>
                <td className={ui.td}>Sin comprar equipos. Entrega un reporte y no un conteo en vivo</td>
                <td className={ui.td}>
                  <IntLink href="/es/analysis">YOAO, de Robotipy</IntLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          Al cotizar un equipo, pide por separado la instalación, el software de
          reportes y cualquier pago mensual. En una cadena, multiplica por la
          cantidad de accesos y no por la cantidad de locales.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuándo comprar un equipo y cuándo analizar video</h2>
        <p className={styles.p}>
          Para contar todos los días del año en una puerta, compra un sensor o
          una cámara de conteo. Una tienda abierta 10 horas al día suma 300 horas
          de video al mes, que a USD 7 son USD 2.100. A ese ritmo conviene el
          equipo.
        </p>
        <p className={styles.p}>
          El análisis de video conviene para responder una pregunta puntual.
          Tres días representativos de 10 horas son 30 horas, es decir, USD 210
          por cámara. Con eso puedes ver los peaks, medir la espera en cajas o
          decidir en qué accesos vale la pena instalar algo permanente.
        </p>
        <p className={styles.p}>
          Antes de pagar por cualquiera de los dos, revisa el ángulo de la
          cámara. Axis, fabricante de cámaras,{" "}
          <ExtLink href="https://whitepapers.axis.com/en-us/axis-counting-solutions">
            advierte en su guía de conteo
          </ExtLink>{" "}
          que las vistas en ángulo aumentan el riesgo de que una persona tape a
          otra. También recomienda comprobar la precisión con un conteo manual
          durante un rato. Si tu cámara mira la puerta de frente y entra mucha
          gente junta, un equipo sobre el acceso va a contar mejor.
        </p>
        <p className={styles.p}>
          Si estás pensando en cámaras nuevas, antes lee{" "}
          <IntLink href="/blog/camaras-con-inteligencia-artificial">cámaras con IA: ¿comprar nuevas o agregar IA a las que ya tienes?</IntLink>.
          Para recintos con riesgos laborales, en{" "}
          <PostLink slug="deteccion-de-epp-con-ia">detección de EPP con IA</PostLink>{" "}
          explicamos qué se puede auditar con video.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={styles.h2}>Preguntas frecuentes</h2>
        <div className="my-2">
          {faqs.map((f, i) => (
            <details key={i} className={ui.faqItem} open={i === 0}>
              <summary className={ui.faqQ}>
                <span>{f.q}</span>
                <span className="text-accent text-2xl font-light flex-shrink-0">+</span>
              </summary>
              <div className={ui.faqA}>{f.a}</div>
            </details>
          ))}
        </div>
      </section>
    </>
  ),
};
