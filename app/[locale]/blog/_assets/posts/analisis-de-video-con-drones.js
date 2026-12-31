import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/analisis-de-video-con-drones/header.jpeg";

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
    q: "¿Cuánto cuesta analizar un video de dron con IA?",
    a: "Con YOAO, el video de dron a gran altura cuesta USD 14 por hora analizada, y USD 7 por hora si la toma es baja o de cámara fija. Tres horas de una rotonda en hora punta son USD 42. El vuelo se paga aparte.",
  },
  {
    q: "¿Cuánto tiempo puede grabar un dron sin bajar?",
    a: "Depende del equipo. DJI publica 38 minutos de vuelo estacionario sin viento para el Mavic 3 Enterprise. Para un estudio de varias horas se trabaja por tandas, con baterías de recambio, y entre una tanda y otra queda un tramo sin grabar.",
  },
  {
    q: "¿Se pueden leer patentes desde un dron?",
    a: "Desde gran altura, no: la placa ocupa muy pocos píxeles. La toma de dron sirve para contar vehículos y seguir sus movimientos. Para leer patentes se usa una cámara cerca del punto de paso.",
  },
  {
    q: "¿Necesito un permiso para grabar con dron?",
    a: "Sí, el vuelo está regulado. En Chile, la DGAC exige credencial de piloto a distancia y que el dron esté inscrito para operar en zonas pobladas. En Argentina rigen las Partes 100, 101 y 102 de las RAAC de la ANAC, modificadas en noviembre de 2026. Pide esos documentos al operador antes de contratar.",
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

const usos = [
  [
    "Aforo vehicular",
    "Vehículos por acceso y por categoría, en bloques de 15 minutos",
    "Consultoras viales, municipios, estudios de impacto",
  ],
  [
    "Origen y destino en rotondas y cruces",
    "Cuántos vehículos hacen cada giro o salen por cada rama",
    "Rediseño de un cruce o de sus semáforos",
  ],
  [
    "Ocupación de estacionamientos y patios",
    "Plazas usadas por franja horaria y tiempo de estadía",
    "Centros comerciales, clínicas, patios logísticos",
  ],
  [
    "Personas en eventos y ferias",
    "Cuántas personas hay en cada zona y por dónde entran",
    "Productoras y municipios",
  ],
];

const comparacion = [
  [
    "Dron",
    "Ve el cruce o el recinto completo desde arriba, sin instalar nada",
    "Graba por tandas de menos de una hora y depende del clima y de los permisos",
    "Estudios de pocas horas en hora punta",
  ],
  [
    "Cámara fija alta",
    "Graba días completos sin operador",
    "Hay que tener dónde montarla, y un vehículo grande puede tapar a otros",
    "Mediciones de varios días o permanentes",
  ],
];

const slug = "analisis-de-video-con-drones";

export const post = {
  slug,
  locale: "es",
  title: "Análisis de video con drones e IA: qué se puede medir y cuánto cuesta",
  description:
    "Aforos, giros en rotondas, estacionamientos y eventos medidos desde un video de dron: qué entrega el análisis con IA, precio por hora, precisión, permisos y cuándo conviene una cámara fija.",
  keywords: [
    "análisis de video con drones",
    "análisis de video con ia drones",
    "aforo vehicular con dron",
    "conteo vehicular con dron",
    "drones con inteligencia artificial",
    "estudio de tránsito con dron",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-22",
  image: {
    src: thumbnail,
    urlRelative: "/blog/analisis-de-video-con-drones/header.jpeg",
    alt: "Intersección grabada con dron, con cada vehículo detectado y numerado por YOAO",
  },
  faq: faqs,
  cta: {
    titulo: "Envíanos una toma de dron y te mostramos el resultado",
    texto:
      "Cuéntanos qué punto quieres medir. Revisamos una muestra de tu video y te decimos qué datos se pueden sacar y cuánto costaría el estudio completo.",
    botonLabel: "Contactar a Robotipy",
    botonUrl:
      "/es/contact-us?servicio=videoanalisis&origen=blog-drones&additionalInfo=Quiero+analizar+video+de+dron.",
    linkLabel: "Calcular el costo de un aforo",
    linkUrl: "/es/calculadora-aforo-vehicular",
  },
  content: (
    <>
      <section className="space-y-3">
        <p className={styles.p}>
          Una cámara en un poste ve una esquina. Un dron detenido sobre una
          rotonda ve todas las ramas a la vez, y en la misma toma queda qué
          vehículo entró por dónde y por dónde salió.
        </p>
        <p className={styles.p}>
          Lo lento es lo que viene después: mirar horas de video y contar a
          mano. Esta guía explica qué datos saca la IA de una toma de dron,
          cuánto cuesta, qué tan precisa es y en qué casos te conviene otra
          opción.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué se puede medir desde un dron</h2>
        <Tabla head={["Uso", "Qué entrega el análisis", "Quién lo pide"]} rows={usos} />
        <p className={styles.p}>
          El resultado es una planilla con los conteos y el video con cada
          vehículo numerado, para que puedas revisar cualquier tramo. En un
          estudio de tránsito, eso reemplaza a las personas que cuentan en
          terreno. La guía de{" "}
          <PostLink slug="como-hacer-un-aforo-vehicular">cómo hacer un aforo vehicular</PostLink>{" "}
          muestra el formato habitual de esas planillas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto cuesta</h2>
        <p className={styles.p}>
          En{" "}
          <IntLink href="/es/analysis">YOAO</IntLink>, nuestra plataforma, el
          video de dron a gran altura cuesta USD 14 por hora analizada. Es el
          doble que una toma de cámara fija (USD 7 por hora), porque usa el
          doble de créditos.
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Una rotonda durante tres horas de punta: USD 42.</li>
          <li className={styles.li}>Cinco cruces, cuatro horas cada uno: 20 horas, USD 280.</li>
        </ul>
        <p className={styles.p}>
          Esos valores cubren solo el análisis y no incluyen impuestos. El
          vuelo se paga aparte: lo hace tu equipo o un operador de drones. Para
          comparar con un conteo manual, usa la{" "}
          <IntLink href="/es/calculadora-aforo-vehicular">calculadora de aforo vehicular</IntLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto alcanza a grabar un dron</h2>
        <p className={styles.p}>
          La batería manda. DJI publica{" "}
          <ExtLink href="https://enterprise.dji.com/mavic-3-enterprise/specs">
            38 minutos de vuelo estacionario sin viento
          </ExtLink>{" "}
          para el Mavic 3 Enterprise, un modelo de uso profesional. Con viento
          es menos.
        </p>
        <p className={styles.p}>
          Por eso los estudios largos se hacen por tandas. En el experimento{" "}
          <ExtLink href="https://open-traffic.epfl.ch/">pNEUMA</ExtLink>, de la
          Escuela Politécnica Federal de Lausana, diez drones grabaron durante
          cinco días el centro de Atenas: 1,3 km², cerca de 100 intersecciones
          y casi medio millón de trayectorias de vehículos. Las sesiones
          partían cada 30 minutos, para dar tiempo a despegar, volver y
          cambiar baterías.
        </p>
        <p className={styles.p}>
          Para tu estudio, eso significa definir antes qué franja importa. Si
          necesitas la hora punta de la mañana completa, pide dos drones que se
          releven o acepta cortes de unos minutos entre tandas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué tan preciso es</h2>
        <p className={styles.p}>
          Depende de la altura, la luz y lo que tape la vista. Un{" "}
          <ExtLink href="https://arxiv.org/abs/2509.04624">
            estudio de 2025 con video aéreo tomado a unos 200 metros
          </ExtLink>{" "}
          informó una precisión de detección de 91,8% en una zona urbana. Es
          otro sistema y otra ciudad, así que sirve como referencia y no como
          promesa.
        </p>
        <p className={styles.p}>
          En un piloto nuestro con un municipio, la diferencia con el conteo
          manual en cámara fija fue cercana a 3%. La rotonda grabada con dron
          necesitó más ajustes, por árboles, sombras y vehículos pequeños en
          la imagen. El detalle está en el{" "}
          <PostLink slug="caso-exito-aforo-vehicular-municipio">caso del municipio</PostLink>.
        </p>
        <p className={styles.p}>
          Cualquiera sea el proveedor, pide lo mismo: que compare una franja
          corta de tu propio video con un conteo manual antes de entregar el
          estudio.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Permisos para volar</h2>
        <p className={styles.p}>
          El análisis no requiere permisos. El vuelo sí.
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <strong className={styles.strong}>Chile:</strong> para operar en
            zonas pobladas, la DGAC exige credencial de piloto a distancia y
            que el dron esté inscrito, y prohíbe volar cerca de aeródromos y
            en zonas restringidas, según{" "}
            <ExtLink href="https://www.cnnchile.com/servicios/como-operar-dron-chile-areas-donde-no-pueden-volar/">
              el resumen que publicó CNN Chile con información de la DGAC
            </ExtLink>
            . La norma vigente está en el{" "}
            <ExtLink href="https://www.dgac.gob.cl/drones/">sitio de la DGAC</ExtLink>.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Argentina:</strong> la ANAC
            modificó en noviembre de 2026 las Partes 100, 101 y 102 de las
            RAAC con la Resolución 904/2026. Quien explota drones
            comercialmente necesita un certificado de explotador, de acuerdo
            con{" "}
            <ExtLink href="https://www.marval.com/Publicacion/la-anac-actualizo-la-regulacion-de-drones-17761">
              el análisis del estudio Marval
            </ExtLink>
            .
          </li>
        </ul>
        <p className={styles.p}>
          Si contratas el vuelo, pide esos documentos y el seguro antes de
          firmar. Las reglas cambian seguido, así que confirma la versión
          vigente con la autoridad.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Dron o cámara fija</h2>
        <Tabla
          head={["Opción", "Ventaja", "Límite", "Cuándo conviene"]}
          rows={comparacion}
        />
        <p className={styles.p}>
          Muchas veces se combinan. En el caso del municipio se usaron las
          cámaras de seguridad que veían bien un cruce, y el dron quedó para
          la rotonda, donde ninguna cámara mostraba todas las ramas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Lo que este análisis no cubre</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <strong className={styles.strong}>Patentes:</strong> desde gran
            altura no se leen. Para eso existe la{" "}
            <IntLink href="/es/lectura-de-patentes">lectura de patentes en video</IntLink>,
            con una cámara cerca del acceso.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Ganado, plantas o paneles solares:</strong>{" "}
            contar animales o inspeccionar con cámara térmica requiere otros
            modelos y, a veces, otro tipo de cámara. Se evalúa como proyecto
            de{" "}
            <IntLink href="/es/vision-artificial">visión artificial a medida</IntLink>.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Datos en vivo:</strong> YOAO
            trabaja sobre video grabado. Un tablero en tiempo real también es
            un proyecto a medida.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Antes de pedir una cotización</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>Qué puntos quieres medir y qué decisión depende del dato.</li>
          <li className={styles.li}>Qué franjas horarias y cuántos días.</li>
          <li className={styles.li}>Si ya tienes video o hay que volar. Si ya lo tienes, envía un minuto de muestra.</li>
          <li className={styles.li}>Qué categorías de vehículos necesitas separar.</li>
          <li className={styles.li}>En qué formato quieres la planilla.</li>
        </ul>
        <p className={styles.p}>
          Si trabajas en un municipio, revisa también{" "}
          <PostLink slug="analitica-de-video-para-municipios">analítica de video para municipios</PostLink>.
          Para estacionamientos, la guía de{" "}
          <PostLink slug="control-de-estacionamiento-con-camaras">control de estacionamiento con visión artificial</PostLink>{" "}
          compara las opciones y sus precios.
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
