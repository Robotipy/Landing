import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/control-de-estacionamiento-con-camaras/header.jpeg";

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
    q: "¿Cuánto cuesta un sistema de control de estacionamiento?",
    a: "En diciembre de 2026, una barrera automática se publica en Chile entre $550.375 y $1.747.128 con IVA, sin instalación. Una guía por plaza con sensores ultrasónicos se ha estimado en USD 300 a 500 por plaza instalada en Estados Unidos. Medir la ocupación sobre video grabado cuesta USD 7 por hora de video.",
  },
  {
    q: "¿Sirven las cámaras de seguridad que ya tengo?",
    a: "Para contar autos y medir la ocupación de un sector, muchas veces sí, si la cámara está alta y ve las plazas completas. Para leer patentes casi nunca: hace falta una cámara cerca del punto de paso y apuntando a la placa.",
  },
  {
    q: "¿El análisis de video puede mostrar plazas libres en un letrero?",
    a: "Con video grabado, no. Un letrero de plazas libres necesita procesar las cámaras en vivo y conectarse al panel, y eso se cotiza como proyecto a medida.",
  },
  {
    q: "¿Cuántos días hay que grabar para un estudio de ocupación?",
    a: "Depende de cuánto cambie tu demanda. Un punto de partida razonable es incluir un día de semana normal, el día de más movimiento y uno de fin de semana. Evita feriados y fechas especiales, salvo que quieras medir justamente eso.",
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

const opciones = [
  [
    "Barrera automática",
    "Controla quién entra. No dice qué plazas están libres",
    "$550.375 a $1.747.128 con IVA",
    <ExtLink key="f" href="https://www.megacenter.cl/Control-de-Estacionamientos">Megacenter</ExtLink>,
  ],
  [
    "Cámara lectora de patentes",
    "Registra cada vehículo en el acceso y puede abrir la barrera",
    "$759.983 a $3.233.046, sin instalación",
    <IntLink key="f" href="/blog/lectura-de-patentes-chile">Precios en nuestra guía</IntLink>,
  ],
  [
    "Sensor ultrasónico por plaza",
    "Muestra en vivo qué plaza está libre, con una luz sobre cada una",
    "USD 300 a 500 por plaza instalada, referencia de 2017 en Estados Unidos",
    <ExtLink key="f" href="https://www.itskrs.its.dot.gov/2020-sc00464">Departamento de Transporte de EE. UU.</ExtLink>,
  ],
  [
    "Análisis de video grabado",
    "Mide ocupación por sector y duración de las estadías, para un estudio",
    "USD 7 por hora de video, o USD 14 con dron a gran altura",
    <IntLink key="f" href="/es/analysis">YOAO, de Robotipy</IntLink>,
  ],
];

const santiago = [
  ["Arturo Prat", "160", "25 min", "1,27"],
  ["San Diego", "166", "29 min", "1,19"],
  ["Diagonal Cervantes", "52", "30 min", "0,92"],
  ["Tucapel Jiménez", "19", "33 min", "0,64"],
  ["Sazié", "2", "13 min", "0,28"],
];

const slug = "control-de-estacionamiento-con-camaras";

const signupUrl =
  "https://analysis.robotipy.dev/signup?utm_source=robotipy.com&utm_medium=blog&utm_campaign=estacionamientos";

export const post = {
  slug,
  locale: "es",
  title: "Control de estacionamiento con visión artificial: precios y qué opción elegir",
  description:
    "Barrera, cámara de patentes, sensor por plaza o análisis de video: qué mide cada opción, cuánto cuesta y cómo calcular la ocupación y rotación de tu estacionamiento.",
  keywords: [
    "visión artificial para control de estacionamiento vehicular",
    "control de estacionamiento",
    "sistema de control de estacionamiento",
    "control de estacionamiento precio",
    "ocupación de estacionamientos",
    "rotación de estacionamientos",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-16",
  image: {
    src: thumbnail,
    urlRelative: "/blog/control-de-estacionamiento-con-camaras/header.jpeg",
    alt: "Estacionamiento visto con dron, con cada auto detectado y numerado por YOAO",
  },
  faq: faqs,
  cta: {
    titulo: "Prueba con un video de tu estacionamiento",
    texto:
      "Sube a YOAO unos minutos grabados desde un punto alto y revisa qué autos detecta. Cada empresa tiene 10 minutos de análisis gratis, una sola vez. Después cuesta USD 7 por hora de video.",
    botonLabel: "Probar con mi video",
    botonUrl: signupUrl,
    linkLabel: "Prefiero que lo revisen conmigo",
    linkUrl: "/contact-us?servicio=videoanalisis&origen=blog-estacionamientos&additionalInfo=Quiero+medir+la+ocupaci%C3%B3n+de+un+estacionamiento.",
  },
  content: (
    <>
      <section className="space-y-3">
        <p className={styles.p}>
          Un estacionamiento lleno a las 12:00 puede estar medio vacío a las
          16:00. Antes de ampliar, cambiar la tarifa o comprar equipos, conviene
          saber cuántas plazas se usan en cada horario y cuánto se queda cada
          auto.
        </p>
        <p className={styles.p}>
          Esta guía compara cuatro formas de controlar o medir un
          estacionamiento, con precios publicados, y explica cómo hacer un
          estudio de ocupación con video.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué opción resuelve cada problema</h2>
        <Tabla head={["Opción", "Para qué sirve", "Precio de referencia", "Fuente"]} rows={opciones} />
        <p className={styles.p}>
          Los precios de barreras se revisaron el 25 de diciembre de 2026 y los
          de cámaras lectoras, el 16. Ninguno considera instalación, obra ni
          conexión eléctrica.
        </p>
        <p className={styles.p}>
          Si tu problema es que entran autos sin permiso, parte por la barrera y
          la lectura de patentes. Los sensores por plaza se justifican cuando el
          público pierde tiempo buscando dónde estacionar todos los días. Y si
          todavía no sabes si te faltan plazas, primero mide.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Las tres cifras que necesitas</h2>
        <ul className={styles.ul}>
          <li className={styles.li}><strong className={styles.strong}>Ocupación:</strong> autos estacionados dividido por plazas disponibles, en cada franja horaria. Con 85 autos en 100 plazas, es 85%.</li>
          <li className={styles.li}><strong className={styles.strong}>Duración:</strong> cuánto tiempo se queda cada vehículo.</li>
          <li className={styles.li}><strong className={styles.strong}>Rotación:</strong> cuántos vehículos usan una misma plaza por hora. Una rotación baja con las plazas llenas indica estadías largas.</li>
        </ul>
        <p className={styles.p}>
          Como referencia, la organización de consumidores ODECU{" "}
          <ExtLink href="https://www.odecu.cl/wp-content/uploads/2017/12/2016-analisis-estacionamientos-santiago.pdf">
            midió cinco calles con parquímetro en Santiago
          </ExtLink>{" "}
          en noviembre de 2016:
        </p>
        <Tabla
          head={["Calle", "Estadías medidas", "Duración promedio", "Rotación (vehículos por plaza y hora)"]}
          rows={santiago}
        />
        <p className={styles.p}>
          Son datos de hace diez años y de calles con cobro, así que úsalos para
          entender la escala y no como meta. En Sazié hubo solo dos estadías
          completas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto cuesta un estudio de ocupación con video</h2>
        <p className={styles.p}>
          En el estudio de ODECU, un encuestador anotó en terreno la llegada y
          la salida de cada auto durante 15 turnos de dos horas. Son 30 horas. Si
          una cámara cubre bien cada punto, analizar esas mismas 30 horas de
          video cuesta USD 210.
        </p>
        <p className={styles.p}>
          Para un estacionamiento propio, tres días de 12 horas con una cámara
          fija suman 36 horas, es decir, USD 252. Si necesitas dos cámaras para
          ver todas las plazas, el costo se duplica.
        </p>
        <p className={styles.p}>
          El cálculo cambia si quieres medir todo el año. Una cámara que graba 12
          horas diarias junta 360 horas al mes, o USD 2.520. Para una medición
          permanente conviene cotizar sensores o un proyecto con análisis en
          vivo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué video sirve y dónde falla</h2>
        <p className={styles.p}>
          Lo ideal es una cámara alta que vea las plazas completas, desde un
          poste, un segundo piso o un dron. Mientras más baja esté, más se tapan
          los autos entre sí.
        </p>
        <p className={styles.p}>
          Investigadores{" "}
          <ExtLink href="https://arxiv.org/abs/2001.00269">
            probaron durante tres meses un sistema de cámaras propio
          </ExtLink>{" "}
          en 16 plazas de un edificio de estacionamientos y acertaron el 95,6% de
          las veces. En el piso descubierto, los errores vinieron sobre todo de
          sombras, reflejos y niebla: en días hábiles con niebla la precisión bajó
          a 85,7%. En el piso techado, el problema más frecuente fue un auto que
          tapaba a otro.
        </p>
        <p className={styles.p}>
          Ese resultado es de otro sistema y de otro lugar. Con el tuyo, compara
          una hora de video con un conteo manual antes de tomar decisiones.
        </p>
        <p className={styles.p}>
          Para saber cuánto se queda un auto que cambia de sector, o si vuelve el
          mismo día, hay que identificarlo. Ahí se suma una cámara en el acceso
          que lea la{" "}
          <IntLink href="/es/lectura-de-patentes">patente en el video</IntLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Lo que la ocupación no te muestra</h2>
        <p className={styles.p}>
          Contar autos estacionados mide el uso de las plazas, que es distinto de
          la demanda. Un{" "}
          <ExtLink href="https://www.cec.uchile.cl/~ci53g/clase28_gestion_estacionamiento.PDF">
            apunte de Ingeniería de Tránsito de la Universidad de Chile
          </ExtLink>{" "}
          recuerda que también cuentan quienes dan vueltas sin encontrar lugar,
          quienes estacionan mal y quienes dejaron de ir porque suponen que
          estará lleno.
        </p>
        <p className={styles.p}>
          Con video puedes acercarte a una parte de eso: graba también el acceso
          y cuenta cuántos autos entran y salen a los pocos minutos sin
          estacionar. Para saber quién dejó de venir necesitas una encuesta.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Antes de pedir una cotización</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>Cuántas plazas tienes y cómo se dividen: clientes, personal, carga, personas con discapacidad.</li>
          <li className={styles.li}>Qué decisión vas a tomar con el dato: ampliar, cobrar, asignar plazas o cambiar turnos.</li>
          <li className={styles.li}>Una foto de lo que ve cada cámara, de día y de noche.</li>
          <li className={styles.li}>Si necesitas el dato en vivo o te basta un informe.</li>
        </ul>
        <p className={styles.p}>
          Si administras espacios públicos, revisa también{" "}
          <PostLink slug="analitica-de-video-para-municipios">analítica de video para municipios</PostLink>.
          Para medir el flujo de una calle o un cruce, parte por{" "}
          <PostLink slug="como-hacer-un-aforo-vehicular">cómo hacer un aforo vehicular</PostLink>.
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
