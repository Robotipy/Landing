import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import thumbnail from "@/public/blog/camaras-con-ia-para-restaurantes/header.jpeg";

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
    q: "¿Tengo que cambiar las cámaras de seguridad de mi restaurante?",
    a: "Muchas veces no. Para contar entradas y medir filas sirve una cámara que vea completa la puerta o la zona de espera, con buena luz y sin columnas ni plantas delante. Lo que suele cambiar es el ángulo. Antes de contratar, pide que revisen un video tuyo en hora punta.",
  },
  {
    q: "¿Cuánto cuesta medir la espera y las filas de un restaurante con IA?",
    a: "Con video grabado, USD 7 por hora de video. Un local que graba ocho horas de servicio durante tres días junta 24 horas, es decir, USD 168 por cámara. Un sistema en vivo se cotiza aparte, porque procesa las cámaras todo el día.",
  },
  {
    q: "¿Puedo usar las cámaras para controlar a los garzones?",
    a: "No como único objetivo. La Dirección del Trabajo de Chile considera ilícito instalar cámaras exclusivamente para vigilar la actividad del trabajador. Mide el servicio (entradas, filas, ocupación) y no a personas, informa al equipo y deja el sistema en el reglamento interno.",
  },
  {
    q: "¿La IA reconoce la cara de mis clientes?",
    a: "Para contar personas y medir esperas no hace falta identificar a nadie. El sistema sigue a cada persona con un número mientras está en la imagen, sin reconocimiento facial, y entrega totales por hora.",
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

const Tabla = ({ head, rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[620px] text-sm">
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

const medidas = [
  ["Entradas por hora", "Cámara que vea la puerta completa", "Turnos, horario de apertura, efecto de una promoción"],
  ["Largo de la fila", "Cámara sobre la caja o la zona de espera", "Cuándo abrir una segunda caja o sumar a alguien en la entrada"],
  ["Tiempo de espera", "La fila completa, desde que la persona llega hasta que la atienden", "Qué días y a qué hora se pasa del tiempo que consideras aceptable"],
  ["Gente que se va sin ser atendida", "La zona de espera y la salida en la misma imagen", "Cuántas ventas podrías estar perdiendo en hora punta"],
  ["Ocupación del salón", "Cámara alta, con las mesas a la vista", "Cuántas personas hay por franja horaria y qué sector queda vacío"],
];

const opciones = [
  ["Estudio con video grabado", "Entradas, filas, espera y ocupación de los días que elijas, en un informe", "Quieres decidir turnos, cajas o distribución, o comparar locales", "No avisa en el momento"],
  ["Sistema en vivo", "Un panel y avisos mientras ocurre, por ejemplo cuando la fila crece", "Alguien va a reaccionar a la alerta durante el servicio", "Costo mensual, equipo en el local y mantención"],
  ["Sensor en la puerta", "Solo entradas y salidas, todos los días", "Te basta con contar gente durante todo el año", "No ve filas ni mesas"],
];

const costos = [
  ["1 local, 1 cámara, 3 días", "24 horas", "USD 168"],
  ["1 local, puerta y caja (2 cámaras), 3 días", "48 horas", "USD 336"],
  ["4 locales, 1 cámara en cada uno, 3 días", "96 horas", "USD 672"],
];

const slug = "camaras-con-ia-para-restaurantes";

export const post = {
  slug,
  locale: "es",
  title: "Cámaras con IA para restaurantes: filas, espera y clientes con las que ya tienes",
  description:
    "Qué puede medir la IA con las cámaras de tu restaurante (entradas, filas, espera, ocupación), cuánto cuesta desde USD 7 por hora de video y qué no puedes vigilar.",
  keywords: [
    "cámaras con ia para restaurantes",
    "cámaras con ia para negocios",
    "sistema de cámaras cctv conectado con ia para restaurantes",
    "contar clientes en un restaurante",
    "medir tiempo de espera en restaurantes",
    "analítica de video para restaurantes",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-29",
  image: {
    src: thumbnail,
    urlRelative: "/blog/camaras-con-ia-para-restaurantes/header.jpeg",
    alt: "Plano de un restaurante con mesas ocupadas, una fila de cinco personas en la caja y un gráfico de entradas por hora",
  },
  faq: faqs,
  cta: {
    titulo: "¿Quieres saber cuánto esperan tus clientes?",
    texto:
      "Cuéntanos cuántos locales tienes y qué ven tus cámaras. En una reunión de 30 minutos, sin costo, revisamos un video tuyo en hora punta y te decimos qué se puede medir.",
    botonLabel: "Revisar mi caso",
    botonUrl: "/es/contact-us?servicio=videoanalisis&origen=blog-restaurantes&additionalInfo=Quiero+medir+filas+y+clientes+en+mi+restaurante.",
    linkLabel: "Visión artificial para empresas",
    linkUrl: "/es/vision-artificial",
  },
  content: (
    <>
      <section className="space-y-3">
        <p className={styles.p}>
          Tu restaurante ya graba todo el servicio. El video dice a qué hora se
          llena, cuánto espera la gente y cuántos se van antes de que los
          atiendan, pero nadie tiene tiempo de mirar ocho horas de grabación.
          Eso es lo que puede hacer la IA con las cámaras que ya tienes.
        </p>
        <p className={styles.p}>
          Aquí verás qué se puede medir, qué necesita ver la cámara, cuánto
          cuesta y qué límites pone la ley cuando en la imagen también está tu
          equipo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué se puede medir en un restaurante</h2>
        <Tabla head={["Dato", "Qué debe ver la cámara", "Para qué te sirve"]} rows={medidas} />
        <p className={styles.p}>
          Si cruzas las entradas por hora con las boletas de la misma hora,
          sabes además qué parte de la gente que entra termina comprando. En un
          local con servicio a la mesa conviene comparar grupos y no personas,
          porque una boleta suele cubrir a varias.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>¿Sirven las cámaras de seguridad que ya tienes?</h2>
        <p className={styles.p}>
          Suele haber algunas que sirven y otras que no. Una cámara
          puesta para mirar la caja registradora ve muy bien las manos del
          cajero y muy mal la fila. Antes de pagar por algo, descarga diez
          minutos de un viernes en hora punta y revisa:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Que la puerta o la fila aparezcan completas, sin cortar a la gente en el borde.</li>
          <li className={styles.li}>Que las personas no se tapen todo el tiempo entre sí. Axis, fabricante de cámaras, <ExtLink href="https://whitepapers.axis.com/en-us/axis-counting-solutions">advierte que las vistas en ángulo aumentan ese riesgo</ExtLink> y recomienda la vista desde arriba donde hay muchos obstáculos.</li>
          <li className={styles.li}>Que se vea bien de noche, con la luz baja del servicio.</li>
          <li className={styles.li}>Que puedas descargar el video del grabador en un formato común.</li>
        </ul>
        <p className={styles.p}>
          Desconfía de quien te prometa un porcentaje de precisión sin ver tus
          cámaras. En la misma guía, Axis explica que no publica una cifra
          general porque depende de la ubicación, la luz y la escena. Lo
          razonable es contar a mano un tramo corto y comparar. Si tus equipos
          son Hikvision o Dahua, revisa{" "}
          <IntLink href="/blog/analitica-de-video-hikvision-dahua">qué trae su analítica y qué no</IntLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Estudio, sistema en vivo o sensor</h2>
        <Tabla head={["Opción", "Qué entrega", "Conviene si", "Límite"]} rows={opciones} />
        <p className={styles.p}>
          Partir por un estudio tiene una ventaja: te dice si el problema existe
          y dónde. Quizás descubres que la fila del viernes dura 20 minutos y se
          resuelve moviendo un turno, sin instalar nada. Si después necesitas
          alertas durante el servicio, ya sabes qué cámara usar y qué límite
          poner.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto cuesta</h2>
        <p className={styles.p}>
          Con YOAO, nuestra plataforma, el análisis de video grabado cuesta USD 7
          por hora de video. Estos ejemplos suponen ocho horas de servicio por
          día, sumando almuerzo y cena, un jueves, un viernes y un sábado:
        </p>
        <Tabla head={["Estudio", "Video", "Costo del análisis"]} rows={costos} />
        <p className={styles.p}>
          Para medir todos los días la cuenta cambia. Ocho horas diarias son 240
          horas al mes, o USD 1.680 por cámara, y a ese ritmo sale mejor un
          sistema en vivo o un sensor. Como referencia de Estados Unidos, el
          medio Restaurant Business{" "}
          <ExtLink href="https://www.restaurantbusinessonline.com/technology/restaurants-take-closer-look-computer-vision">
            informó en febrero de 2025
          </ExtLink>{" "}
          que un sistema de visión para la cocina costaba cerca de USD 2.000 de
          instalación y USD 399 al mes por local.
        </p>
        <p className={styles.p}>
          Si solo quieres contar entradas, en{" "}
          <IntLink href="/blog/contador-de-personas">contador de personas: precios en Chile</IntLink>{" "}
          comparamos sensores y cámaras de conteo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Lo que no debes hacer: vigilar a tu equipo</h2>
        <p className={styles.p}>
          En 2019, un franquiciado de Outback Steakhouse en Portland anunció un
          piloto que usaría sus cámaras de seguridad para medir, entre otras
          cosas, cada cuánto pasaba el garzón por las mesas. Las críticas por
          privacidad y por la presión sobre los trabajadores{" "}
          <ExtLink href="https://www.customermanagementpractice.com/channels/outback-steakhouse-nixes-employee-surveillance-program-following-customer-backlash/">
            llevaron a la empresa a descartarlo
          </ExtLink>
          . El mismo piloto iba a medir cuánta gente se iba sin esperar mesa, un
          dato útil que se perdió por haberlo mezclado con el control del
          personal.
        </p>
        <p className={styles.p}>
          En Chile, además, hay reglas. La Dirección del Trabajo sostiene que las
          cámaras{" "}
          <ExtLink href="https://www.dt.gob.cl/legislacion/1624/w3-article-63666.html">
            no pueden usarse exclusivamente para vigilar al trabajador
          </ExtLink>{" "}
          (Ordinario 2852/158, de 2002). Ese dictamen, escrito a propósito de
          cámaras en buses, pide también que:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Apunten, en lo posible, a un plano panorámico y no a una persona.</li>
          <li className={styles.li}>No cubran comedores del personal, salas de descanso, baños ni vestuarios.</li>
          <li className={styles.li}>El equipo sepa que existen y pueda acceder a las grabaciones donde aparece.</li>
          <li className={styles.li}>Las grabaciones que no se necesitan se borren en un plazo razonable.</li>
        </ul>
        <p className={styles.p}>
          La misma institución{" "}
          <ExtLink href="https://www.dt.gob.cl/legislacion/1624/w3-article-127893.html">
            reiteró en junio de 2025
          </ExtLink>{" "}
          que el sistema debe estar en el reglamento interno y que ella no emite
          autorizaciones previas. Si vas a sumar IA a tus cámaras, revisa esos
          puntos con tu abogado laboral antes de partir.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué pedirle al proveedor</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>Una prueba con un video tuyo, de noche y con el local lleno.</li>
          <li className={styles.li}>Que explique cómo calcula la espera: desde qué punto empieza a contar y cuándo termina.</li>
          <li className={styles.li}>La comparación contra un conteo manual del mismo tramo.</li>
          <li className={styles.li}>Qué guarda, por cuánto tiempo y quién puede ver el video.</li>
          <li className={styles.li}>El costo total del primer año, con instalación, equipos y mensualidad.</li>
        </ul>
        <p className={styles.p}>
          Con los datos listos, elige una sola decisión para probar durante dos
          semanas, como abrir la segunda caja media hora antes, y mide los mismos
          días otra vez. Así sabes si la espera bajó.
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
