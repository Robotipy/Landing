import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import PostLink from "../components/PostLink";
import thumbnail from "@/public/blog/como-elegir-una-consultora-de-software/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);

const faqs = [
  {
    q: "¿Qué diferencia hay entre una consultora de software y una empresa de desarrollo de software?",
    a: "En la práctica los dos nombres se usan para lo mismo. La diferencia que importa está en el trabajo: una consultora debería ayudarte a definir qué construir antes de cotizar, mientras que un proveedor que solo programa espera que llegues con los requisitos listos. Pregunta cómo es su etapa de descubrimiento y sabrás en qué grupo está.",
  },
  {
    q: "¿Cuántas propuestas conviene pedir antes de elegir?",
    a: "Tres suele ser suficiente. Con menos no tienes contra qué comparar y con más el proceso se alarga sin aportar información nueva. Entrega a todas el mismo documento con tu necesidad, para que las respuestas se puedan comparar punto por punto.",
  },
  {
    q: "¿Quién debe quedarse con el código fuente de un software a medida?",
    a: "Tu empresa. El contrato debe decir que el código fuente y la propiedad intelectual son del cliente, y el repositorio debería estar a nombre de tu empresa desde el primer sprint. Si la consultora se reserva el código o lo entrega solo al final, quedas atado a ella para cualquier cambio.",
  },
  {
    q: "¿El descubrimiento inicial se paga?",
    a: "Depende de la consultora. Algunas lo cobran como un proyecto aparte y otras lo hacen sin costo. Lo importante es qué entrega: debería terminar con un presupuesto detallado y un plan de sprints que puedas usar aunque decidas no seguir con ese proveedor. En Robotipy el descubrimiento es gratuito.",
  },
  {
    q: "¿Conviene elegir una consultora local o una de otro país?",
    a: "Para la mayoría de los proyectos, el país pesa menos que el huso horario y el conocimiento de tus sistemas. Una consultora que ya trabajó con el ERP que usas, o con la facturación electrónica de tu país, ahorra semanas de aprendizaje. Si el sistema es crítico, confirma también quién responde cuando algo falla fuera de horario.",
  },
];

const criterios = [
  {
    criterio: "Casos parecidos verificables",
    peso: "20%",
    pregunta: "¿Puedo hablar con un cliente que tenga un sistema suyo en producción?",
  },
  {
    criterio: "Equipo que hará el trabajo",
    peso: "15%",
    pregunta: "¿Quiénes son, qué experiencia tienen y cuánto tiempo dedican al proyecto?",
  },
  {
    criterio: "Método y entregas",
    peso: "15%",
    pregunta: "¿Cada cuánto veo software funcionando y quién lo aprueba?",
  },
  {
    criterio: "Código y propiedad intelectual",
    peso: "15%",
    pregunta: "¿El contrato deja el código y la propiedad intelectual a nombre de mi empresa?",
  },
  {
    criterio: "Integraciones con mis sistemas",
    peso: "15%",
    pregunta: "¿Ya integraron mi ERP u otros sistemas parecidos? ¿Cómo lo harían?",
  },
  {
    criterio: "Claridad de la cotización",
    peso: "10%",
    pregunta: "¿El precio está desglosado por módulo o sprint, con supuestos explícitos?",
  },
  {
    criterio: "Soporte posterior",
    peso: "10%",
    pregunta: "¿Qué cubre la garantía y cómo se contrata el soporte después?",
  },
];

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
  table: "w-full border-collapse my-7 text-[15px] rounded-xl overflow-hidden",
  th: "bg-primary text-white text-left text-[13px] font-semibold px-4 py-3 border-b border-white/10",
  td: "px-4 py-3 border-b border-white/10 text-white/90 align-top",
  toc: "rounded-xl border border-white/10 border-l-4 border-l-accent bg-white/5 p-6 my-8",
  tocTitle: "text-xs uppercase tracking-widest font-bold text-accent mb-3",
  tocList: "list-decimal pl-5 space-y-1.5 text-white/90 text-[15px]",
};

