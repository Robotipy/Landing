import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/como-elegir-empresa-de-vision-artificial/header.jpeg";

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
    q: "¿Qué tipo de empresa de visión artificial necesito?",
    a: "Depende de lo que quieras medir. Para revisar productos en una línea, un integrador de visión industrial. Para alertas básicas en un recinto, el instalador de tus cámaras. Para contar vehículos o personas en videos, una plataforma de analítica. Si el caso es propio de tu operación o el dato tiene que llegar a tu ERP, una consultora que desarrolle a medida.",
  },
  {
    q: "¿Cuánto cuesta contratar un proyecto de visión artificial?",
    a: "Un proyecto a medida con 1 a 4 cámaras parte en torno a USD 10.000 y puede superar los USD 40.000 en control de calidad de alta exigencia, más un mantenimiento anual cercano al 15%. Son rangos referenciales de mercado. Si solo necesitas una medición puntual sobre video grabado, el costo es mucho menor.",
  },
  {
    q: "¿Qué tengo que enviar para recibir una cotización seria?",
    a: "Un video o unas 50 fotos del lugar real, qué quieres detectar, cuántas veces ocurre al día, cuánto te cuesta hoy no detectarlo y a qué sistema o persona debe llegar el resultado. Con eso un proveedor puede decirte si el caso es viable antes de visitar la planta.",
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
            {resto.map((celda) => (
              <td key={celda} className={ui.td}>{celda}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const tipos = [
  ["Integrador de visión industrial", "Inspección de productos en línea, medición, lectura de códigos", "Suele trabajar con una marca de cámaras: pregunta qué pasa si tu caso pide otra"],
  ["Instalador de cámaras de seguridad", "Cruce de zonas, conteo simple, patentes en un acceso", "Usa las funciones que trae la cámara, con poco margen para ajustarlas"],
  ["Plataforma de analítica de video", "Aforos, filas, permanencia y ocupación sobre video", "Cubre lo que la plataforma ya sabe detectar"],
  ["Consultora que desarrolla a medida", "Casos propios de tu operación e integración con ERP o BI", "Toma más tiempo y depende de que consigas buenos ejemplos"],
];

const propuesta = [
  ["Precisión", "Escapes y falsas alarmas, medidos con tus imágenes", "Un porcentaje único, sacado de otro cliente o de una demo"],
  ["Piloto", "Plazo, imágenes que se usarán y resultado mínimo para seguir", "Se parte directo con la instalación"],
  ["Cámaras", "Modelo, lente, altura e iluminación, o por qué sirven las actuales", "Una lista de equipos sin explicar dónde van"],
  ["Costo anual", "Soporte, reentrenamiento, licencias y nube por separado", "Solo aparece la inversión inicial"],
  ["Resultado", "A qué sistema o persona llega cada detección", "Todo queda en una pantalla que alguien tiene que mirar"],
  ["Propiedad", "Quién conserva imágenes, datos etiquetados y modelo", "El tema no aparece"],
];

const slug = "como-elegir-empresa-de-vision-artificial";

export const post = {
  slug,
  locale: "es",
  title: "Empresa de visión artificial en Chile: cómo elegir proveedor y comparar propuestas",
  description:
    "Qué tipo de empresa de visión artificial necesitas según tu caso, qué debe traer la propuesta, cómo comparar el costo a tres años y qué dejar escrito en el contrato.",
  keywords: [
    "empresa de visión artificial",
    "empresas de visión artificial chile",
    "proveedor de visión artificial",
    "proyecto de visión artificial",
    "cotizar visión artificial",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-10",
  image: {
    src: thumbnail,
    urlRelative: "/blog/como-elegir-empresa-de-vision-artificial/header.jpeg",
    alt: "Ilustración de una cámara que revisa tres propuestas: una sin piloto, una completa y una sin costo anual",
  },
  faq: faqs,
  cta: {
    titulo: "¿Quieres saber si tu caso es viable antes de cotizar?",
    texto:
      "Envíanos un video o fotos del lugar real. Te decimos qué se puede medir, qué cámara pide y si te conviene un desarrollo o algo más simple.",
    botonLabel: "Agenda una reunión",
    botonUrl: "/es/contact-us?servicio=videoanalisis&origen=blog-elegir-vision&additionalInfo=Estoy+evaluando+proveedores+de+visi%C3%B3n+artificial.",
    linkLabel: "Calculadora de costo de visión artificial",
    linkUrl: "/es/calculadora-vision-artificial",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Para elegir una empresa de visión artificial, parte por el tipo de
          proveedor que pide tu caso, exige una prueba con tus propias imágenes
          y compara el costo a tres años en vez del precio inicial. Cuando buscas
          en Google aparecen mezclados distribuidores de cámaras industriales,
          instaladores de seguridad, plataformas y consultoras. Todos dicen hacer
          visión artificial y resuelven problemas distintos.
        </p>
        <p className={styles.p}>
          Nosotros somos uno de esos proveedores, así que esta guía no trae un
          ranking. Trae los criterios para que compares, incluida nuestra
          propuesta si nos la pides.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué tipo de proveedor necesitas</h2>
        <Tabla head={["Proveedor", "Para qué sirve mejor", "Qué tener en cuenta"]} rows={tipos} />
        <p className={styles.p}>
          Empieza por lo más simple que resuelva tu problema. Si tu cámara
          Hikvision o Dahua ya cuenta personas con la precisión que necesitas, un
          desarrollo a medida sobra. En{" "}
          <IntLink href="/blog/analitica-de-video-hikvision-dahua">
            qué hace la analítica de Hikvision y Dahua
          </IntLink>{" "}
          revisamos hasta dónde llegan.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué enviar para que te coticen en serio</h2>
        <p className={styles.p}>
          Si pides precio con una frase como "quiero detectar defectos con IA",
          cada empresa va a imaginar un proyecto distinto y después no vas a poder
          compararlas. Manda lo mismo a todas:
        </p>
        <ol className={styles.ol}>
          <li className={styles.li}>Un video o unas 50 fotos del lugar real, con buena y mala luz.</li>
          <li className={styles.li}>Qué hay que detectar, con ejemplos de lo que está bien y de lo que está mal.</li>
          <li className={styles.li}>Cuántas veces pasa al día y cuánto te cuesta cada caso que se escapa.</li>
          <li className={styles.li}>Cuánto puede tardar el aviso: segundos, el cierre del turno o el informe del mes.</li>
          <li className={styles.li}>Dónde tiene que quedar el resultado: ERP, planilla, correo o alarma en planta.</li>
        </ol>
        <p className={styles.p}>
          El cuarto punto mueve mucho el presupuesto. Avisar en segundos exige
          procesar el video todo el día. Para un informe basta con grabaciones.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué debe traer la propuesta</h2>
        <Tabla head={["Punto", "Lo que esperas leer", "Señal de alerta"]} rows={propuesta} />
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cómo comparar el costo a tres años</h2>
        <p className={styles.p}>
          Suma la inversión inicial y tres años de costo anual. Con un
          mantenimiento del 15%, que es la referencia que usamos en la{" "}
          <IntLink href="/es/calculadora-vision-artificial">
            calculadora de costo de visión artificial
          </IntLink>
          , un proyecto de USD 25.000 termina en USD 36.250. Otro de USD 18.000
          con USD 800 mensuales de licencia llega a USD 46.800, aunque al
          principio parecía más barato.
        </p>
        <p className={styles.p}>
          Pon al lado lo que ahorras en esos mismos tres años. Si la diferencia es
          estrecha, pide partir por un solo punto de captura y deja el resto como
          opción con precio ya acordado.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cómo probar al proveedor con un piloto</h2>
        <p className={styles.p}>
          Los pilotos exitosos abundan y los sistemas funcionando son menos. Una{" "}
          <ExtLink href="https://doi.org/10.3390/s26030788">
            revisión de más de 50 estudios de inspección con visión en manufactura
          </ExtLink>
          , de enero de 2026, encontró precisiones que suelen pasar el 95%, y aun
          así el 77% de las implementaciones seguía en prototipo o piloto. Por eso
          la prueba tiene que medir más que el modelo:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>Separa una parte de tus imágenes y no se las muestres al proveedor hasta el final. Con esas se mide.</li>
          <li className={styles.li}>Incluye el turno de noche, el día de lluvia o el lente sucio.</li>
          <li className={styles.li}>Comprueba que el resultado llegue al sistema o a la persona que tiene que actuar.</li>
          <li className={styles.li}>Escribe de antemano qué cifra te hace seguir y cuál te hace parar.</li>
        </ul>
        <p className={styles.p}>
          Sobre videos grabados, un piloto toma de 2 a 4 semanas. Si te piden
          comprar todos los equipos antes de ver un resultado con tus imágenes,
          pide cambiar el orden.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué dejar escrito en el contrato</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <strong className={styles.strong}>Imágenes y modelo:</strong> son
            tuyos y te los entregan en un formato que otro equipo pueda usar.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Dependencia de una plataforma:</strong>{" "}
            qué pasa si el servicio de base se cierra. Amazon dejó de ofrecer su
            servicio de inspección visual, Lookout for Vision,{" "}
            <ExtLink href="https://aws.amazon.com/blogs/machine-learning/exploring-alternatives-and-seamlessly-migrating-data-from-amazon-lookout-for-vision/">
              el 31 de octubre de 2025
            </ExtLink>
            , y sus clientes tuvieron que buscar otra opción.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Reentrenamiento:</strong> quién
            ajusta el modelo cuando cambia el producto o la luz, en qué plazo y a
            qué precio.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Personas en la imagen:</strong> qué
            se guarda, por cuánto tiempo y quién lo ve. En Chile la Ley 21.719 de
            datos personales{" "}
            <ExtLink href="https://www.bcn.cl/leychile/navegar?idNorma=1230520">
              rige desde el 15 de octubre de 2027
            </ExtLink>
            , y un sistema que instales ahora va a seguir funcionando en esa
            fecha.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Dónde encajamos nosotros</h2>
        <p className={styles.p}>
          Robotipy es una consultora con operación en Chile y Argentina. Para
          aforos, filas y ocupación usamos{" "}
          <IntLink href="/es/analysis">YOAO</IntLink>, nuestra plataforma sobre
          video grabado, y desarrollamos a medida cuando el caso es propio de tu
          operación o el dato tiene que llegar a tus sistemas. Un ejemplo
          documentado es el{" "}
          <IntLink href="/blog/caso-exito-aforo-vehicular-municipio">
            aforo vehicular de un municipio
          </IntLink>
          . Si buscas cámaras inteligentes de una marca industrial con soporte del
          fabricante, te conviene su distribuidor.
        </p>
        <p className={styles.p}>
          El resto de los casos está en{" "}
          <IntLink href="/es/vision-artificial">visión artificial para empresas</IntLink>
          . Si lo tuyo es una línea de producción, sigue con{" "}
          <PostLink slug="vision-artificial-para-control-de-calidad">
            visión artificial para control de calidad
          </PostLink>
          .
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
