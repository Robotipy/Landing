import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import { isPageLive } from "@/libs/schedule";
import thumbnail from "@/public/blog/lectura-de-patentes-chile/header.jpeg";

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

// Texto plano hasta que la página de servicio se publica.
const ServicioLink = ({ children }) =>
  isPageLive("/lectura-de-patentes") ? (
    <IntLink href="/es/lectura-de-patentes">{children}</IntLink>
  ) : (
    <>{children}</>
  );

const precios = [
  {
    modelo: "Hikvision iDS-2CD7A46G0/P-IZHSY",
    precio: "$759.983",
    tienda: "Dipel",
    url: "https://www.dipel.cl/product/camara-lectora-de-patentes-lpr-ids-2cd7a46g0-p-izhsy-hikvision",
  },
  {
    modelo: "ZKTeco BL-852Q38A-LP",
    precio: "$937.125",
    tienda: "Megacenter",
    url: "https://www.megacenter.cl/camara-lpr-2mp-20km-bl-852q38a-lp-teco-zk",
  },
  {
    modelo: "ZKTeco LPRS1000 para exterior",
    precio: "$3.233.046",
    tienda: "Megacenter",
    url: "https://www.megacenter.cl/camara-lectora-de-patente-exterior-zkteco",
  },
];

const faqs = [
  {
    q: "¿Cuánto cuesta una cámara lectora de patentes en Chile?",
    a: "Entre unos $760.000 y $3.250.000 en las tiendas especializadas que revisamos el 16 de diciembre de 2026; en marketplaces hay modelos más baratos. A eso se suman la instalación, la barrera o el portón y el software que guarda y cruza los registros.",
  },
  {
    q: "¿Sirve cualquier cámara para leer patentes?",
    a: "No. La lectura necesita que la patente se vea nítida, con suficiente tamaño en la imagen y sin desenfoque por movimiento. Las cámaras de seguridad generales suelen tener un ángulo demasiado abierto para eso. Para un acceso conviene una cámara dedicada o, al menos, una ubicada cerca del punto de paso y apuntando a la altura de la patente.",
  },
  {
    q: "¿La patente es un dato personal?",
    a: "Puede serlo cuando permite identificar a la persona dueña del vehículo, por ejemplo al cruzarla con un registro de residentes o de visitas. Por eso conviene tratarla como dato personal: informar que se registra, usarla solo para el fin declarado y borrarla cuando deja de hacer falta. Para tu caso concreto, consulta a tu asesor legal.",
  },
  {
    q: "¿Se puede abrir una barrera automáticamente con la lectura?",
    a: "Sí, pero eso requiere procesar el video en vivo y conectarse al control de acceso, y en Robotipy lo hacemos como proyecto a medida. Para medir estadías, rotación o registrar accesos a partir del video grabado, YOAO funciona sin integraciones.",
  },
];

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  table: "w-full border-collapse text-[15px] text-white/85",
  th: "border-b border-white/20 px-3 py-2 text-left font-bold text-white",
  td: "border-b border-white/10 px-3 py-2 align-top",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
};

const slug = "lectura-de-patentes-chile";

// El registro guarda este origen en YOAO (acquisitionSource).
const signupUrl =
  "https://analysis.robotipy.dev/signup?utm_source=robotipy.com&utm_medium=blog&utm_campaign=patentes";

