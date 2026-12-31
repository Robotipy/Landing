import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import thumbnail from "@/public/blog/vision-artificial-para-control-de-calidad/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);

const faqs = [
  {
    q: "¿Cuánto cuesta un sistema de visión artificial para control de calidad?",
    a: "Como referencia, entre USD 18.000 y USD 41.500 para un punto de inspección con una cámara: cámara industrial de USD 1.800 a 4.000, equipo de procesamiento de USD 1.200 a 2.500 y desarrollo del modelo de USD 15.000 a 35.000. Súmale un mantenimiento anual cercano al 15%. Son rangos de mercado, y el valor final depende de la línea y de la precisión que necesites.",
  },
  {
    q: "¿Sirven las cámaras de seguridad para revisar productos?",
    a: "Casi nunca. Un defecto suele ser pequeño y la línea se mueve rápido, así que hace falta una cámara industrial con su lente y luz controlada. Las cámaras de seguridad sí sirven para contar personas o vehículos y para medir filas.",
  },
  {
    q: "¿La visión artificial reemplaza al inspector de calidad?",
    a: "Cambia su trabajo. El sistema revisa todas las unidades con el mismo criterio y separa las dudosas, y el inspector decide sobre esas y corrige la causa. En los primeros meses esa revisión humana también sirve para ajustar el modelo.",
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

const revisiones = [
  ["Presencia o ausencia", "Tapa, etiqueta, sello o unidad que falta en la caja", "Baja"],
  ["Etiqueta y envase", "Etiqueta torcida, fecha ilegible, envase abollado", "Baja a media"],
  ["Color, tamaño y forma", "Calibre de fruta, madurez, piezas fuera de medida", "Media"],
  ["Defectos de superficie", "Rayas, manchas, grietas o golpes", "Media a alta"],
  ["Defectos que una persona no distingue en una foto", "Fallas internas o diferencias que se notan solo al tacto", "No es un caso para cámara común"],
];

const costos = [
  ["Cámara industrial y lente", "USD 1.800 a 4.000 por punto", "Tamaño del defecto y velocidad de la línea"],
  ["Equipo de procesamiento en planta", "USD 1.200 a 2.500 cada 4 cámaras", "Cuántas cámaras trabajan a la vez"],
  ["Desarrollo y entrenamiento del modelo", "USD 15.000 a 35.000", "Cantidad de defectos y precisión exigida"],
  ["Mantenimiento anual", "Cerca de 15% de la inversión", "Cambios de producto, envase o iluminación"],
];

const slug = "vision-artificial-para-control-de-calidad";

export const post = {
  slug,
  locale: "es",
  title: "Visión artificial para control de calidad: cuánto cuesta y cuándo le conviene a tu planta",
  description:
    "Guía para gerentes de planta y calidad: qué defectos revisa una cámara con IA, cuánto cuesta por punto de inspección, cómo probarla con un piloto y cuándo no conviene.",
  keywords: [
    "visión artificial para control de calidad",
    "sistema de visión artificial para control de calidad",
    "inspección visual automática",
    "control de calidad con ia",
    "visión artificial industrial costo",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.visionArtificial),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-02",
  image: {
    src: thumbnail,
    urlRelative: "/blog/vision-artificial-para-control-de-calidad/header.jpeg",
    alt: "Ilustración de una línea de envasado: la cámara marca una botella sin tapa entre botellas correctas",
  },
  faq: faqs,
  cta: {
    titulo: "¿Se puede revisar tu producto con una cámara?",
    texto:
      "Envíanos fotos de unidades buenas y con defecto. Te decimos si el caso es viable, qué cámara pide y en qué rango de costo cae.",
    botonLabel: "Agenda una reunión",
    botonUrl: "/es/contact-us?servicio=videoanalisis&origen=blog-control-calidad&additionalInfo=Me+interesa+control+de+calidad+con+visi%C3%B3n+artificial.",
    linkLabel: "Calculadora de costo de visión artificial",
    linkUrl: "/es/calculadora-vision-artificial",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Un sistema de visión artificial para control de calidad revisa cada
          unidad que pasa por la línea con una cámara y separa las que tienen
          defectos. Conviene cuando el defecto se ve en una foto, el volumen es
          alto y cada falla que llega al cliente te cuesta plata. Un punto de
          inspección con una cámara parte cerca de USD 18.000.
        </p>
        <p className={styles.p}>
          Esta guía es para quien tiene que decidir la compra: gerentes de
          planta, de calidad o de operaciones. No hace falta saber de modelos de
          IA para evaluar una propuesta, pero sí saber qué preguntar.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué puede revisar una cámara con IA</h2>
        <p className={styles.p}>
          La regla práctica es simple: si un inspector con experiencia distingue
          el defecto mirando una foto, es probable que el sistema también pueda.
        </p>
        <Tabla head={["Qué revisa", "Ejemplos", "Dificultad"]} rows={revisiones} />
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuánto cuesta</h2>
        <p className={styles.p}>
          Estos son los rangos referenciales de mercado que usamos en nuestra{" "}
          <IntLink href="/es/calculadora-vision-artificial">
            calculadora de costo de visión artificial
          </IntLink>
          , donde puedes poner tus turnos, sueldos y reclamos para ver en cuánto
          tiempo se paga.
        </p>
        <Tabla head={["Componente", "Rango", "Qué lo mueve"]} rows={costos} />
        <p className={styles.p}>
          Cada cámara adicional en la misma línea cuesta bastante menos que la
          primera, porque el modelo ya existe. Lo caro es sumar defectos nuevos o
          exigir un nivel de error muy bajo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Los dos errores que tienes que medir</h2>
        <p className={styles.p}>
          Un proveedor te va a hablar de precisión. Pide el dato separado en dos,
          porque cada error te cuesta distinto:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <strong className={styles.strong}>Defectos que se escapan:</strong>{" "}
            unidades malas que el sistema deja pasar. Terminan en reclamos y
            devoluciones.
          </li>
          <li className={styles.li}>
            <strong className={styles.strong}>Rechazos falsos:</strong> unidades
            buenas que el sistema aparta. Terminan en merma o en gente revisando
            de nuevo.
          </li>
        </ul>
        <p className={styles.p}>
          Un 95% de precisión suena bien, pero en una línea de 20.000 unidades al
          día deja 1.000 clasificaciones equivocadas. Antes de firmar, acuerda
          cuántas de cada tipo aceptas y compáralo con lo que hoy se le pasa a tu
          inspección manual.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Por qué muchos proyectos se quedan en piloto</h2>
        <p className={styles.p}>
          Una{" "}
          <a
            href="https://doi.org/10.3390/s26030788"
            className={linkCls}
            target="_blank"
            rel="noopener noreferrer"
          >
            revisión de 51 estudios de inspección con visión y robots
          </a>{" "}
          publicada en la revista Sensors en enero de 2026 encontró que el 77% de
          las implementaciones seguía en prototipo o piloto, y solo el 23% había
          llegado a operar en planta. Que un modelo funcione en la prueba no
          asegura que resista el turno de noche.
        </p>
        <p className={styles.p}>
          Para quedar en el otro grupo, el piloto tiene que parecerse a la
          operación real:
        </p>
        <ol className={styles.ol}>
          <li className={styles.li}>Usa imágenes de tu línea, con su luz, su polvo y su velocidad, en más de un turno.</li>
          <li className={styles.li}>Junta ejemplos de cada defecto. Los más graves suelen ser los menos frecuentes, así que empieza a guardarlos hoy.</li>
          <li className={styles.li}>Compara contra dos inspectores, no contra uno. A veces ni ellos coinciden, y ahí falta un criterio antes que una cámara.</li>
          <li className={styles.li}>Define qué pasa con la unidad rechazada: quién la saca, dónde queda y qué registro llega a tu sistema.</li>
          <li className={styles.li}>Escribe antes de partir el resultado que te haría seguir y el que te haría parar.</li>
        </ol>
        <p className={styles.p}>
          Un piloto sobre imágenes grabadas toma de 2 a 4 semanas. La instalación
          en planta, con integración y marcha blanca, suele tomar de 2 a 4 meses.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Cuándo no conviene</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>Produces pocas unidades, o muchos productos distintos en lotes cortos.</li>
          <li className={styles.li}>El defecto aparece una o dos veces al año y no tienes fotos de él.</li>
          <li className={styles.li}>Basta un sensor. Para saber si hay o no una tapa, uno simple puede costar una fracción.</li>
          <li className={styles.li}>El problema está en la máquina. Detectar mejor un envase mal sellado no arregla la selladora.</li>
        </ul>
        <p className={styles.p}>
          Si el ahorro anual no supera el mantenimiento, es mejor dejarlo. La
          calculadora te avisa cuando ocurre.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>Qué preguntarle a un proveedor</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>¿Cuántos defectos se escapan y cuántos rechazos falsos hubo con imágenes de mi línea?</li>
          <li className={styles.li}>¿Qué pasa cuando cambio el envase? ¿Quién reentrena, en cuánto tiempo y a qué costo?</li>
          <li className={styles.li}>¿El sistema sigue funcionando si se corta internet?</li>
          <li className={styles.li}>¿Las imágenes y el modelo entrenado quedan en mi empresa?</li>
          <li className={styles.li}>¿Cómo llega el resultado al ERP o al sistema de producción?</li>
        </ul>
        <p className={styles.p}>
          Si lo que necesitas es contar vehículos o personas, medir filas o
          revisar el uso de casco, el proyecto es más simple y suele aprovechar
          las cámaras que ya tienes. Está explicado en{" "}
          <IntLink href="/es/vision-artificial">visión artificial para empresas</IntLink>{" "}
          y en{" "}
          <IntLink href="/blog/camaras-con-inteligencia-artificial">
            si conviene comprar cámaras nuevas o usar las actuales
          </IntLink>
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