const slug = "como-elegir-una-consultora-de-software";

export const post = {
  slug,
  locale: "es",
  title: "Consultora de software: cómo elegirla en Chile y Argentina",
  description:
    "Cómo elegir una consultora o empresa de desarrollo de software en Chile o Argentina: qué preguntar, señales de alerta y una tabla para comparar propuestas.",
  keywords: [
    "consultoras de software",
    "consultora de software chile",
    "empresa de desarrollo de software",
    "cómo elegir una empresa de desarrollo de software",
    "desarrollo de software a medida",
    "consultora de software argentina",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2027-01-07",
  updatedAt: "2027-01-07",
  image: {
    src: thumbnail,
    urlRelative: "/blog/como-elegir-una-consultora-de-software/header.jpeg",
    alt: "Cómo elegir una consultora de software en Chile y Argentina",
  },
  faq: faqs,
  cta: {
    titulo: "¿Estás comparando consultoras para un proyecto de software?",
    texto:
      "Cuéntanos qué necesitas. Hacemos el descubrimiento sin costo y te entregamos un presupuesto detallado y un plan de sprints que puedes comparar con cualquier otra propuesta.",
    botonLabel: "Conversar mi proyecto",
    botonUrl: "/es/contact-us",
    linkLabel: "Desarrollo de software a medida",
    linkUrl: "/es/desarrollo-software",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Si buscas consultoras de software en Chile o Argentina vas a
          encontrar decenas de sitios muy parecidos. Todos hablan de
          metodologías ágiles, todos muestran logos de clientes y todos
          prometen entregar a tiempo.
        </p>
        <p className={styles.p}>
          Las diferencias reales aparecen cuando haces preguntas concretas.
          Quién programa, qué recibes cada dos semanas, de quién es el código y
          qué pasa después de la entrega. Esta guía reúne esas preguntas, las
          señales de alerta y una tabla con puntaje para comparar propuestas
          con el mismo criterio.
        </p>
      </section>

      <nav className={ui.toc} aria-label="Tabla de contenidos">
        <div className={ui.tocTitle}>En este artículo</div>
        <ol className={ui.tocList}>
          <li><a href="#antes-de-buscar" className="link link-hover">Qué definir antes de buscar</a></li>
          <li><a href="#casos" className="link link-hover">Casos parecidos que puedas verificar</a></li>
          <li><a href="#equipo" className="link link-hover">Quién va a hacer el trabajo</a></li>
          <li><a href="#metodologia" className="link link-hover">Metodología y entregas por sprint</a></li>
          <li><a href="#codigo" className="link link-hover">Dueño del código y propiedad intelectual</a></li>
          <li><a href="#integraciones" className="link link-hover">Integraciones con tus sistemas</a></li>
          <li><a href="#cotizacion" className="link link-hover">Cómo cotizan</a></li>
          <li><a href="#soporte" className="link link-hover">Soporte después de la entrega</a></li>
          <li><a href="#alertas" className="link link-hover">Señales de alerta</a></li>
          <li><a href="#tabla" className="link link-hover">Tabla de evaluación con puntaje</a></li>
          <li><a href="#comparar" className="link link-hover">Cómo comparar propuestas</a></li>
          <li><a href="#robotipy" className="link link-hover">Cómo respondemos estas preguntas en Robotipy</a></li>
          <li><a href="#faq" className="link link-hover">Preguntas frecuentes</a></li>
        </ol>
      </nav>

      <section id="antes-de-buscar" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>1. Qué definir antes de buscar</h2>
        <p className={styles.p}>
          Antes de contactar a nadie, escribe en una página qué problema quieres
          resolver, quiénes van a usar el sistema y con qué otros sistemas tiene
          que conversar. No hace falta un documento técnico. Basta con que
          cualquier persona de tu empresa lo entienda.
        </p>
        <p className={styles.p}>
          Esa página cumple dos funciones. Te obliga a ordenar la necesidad, y
          te permite enviar exactamente la misma información a cada consultora.
          Sin eso, cada una cotiza un proyecto distinto y las propuestas no se
          pueden comparar.
        </p>
        <p className={styles.p}>
          Pregúntate también si de verdad necesitas un desarrollo. A veces un
          SaaS o un robot de RPA resuelven el problema más rápido. Lo analizamos
          en{" "}
          <IntLink href="/blog/software-a-medida-o-saas">
            software a medida o SaaS
          </IntLink>{" "}
          y en{" "}
          <IntLink href="/blog/rpa-vs-desarrollo-a-medida">
            RPA vs desarrollo a medida
          </IntLink>
          .
        </p>
      </section>

      <section id="casos" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>2. Casos parecidos que puedas verificar</h2>
        <p className={styles.p}>
          Un logo en la página de clientes dice poco. Pide dos o tres proyectos
          parecidos al tuyo, por industria o por tipo de sistema, y pregunta qué
          problema resolvían, cuánto duraron y si siguen en uso.
        </p>
        <p className={styles.p}>
          Después pide hablar con uno de esos clientes. Por confidencialidad
          algunas empresas no publican nombres, y es razonable. Lo que no es
          razonable es que nadie esté dispuesto a atender una llamada de
          referencia. Si la consultora tiene sistemas funcionando, encontrar un
          cliente que hable bien de ella no debería costarle.
        </p>
      </section>

      <section id="equipo" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>3. Quién va a hacer el trabajo</h2>
        <p className={styles.p}>
          En muchas consultoras la persona que vende no es la que programa.
          Pregunta por nombre quién será el líder técnico, quiénes forman el
          equipo y qué porcentaje de su tiempo dedican a tu proyecto.
        </p>
        <p className={styles.p}>
          Pide también que te expliquen qué pasa si alguien sale del equipo a
          mitad de camino. Una respuesta sólida incluye documentación al día y
          al menos dos personas que conocen cada parte del sistema. Y confirma
          si hay subcontratistas: no es un problema en sí, pero tienes derecho a
          saberlo.
        </p>
      </section>

      <section id="metodologia" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>4. Metodología y entregas por sprint</h2>
        <p className={styles.p}>
          Casi todas dicen trabajar con metodologías ágiles. La forma de
          comprobarlo es preguntar qué vas a ver al final de cada sprint. La
          respuesta correcta es software funcionando en un ambiente de pruebas,
          con una demo y una lista de lo que quedó listo y lo que no.
        </p>
        <p className={styles.p}>
          Pregunta además quién prioriza el trabajo de cada sprint, cómo se
          manejan los cambios de alcance y en qué momento se hacen las pruebas.
          Si las pruebas y el QA aparecen recién al final del proyecto, los
          problemas también van a aparecer al final, cuando corregirlos cuesta
          más.
        </p>
      </section>

      <section id="codigo" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>5. Dueño del código y propiedad intelectual</h2>
        <p className={styles.p}>
          Es el punto que más se pasa por alto y el que más caro sale después.
          El contrato debe decir que el código fuente y la propiedad intelectual
          del sistema quedan a nombre de tu empresa.
        </p>
        <p className={styles.p}>
          Pide que el repositorio esté en una cuenta de tu empresa desde el
          primer sprint, con acceso para alguien de tu equipo. Pregunta también
          por las credenciales de la nube, los dominios y las cuentas de
          servicios externos. Si todo eso queda a nombre de la consultora,
          cambiar de proveedor se vuelve un trámite largo.
        </p>
        <p className={styles.p}>
          Revisa si el sistema usa componentes propios de la consultora que
          tengan licencia aparte. Si los usa, el contrato debe decir qué puedes
          hacer con ellos si terminas la relación.
        </p>
      </section>

      <section id="integraciones" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>6. Integraciones con tus sistemas</h2>
        <p className={styles.p}>
          Un software a medida casi nunca vive solo. Tiene que leer o escribir
          en tu ERP, en el CRM, en la facturación electrónica o en sistemas de
          terceros. Ahí se concentra buena parte del riesgo técnico de un
          proyecto.
        </p>
        <p className={styles.p}>
          Pregunta si la consultora ya integró los sistemas que usas y cómo lo
          haría en tu caso: por API, por base de datos, por archivos o con un
          robot cuando no hay otra vía. Una buena respuesta menciona qué
          información necesitan de tu lado y qué pasa cuando el otro sistema no
          responde. En{" "}
          <IntLink href="/blog/como-integrar-tu-erp-por-api">
            cómo integrar tu ERP por API
          </IntLink>{" "}
          explicamos qué conviene revisar antes de empezar.
        </p>
      </section>

      <section id="cotizacion" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>7. Cómo cotizan</h2>
        <p className={styles.p}>
          Desconfía de un precio cerrado enviado después de una reunión de media
          hora. Para cotizar bien, la consultora necesita entender los flujos,
          los usuarios y las integraciones, y eso toma un descubrimiento.
        </p>
        <p className={styles.p}>
          Una cotización útil está desglosada por módulos o por sprints, dice
          cuántas personas trabajan y por cuánto tiempo, y deja escritos los
          supuestos. Por ejemplo, que el ERP tiene API o que la migración parte
          de datos limpios. Si un supuesto falla, sabes de antemano cómo cambia
          el precio. Revisamos los factores que mueven el costo en{" "}
          <PostLink slug="cuanto-cuesta-un-software-a-medida">
            cuánto cuesta un software a medida
          </PostLink>
          .
        </p>
      </section>

      <section id="soporte" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>8. Soporte después de la entrega</h2>
        <p className={styles.p}>
          Todo sistema necesita ajustes después de salir a producción. Pregunta
          qué cubre la garantía y por cuánto tiempo, cómo se reportan los
          errores y en qué plazo responden.
        </p>
        <p className={styles.p}>
          Separa dos cosas que a veces vienen mezcladas. El soporte corrige lo
          que no funciona como se acordó. La evolución agrega funciones nuevas.
          Cada una debería tener su propia forma de cobro, para que no termines
          pagando como mejora lo que era un error.
        </p>
      </section>

      <section id="alertas" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>9. Señales de alerta</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Precio cerrado sin haber preguntado por tus procesos, usuarios ni
            sistemas.
          </li>
          <li className={styles.li}>
            El contrato no menciona la propiedad del código, o la deja en manos
            de la consultora.
          </li>
          <li className={styles.li}>
            No hay entregas intermedias: vas a ver el sistema recién al final.
          </li>
          <li className={styles.li}>
            No pueden darte ningún cliente de referencia.
          </li>
          <li className={styles.li}>
            Te dicen que sí a todo en la primera reunión, sin plantear riesgos
            ni alternativas.
          </li>
          <li className={styles.li}>
            Las integraciones aparecen como una línea sin detalle, o no
            aparecen.
          </li>
          <li className={styles.li}>
            Exigen exclusividad o multas altas por terminar el contrato antes
            de tiempo.
          </li>
        </ul>
      </section>

      <section id="tabla" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>10. Tabla de evaluación con puntaje</h2>
        <p className={styles.p}>
          Califica cada propuesta de 1 a 5 en cada criterio y multiplica por el
          peso. Los pesos son una sugerencia: si tu proyecto depende mucho de
          un ERP, sube el de integraciones. Lo importante es fijarlos antes de
          leer las propuestas, para que el precio no influya en el resto de la
          evaluación.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Criterio</th>
                <th className={ui.th}>Peso sugerido</th>
                <th className={ui.th}>Pregunta para validarlo</th>
              </tr>
            </thead>
            <tbody>
              {criterios.map((c, i) => (
                <tr key={i}>
                  <td className={`${ui.td} font-semibold text-white`}>{c.criterio}</td>
                  <td className={`${ui.td} whitespace-nowrap`}>{c.peso}</td>
                  <td className={ui.td}>{c.pregunta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          El puntaje máximo es 5. Una propuesta que saca 2 o menos en código y
          propiedad intelectual debería quedar fuera aunque tenga el mejor
          promedio, porque ese punto es difícil de arreglar después de firmar.
        </p>
      </section>

      <section id="comparar" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>11. Cómo comparar propuestas</h2>
        <p className={styles.p}>
          Pon las propuestas una al lado de la otra y revisa primero el alcance.
          Muchas veces la más barata deja fuera la migración de datos, una
          integración o el QA. Pide que cada una indique de forma explícita qué
          incluye y qué no.
        </p>
        <p className={styles.p}>
          Compara después el equipo y el plazo. Si dos consultoras proponen el
          mismo alcance y una lo hace con la mitad de personas en la mitad del
          tiempo, pregunta cómo. Puede que tenga más experiencia en ese tipo de
          sistema, o puede que haya subestimado el trabajo.
        </p>
        <p className={styles.p}>
          Por último, mira el costo total a dos o tres años, con hosting,
          soporte y evolución. El precio de desarrollo es solo una parte. Si
          estás comparando proveedores de automatización en vez de desarrollo,
          los criterios cambian un poco y los revisamos en{" "}
          <IntLink href="/blog/como-elegir-un-partner-de-rpa-en-latam">
            cómo elegir un partner de RPA en LatAm
          </IntLink>
          .
        </p>
      </section>

      <section id="robotipy" className="space-y-3 scroll-mt-24">
        <h2 className={styles.h2}>12. Cómo respondemos estas preguntas en Robotipy</h2>
        <p className={styles.p}>
          Llevamos más de 80 proyectos de software y automatización en Chile y
          Argentina, y somos Platinum Partner de Rocketbot. Así contestamos las
          preguntas de esta guía:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Casos parecidos: hicimos una intranet y extranet en Odoo 18 para una
            empresa industrial argentina, con facturación, logística,
            integración con ARCA y migración de SQL a PostgreSQL. También un
            sistema de IA que clasifica vehículos en videos de tránsito para una
            consultora de ingeniería vial en Chile, y la integración de HubSpot
            con SAP para un holding industrial y hotelero chileno.
          </li>
          <li className={styles.li}>
            Método: descubrimiento gratuito, diseño UX/UI, desarrollo ágil por
            sprints, pruebas y QA, despliegue y soporte.
          </li>
          <li className={styles.li}>
            Cotización: el descubrimiento termina con un presupuesto detallado
            y un plan de sprints.
          </li>
          <li className={styles.li}>
            Código: el código fuente y la propiedad intelectual quedan a nombre
            del cliente.
          </li>
          <li className={styles.li}>
            Tecnología: React y Next.js, Node.js, Python (Django o FastAPI),
            PostgreSQL o MongoDB, React Native para apps móviles, y AWS o Google
            Cloud.
          </li>
        </ul>
        <p className={styles.p}>
          Puedes ver el detalle en nuestra página de{" "}
          <IntLink href="/es/desarrollo-software">desarrollo de software</IntLink>,
          con versiones para{" "}
          <IntLink href="/es/desarrollo-software/chile">Chile</IntLink> y{" "}
          <IntLink href="/es/desarrollo-software/argentina">Argentina</IntLink>.
          Si estás comparando propuestas,{" "}
          <IntLink href="/es/contact-us?servicio=software&origen=blog-como-elegir-una-consultora-de-software">escríbenos</IntLink> y te enviamos la
          nuestra para que la pongas en la misma tabla que las demás.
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