export const post = {
  slug,
  locale: "es",
  title: "Lector de patentes en Chile: precios, cámaras y cómo elegir",
  description:
    "Cuánto cuesta un lector de patentes en Chile, con precios de cámaras Hikvision y ZKTeco, qué necesita un portón o un estacionamiento y qué exige la ley de datos.",
  keywords: [
    "lector de patentes chile",
    "cámaras lectoras de patentes",
    "lectura de patentes chile",
    "software lectura de patentes",
    "cámara lectura de patentes",
    "sistema de lectura de patentes",
    "LPR chile",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-11-24",
  updatedAt: "2026-12-16",
  image: {
    src: thumbnail,
    urlRelative: "/blog/lectura-de-patentes-chile/header.jpeg",
    alt: "Acceso a un recinto con bodegas y vehículos detectados por YOAO",
  },
  faq: faqs,
  cta: {
    titulo: "Prueba si tu cámara sirve para leer patentes",
    texto:
      "Sube a YOAO un video corto de tu acceso y revisa qué patentes alcanza a leer. Cada empresa tiene 10 minutos de análisis gratis, una sola vez. Después cuesta USD 7 por hora de video.",
    botonLabel: "Probar con mi video",
    botonUrl: signupUrl,
    linkLabel: "Prefiero que lo revisen conmigo",
    linkUrl: "/contact-us?servicio=videoanalisis&origen=blog-patentes&additionalInfo=Me+interesa+la+lectura+de+patentes.",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          La lectura automática de patentes, también llamada LPR o ANPR, usa una
          cámara y un software para registrar la patente de cada vehículo que
          pasa por un punto. En Chile se usa en accesos de condominios,
          estacionamientos, bodegas y patios logísticos, y en municipios que
          fiscalizan o controlan accesos.
        </p>
        <p className={styles.p}>
          Aquí explicamos cómo funciona, cuánto cuesta, qué cámara hace falta y
          qué cuidar con la Ley 21.719 de protección de datos personales.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cómo funciona</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>El software detecta el vehículo en la imagen.</li>
          <li className={styles.li}>Ubica la patente dentro del vehículo.</li>
          <li className={styles.li}>Lee los caracteres y los convierte en texto.</li>
          <li className={styles.li}>Registra la hora y, si corresponde, la compara con una lista: residentes, proveedores autorizados o vehículos buscados.</li>
        </ol>
        <p className={styles.p}>
          En Chile conviven dos formatos: el actual, de cuatro letras y dos
          números, y el antiguo, de dos letras y cuatro números. Un buen
          sistema lee ambos sin configuración especial.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué cámara necesitas</h2>
        <p className={styles.p}>
          Es la parte que más falla en la práctica. Para que la lectura sea
          confiable, revisa estos puntos:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Que la cámara apunte de frente a la patente, sin un ángulo muy lateral ni muy desde arriba.</li>
          <li className={styles.li}>Que la patente ocupe suficientes píxeles. Como referencia, unos 130 píxeles de ancho dan buenos resultados.</li>
          <li className={styles.li}>Que la velocidad de obturación sea rápida, para que la patente no salga movida si el vehículo no se detiene.</li>
          <li className={styles.li}>Que de noche tenga iluminación infrarroja, porque los focos del auto encandilan a una cámara común.</li>
        </ul>
        <p className={styles.p}>
          Por eso una cámara de seguridad que cubre todo un estacionamiento casi
          nunca sirve para leer patentes, aunque tenga buena resolución. Hace
          falta una cámara ubicada en el punto de paso.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto cuesta un lector de patentes en Chile</h2>
        <p className={styles.p}>
          Solo la cámara cuesta entre unos $760.000 y $3.250.000 en tiendas
          especializadas. En marketplaces hay modelos más baratos. Estos son
          precios publicados que revisamos el 16 de diciembre de 2026; confirma
          el IVA y el stock antes de comprar:
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Cámara</th>
                <th className={ui.th}>Precio</th>
                <th className={ui.th}>Tienda</th>
              </tr>
            </thead>
            <tbody>
              {precios.map((p) => (
                <tr key={p.modelo}>
                  <td className={ui.td}>{p.modelo}</td>
                  <td className={ui.td}>{p.precio}</td>
                  <td className={ui.td}>
                    <ExtLink href={p.url}>{p.tienda}</ExtLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          Para un portón hay que sumar el resto. Un instalador chileno estima{" "}
          <ExtLink href="https://branner.cl/lpr-condominio-lectura-patentes-porton/">
            entre $1.500.000 y $3.500.000 por portón típico
          </ExtLink>
          , según la marca, las cámaras de entrada y salida y la integración.
          Al comparar cotizaciones, pide por separado estos ítems:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Cámara, soporte, cableado e iluminación nocturna.</li>
          <li className={styles.li}>Conexión con el controlador del portón o la barrera.</li>
          <li className={styles.li}>Software: lista de autorizados, historial y reportes, con su costo mensual si lo tiene.</li>
          <li className={styles.li}>Conexión con tus sistemas, como el de bodega, despacho o cobro de estacionamiento.</li>
          <li className={styles.li}>Una prueba de lectura en tu acceso, de día y de noche, antes de pagar el total.</li>
        </ul>
        <p className={styles.p}>
          Si solo necesitas medir estadías o revisar los accesos de algunos
          días, quizás no tengas que comprar nada: se puede hacer sobre el video
          que ya grabas, siempre que la patente se vea bien.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Para qué se usa</h2>
        <ul className={styles.ul}>
          <li className={styles.li}><strong className={styles.strong}>Estacionamientos:</strong> medir cuánto dura cada estadía y cuántas veces rota cada cupo. Comparamos barrera, sensores y video en <PostLink slug="control-de-estacionamiento-con-camaras">control de estacionamiento con visión artificial</PostLink>.</li>
          <li className={styles.li}><strong className={styles.strong}>Patios logísticos:</strong> registrar a qué hora entra y sale cada camión y cuánto esperó.</li>
          <li className={styles.li}><strong className={styles.strong}>Condominios y empresas:</strong> llevar un registro de accesos sin anotar a mano.</li>
          <li className={styles.li}><strong className={styles.strong}>Municipios:</strong> controlar los accesos a recintos municipales, como un vertedero o un parque.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué exige la Ley 21.719</h2>
        <p className={styles.p}>
          La Ley 21.719 moderniza la protección de datos personales en Chile.
          Iba a regir desde el 1 de diciembre de 2026, pero la{" "}
          <ExtLink href="https://www.bcn.cl/leychile/navegar?idNorma=1230520">
            Ley 21.855
          </ExtLink>
          , publicada el 23 de noviembre de 2026, movió la fecha al 15 de
          octubre de 2027. Hasta entonces sigue vigente la Ley 19.628, y un
          sistema que instales hoy va a seguir funcionando cuando llegue la
          nueva. Una patente puede ser un dato personal cuando permite identificar a la persona
          dueña del vehículo, así que un sistema de lectura debería cumplir lo
          básico:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Informar que se registran las patentes, por ejemplo con un letrero en el acceso.</li>
          <li className={styles.li}>Definir para qué se usan y no darles otro uso.</li>
          <li className={styles.li}>Guardar los registros solo el tiempo necesario.</li>
          <li className={styles.li}>Restringir quién puede consultarlos y protegerlos.</li>
        </ul>
        <p className={styles.p}>
          Esto es una orientación general. Para tu caso concreto, revísalo con
          tu asesor legal.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          Lector de patentes para portones, apps y cámaras Dahua o Hikvision
        </h2>
        <p className={styles.p}>
          Son las tres dudas que más se repiten antes de comprar:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <strong className={styles.strong}>Para un portón o una barrera:</strong>{" "}
            la lectura tiene que ocurrir en vivo y el sistema debe conectarse al
            controlador del portón, que abre solo si la patente está en la
            lista de autorizados. Define también qué pasa con las visitas y con
            las patentes que no se leen bien, porque siempre habrá alguna sucia
            o tapada.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Apps de celular:</strong> leen una
            patente desde una foto y sirven para una consulta puntual. No
            reemplazan a una cámara fija que registra cada vehículo durante
            todo el día.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Cámaras Dahua o Hikvision:</strong>{" "}
            ambos fabricantes tienen modelos con lectura de patentes
            incorporada. Antes de comprar una, revisa que quede instalada en el
            punto de paso y con los requisitos de la sección anterior. Si ya
            tienes cámaras de esas marcas, en{" "}
            <IntLink href="/blog/analitica-de-video-hikvision-dahua">
              analítica de video en Hikvision y Dahua
            </IntLink>{" "}
            explicamos qué puedes sacar de ellas sin cambiarlas.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Lectura de patentes con YOAO</h2>
        <p className={styles.p}>
          YOAO, nuestro{" "}
          <ServicioLink>sistema de lectura de patentes en video</ServicioLink>,
          trabaja sobre grabaciones. Sirve para medir estadías en
          un estacionamiento o registrar los accesos de un día sin instalar un
          sistema completo, a USD 7 por hora de video. Abrir barreras o enviar
          alertas en el momento requiere procesar en vivo, y eso lo hacemos como
          proyecto a medida.
        </p>
        <p className={styles.p}>
          Antes de comprar o pagar algo, puedes{" "}
          <a href={signupUrl} className={linkCls} target="_blank" rel="noopener noreferrer">
            probar gratis con hasta 10 minutos de tu propio video
          </a>
          . Usa un tramo de día y otro de noche, para ver si la luz de tu acceso
          alcanza.
        </p>
        <p className={styles.p}>
          Si estás evaluando qué comprar, lee también{" "}
          <IntLink href="/blog/camaras-con-inteligencia-artificial">cámaras con IA: ¿comprar nuevas o agregar IA a las que ya tienes?</IntLink>.
          Para otros usos del video en recintos con público, mira{" "}
          <PostLink slug="contador-de-personas">contador de personas para tiendas y oficinas</PostLink>.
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
