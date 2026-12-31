import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/camara-para-conteo-de-vehiculos/header.jpeg";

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
    q: "¿Puedo contar vehículos con las cámaras de seguridad que ya tengo?",
    a: "Muchas veces sí. La cámara tiene que ver el acceso completo, con los vehículos cruzando la imagen y sin que un camión tape al que viene detrás. Para salir de dudas, descarga una hora de grabación del peor momento del día y pide que la analicen antes de comprar equipos.",
  },
  {
    q: "¿Cuánto cuesta contar los vehículos que entran a mi empresa?",
    a: "Con video grabado, USD 7 por hora de video. Un acceso medido 12 horas al día durante tres días son 36 horas, es decir, USD 252. Un conteo permanente se cotiza aparte, porque procesa las cámaras todo el día.",
  },
  {
    q: "¿El sistema distingue autos de camiones?",
    a: "Sí. El análisis separa autos, buses, camiones y motos. Los camiones son lo más difícil de contar, porque tapan a otros vehículos, así que pide que la prueba informe el error por tipo y no solo el del total.",
  },
  {
    q: "¿Necesito leer patentes para contar vehículos?",
    a: "No. Para saber cuántos entran y a qué hora basta con contarlos. La patente hace falta cuando quieres saber cuál entró, cuánto rato se quedó o si estaba autorizado.",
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

const Tabla = ({ head, rows, corta }) => (
  <div className="overflow-x-auto">
    <table className={`w-full text-sm ${corta ? "" : "min-w-[620px]"}`}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} className={ui.th}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, ...resto]) => (
          <tr key={a}>
            <td className={`${ui.td} font-semibold text-white`}>{a}</td>
            {resto.map((celda, i) => (
              <td key={i} className={ui.td}>{celda}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const opciones = [
  ["Conteo manual", "Una persona anota por tipo y por hora", "Es un solo acceso y pocas horas", "Se cansa, y no hay cómo revisar lo que anotó si nadie grabó"],
  ["Sensor en el piso o en la barrera", "Cuenta pasadas, todos los días", "Te basta con el total de vehículos", "Suele requerir obra y no muestra qué vehículo pasó"],
  ["Cámara con conteo incluido", "Total por tipo y por sentido, calculado en el equipo", "Vas a comprar cámara igual y el conteo es permanente", "Depende del modelo, y cada acceso necesita la suya"],
  ["Cámara lectora de patentes", "Patente, fecha y hora de cada vehículo", "Además del número, necesitas saber cuál entró", "Suele costar más, y la patente permite identificar a alguien"],
  ["Análisis de tus grabaciones", "Autos, camiones, buses y motos por acceso y por hora", "Quieres el dato de una semana para decidir algo", "Mide lo que ya pasó, sin avisos en el momento"],
  ["Sistema en vivo sobre tus cámaras", "Panel al día y conexión con tus sistemas", "Alguien va a usar el número todos los días", "Proyecto con instalación, equipos y mantención"],
];

const costos = [
  ["1 acceso, 3 días, 12 horas por día", "36 horas", "USD 252"],
  ["2 accesos, 5 días, 12 horas por día", "120 horas", "USD 840"],
  ["2 accesos, 7 días, las 24 horas", "336 horas", "USD 2.352"],
];

const decisiones = [
  ["Cuántas personas poner en la garita y a qué hora", "Entradas por hora, separadas por tipo"],
  ["Si hace falta un segundo acceso o una segunda pista", "El peak de 15 minutos y el largo de la fila en ese momento"],
  ["Cómo repartir las citas de carga y descarga", "Camiones por hora, comparados con los andenes disponibles"],
  ["Cómo cobrar la mantención de las vías comunes", "Camiones y autos por acceso durante una semana normal"],
  ["Si lo que registra la garita es correcto", "El conteo del video contra el libro o el sistema de portería"],
];

const slug = "camara-para-conteo-de-vehiculos";

export const post = {
  slug,
  locale: "es",
  title: "Cámara para conteo de vehículos: opciones y precios para accesos de empresas",
  description:
    "Cómo contar los autos y camiones que entran a un parque industrial, bodega o centro comercial: cámara nueva, sensor o las cámaras que ya tienes, con costos y cómo probar la precisión.",
  keywords: [
    "cámara para conteo de vehículos",
    "sistema de conteo de vehículos",
    "cámara contador de vehículos",
    "contador de vehículos para estacionamientos",
    "conteo de vehículos hikvision",
    "conteo de vehículos dahua",
    "conteo de camiones",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-02-05",
  image: {
    src: thumbnail,
    urlRelative: "/blog/camara-para-conteo-de-vehiculos/header.jpeg",
    alt: "Autos y camiones cruzando una línea de conteo en un acceso, con el total de entradas y salidas y un gráfico por hora",
  },
  faq: faqs,
  cta: {
    titulo: "¿Cuántos vehículos entran a tu recinto?",
    texto:
      "Cuéntanos cuántos accesos tienes y qué ven tus cámaras. En una reunión de 30 minutos, sin costo, revisamos un video tuyo y te decimos si alcanza o qué habría que cambiar.",
    botonLabel: "Revisar mi acceso",
    botonUrl: "/es/contact-us?servicio=videoanalisis&origen=blog-conteo-vehiculos&additionalInfo=Quiero+contar+los+vehículos+que+entran+a+mi+recinto.",
    linkLabel: "Visión artificial para empresas",
    linkUrl: "/es/vision-artificial",
  },
  content: (
    <>
      <section className="space-y-3">
        <p className={styles.p}>
          Si administras un parque industrial, una bodega o un centro comercial,
          alguien te va a preguntar cuántos camiones entran por hora. La garita
          tiene un libro con espacios en blanco y las cámaras graban todo, pero
          nadie ha contado nada.
        </p>
        <p className={styles.p}>
          Antes de comprar una cámara nueva conviene saber si necesitas el dato
          una vez o todos los días. De eso depende casi todo el costo. Esta guía
          es para accesos privados; si lo tuyo es un estudio de tránsito en la
          calle, parte por{" "}
          <IntLink href="/blog/como-hacer-un-aforo-vehicular">cómo hacer un aforo vehicular</IntLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué vas a decidir con ese número</h2>
        <p className={styles.p}>
          Parte por la decisión y pide solo el dato que la responde. Contar de
          más encarece el trabajo y termina en un informe que nadie abre.
        </p>
        <Tabla head={["Lo que quieres decidir", "El dato que necesitas"]} rows={decisiones} corta />
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Seis formas de contar vehículos</h2>
        <Tabla head={["Opción", "Qué entrega", "Conviene si", "Límite"]} rows={opciones} />
        <p className={styles.p}>
          Hay cámaras que ya traen el conteo. Axis, por ejemplo, incluye en su
          analítica un{" "}
          <ExtLink href="https://help.axis.com/en-us/axis-object-analytics">
            conteo por cruce de línea en un sentido definido
          </ExtLink>
          , y en los modelos con aprendizaje profundo separa autos, buses,
          camiones y motos o bicicletas. En Hikvision y Dahua cambia mucho entre modelos: pide al
          vendedor el manual de ese modelo y busca si cuenta vehículos o si solo
          avisa cuando uno cruza una línea. En{" "}
          <IntLink href="/blog/analitica-de-video-hikvision-dahua">analítica de Hikvision y Dahua</IntLink>{" "}
          explicamos esa diferencia.
        </p>
        <p className={styles.p}>
          Si además necesitas la patente, los precios de cámaras en Chile están
          en la{" "}
          <IntLink href="/blog/lectura-de-patentes-chile">guía de lectura de patentes</IntLink>. Y
          para saber cuántos lugares quedan libres, mira{" "}
          <PostLink slug="control-de-estacionamiento-con-camaras">control de estacionamiento con cámaras</PostLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>¿Sirven las cámaras que ya tienes?</h2>
        <p className={styles.p}>
          Descarga una hora de video del momento con más movimiento y otra de
          noche. Revisa cuatro cosas:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>El acceso se ve completo, y cada vehículo aparece entero al menos un par de segundos.</li>
          <li className={styles.li}>Un camión detenido no tapa la pista de al lado. Es una causa frecuente de vehículos sin contar.</li>
          <li className={styles.li}>De noche los focos no dejan la imagen en blanco. Un{" "}
            <ExtLink href="https://link.springer.com/article/10.1007/s00138-025-01668-x">estudio de 2025 con 41 horas de video de rutas japonesas</ExtLink>{" "}
            menciona el destello de los focos y los vehículos grandes que tapan a otros entre las causas de error.</li>
          <li className={styles.li}>La cámara no gira. Una domo que patrulla sola pierde vehículos cada vez que mira a otro lado.</li>
        </ul>
        <p className={styles.p}>
          Si falla el ángulo, muchas veces basta con mover la cámara o subirla.
          Prueba eso antes de cotizar equipos.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto cuesta</h2>
        <p className={styles.p}>
          Con YOAO, nuestra plataforma, analizar video grabado cuesta USD 7 por
          hora de video. Cada acceso con su propia cámara suma sus horas:
        </p>
        <Tabla head={["Estudio", "Video", "Costo del análisis"]} rows={costos} corta />
        <p className={styles.p}>
          Para contar siempre, las 24 horas, ese camino no conviene: un mes son
          720 horas por cámara, o USD 5.040. Ahí corresponde una cámara con
          conteo incluido o un sistema en vivo. Con nosotros, un proyecto a
          medida de 1 a 4 cámaras parte en torno a USD 10.000. Hay proveedores
          chilenos con otra estructura:{" "}
          <ExtLink href="https://nexindata.cl/">NexInData</ExtLink>{" "}
          publicaba el 31 de diciembre de 2026 una implementación desde
          $1.500.000 y un servicio de control continuo desde $750.000 al mes.
        </p>
        <p className={styles.p}>
          Un estudio de una semana ayuda a decidir ese gasto. Si descubres que
          el problema dura 40 minutos los lunes, quizás se arregla corriendo
          citas y no necesitas un sistema permanente.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cómo comprobar que cuenta bien</h2>
        <p className={styles.p}>
          Ningún porcentaje de catálogo reemplaza una prueba en tu acceso. En{" "}
          <ExtLink href="https://arxiv.org/abs/2401.07220">cuatro tramos de autopista en Estados Unidos</ExtLink>,
          un sistema con cámaras de tránsito tuvo entre 1% y 5% de error con el
          tránsito fluido, y en tres de los cuatro acertó menos con camiones que
          con autos. Tu garita tiene otras condiciones, así que haz esto:
        </p>
        <ol className={styles.ol}>
          <li className={styles.li}>Elige una hora con mucho movimiento y una de noche.</li>
          <li className={styles.li}>Pide a dos personas que cuenten el video por separado, por tipo y por sentido, y aclaren sus diferencias.</li>
          <li className={styles.li}>Compara con el sistema tipo por tipo. Si hubo 50 camiones y contó 44, el error en camiones es de 12%, aunque el total se vea bien.</li>
          <li className={styles.li}>Decide antes qué error aceptas. Para programar turnos se tolera más que para cobrar por vehículo.</li>
        </ol>
        <p className={styles.p}>
          Revisar solo el total engaña: seis camiones de menos y seis autos de
          más se cancelan y el número final parece perfecto.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué pedirle al proveedor</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>Una prueba con tu video, y el error informado por tipo de vehículo.</li>
          <li className={styles.li}>Dónde pone la línea de conteo y qué hace con el que retrocede o se queda detenido encima.</li>
          <li className={styles.li}>Los datos en Excel, en bloques de 15 minutos, y no solo un panel.</li>
          <li className={styles.li}>Qué incluye el precio: instalación, equipo que procesa, licencias y soporte.</li>
          <li className={styles.li}>Cuánto tiempo guarda el video y quién puede verlo.</li>
        </ul>
        <p className={styles.p}>
          Para comparar propuestas de distinto tipo te sirve{" "}
          <PostLink slug="como-elegir-empresa-de-vision-artificial">cómo elegir una empresa de visión artificial</PostLink>.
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
