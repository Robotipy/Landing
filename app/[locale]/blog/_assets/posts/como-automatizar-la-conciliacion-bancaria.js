import Link from "next/link";
import { categories, categorySlugs } from "../categories.js";
import { authors, authorSlugs } from "../authors.js";
import { styles } from "../styles";
import thumbnail from "@/public/blog/como-automatizar-la-conciliacion-bancaria/header.jpeg";

const linkCls = "text-accent underline-offset-2 hover:underline";
const IntLink = ({ href, children }) => (
  <Link href={href} className={linkCls}>
    {children}
  </Link>
);

const faqs = [
  {
    q: "¿Se puede automatizar la conciliación bancaria si el banco no ofrece API?",
    a: "Sí. Un robot de RPA puede ingresar al portal de banca empresas con un usuario propio, descargar la cartola o el extracto de cada cuenta y cruzarlo con el ERP, igual que lo haría una persona. Este canal funciona con cualquier banco de Chile o de Argentina, pero exige mantenimiento, porque cada vez que el banco cambia el portal hay que ajustar el robot. Por eso conviene pasar a archivo, host-to-host o API cuando el banco lo permite.",
  },
  {
    q: "¿Un robot de conciliación bancaria puede trabajar con bancos que exigen token o clave dinámica?",
    a: "Sí, siempre que el acceso se acuerde con el banco y con el área de TI. El robot debe tener un usuario propio con permisos de solo consulta. Si el banco pide el segundo factor en cada ingreso, hay dos opciones: un canal sin inicio de sesión interactivo, como archivo, host-to-host, API o Interbanking, o un esquema semiatendido en el que una persona designada ingresa el código. Nunca se usa el token de un apoderado ni se desactiva el segundo factor.",
  },
  {
    q: "¿Interbanking sirve para automatizar la conciliación bancaria en Argentina?",
    a: "Sí. Según su sitio oficial, a octubre de 2026 Interbanking conecta a empresas con 58 bancos argentinos, y sus planes incluyen consulta de extractos, movimientos y saldos consolidados, con acceso a APIs en los planes superiores. Con eso se obtienen los movimientos de varios bancos por un solo canal. Finnegans también documenta una integración que trae a diario los movimientos desde Interbanking a su módulo de conciliación bancaria.",
  },
  {
    q: "¿Se puede integrar la conciliación de Getnet con el ERP en Argentina?",
    a: "Sí. El Getnet Portal permite programar el reporte de transacciones en Excel o CSV y descargar el resumen de liquidaciones en Excel. Un robot toma los dos archivos, cruza cada venta con la factura o el ticket del ERP, cruza cada liquidación con el depósito en el banco y registra por separado el arancel, el IVA del arancel y la retención de Ingresos Brutos.",
  },
  {
    q: "¿Un robot de conciliación bancaria contabiliza en el ERP sin revisión humana?",
    a: "Solo registra lo que calza con reglas acordadas de antemano. Marca como conciliados los movimientos que tienen un calce único por monto, referencia, fecha, RUT o CUIT, y contabiliza partidas repetitivas, como comisiones e impuestos bancarios, según reglas que aprueba contabilidad. Los movimientos ambiguos o sin contraparte quedan como excepción para que los revise una persona, con el motivo anotado y un registro de cada acción del robot.",
  },
  {
    q: "¿Qué software de conciliación bancaria hay en Chile?",
    a: "Tres opciones con conexión a bancos y al SII son Chipax, desde UF 2 más IVA al mes, Clay, desde UF 3 más IVA al mes, y Buk Finanzas, que se cotiza (precios publicados al 28 de diciembre de 2026). Sirven sobre todo si trabajas fuera de un ERP o con uno que ya integran. Si el resultado debe quedar contabilizado en un ERP que no alcanzan, o un banco no está en su lista, se evalúa un robot o una integración.",
  },
  {
    q: "¿Cuánto cuesta automatizar la conciliación bancaria con Robotipy?",
    a: "El desarrollo de un proyecto RPA en Robotipy cuesta en promedio USD 6.000 (2026) e incluye un mes de trabajo y la marcha blanca. La licencia de Rocketbot, de USD 2.640, solo se cobra si la empresa no tiene una propia, y el soporte mensual es opcional desde USD 300. En una conciliación, el precio depende de cuántos bancos participan, del canal que use cada uno y de la complejidad de las reglas de calce. El diagnóstico inicial no se cobra.",
  },
  {
    q: "¿El Sistema de Finanzas Abiertas de Chile reemplaza a un robot de conciliación bancaria?",
    a: "Por ahora no. La CMF publicó el 1 de junio de 2026 una modificación a la NCG 514 que posterga hasta julio de 2027 la entrada en vigor del Sistema de Finanzas Abiertas creado por la Ley Fintec, con una puesta en marcha gradual. Hasta entonces, los movimientos se obtienen por portal, archivo, host-to-host o API de cada banco. Cuando el sistema opere, podrá sumarse como otro canal para alimentar la misma conciliación.",
  },
];

const etapas = [
  {
    etapa: "1. Obtener movimientos",
    hace: "Descarga la cartola o el extracto de cada cuenta, o lo recibe por archivo o API.",
    falla: "Cambio en el portal, segundo factor, archivo vacío.",
    control:
      "Alerta si una cuenta activa trae cero movimientos. El saldo inicial debe igualar el saldo final del día anterior.",
  },
  {
    etapa: "2. Normalizar formatos",
    hace: "Lleva Excel, TXT, CSV o PDF a una estructura única: fecha, monto, cargo o abono, glosa, referencia y moneda.",
    falla: "El banco cambia columnas, separador decimal o formato de fecha.",
    control:
      "Validación de estructura. La suma de movimientos debe explicar la variación del saldo.",
  },
  {
    etapa: "3. Leer el ERP",
    hace: "Trae las partidas abiertas de bancos: pagos emitidos, cobros y depósitos.",
    falla: "Usuario sin permisos o período contable cerrado.",
    control: "Usuario dedicado con rol acotado y conteo de registros leídos.",
  },
  {
    etapa: "4. Calzar",
    hace: "Aplica reglas por monto, fecha, referencia y RUT o CUIT.",
    falla: "Calces falsos entre montos repetidos.",
    control: "Reglas en orden de exigencia. Solo se aceptan calces únicos.",
  },
  {
    etapa: "5. Separar excepciones",
    hace: "Deja lo que no calza en una planilla o bandeja, con el motivo.",
    falla: "Excepciones sin dueño que se acumulan.",
    control: "Responsable y plazo para cada tipo de excepción.",
  },
  {
    etapa: "6. Registrar en el ERP",
    hace: "Marca lo conciliado y contabiliza comisiones e impuestos según reglas acordadas.",
    falla: "Registros duplicados si el robot se vuelve a ejecutar.",
    control: "Identificador único por movimiento y registro de cada acción.",
  },
  {
    etapa: "7. Reportar",
    hace: "Resume por banco y cuenta: calzados, excepciones, saldo según banco y según libros.",
    falla: "Nadie revisa el reporte.",
    control: "Envío diario a responsables y monitoreo del robot.",
  },
];

const canales = [
  {
    canal: "Portal web de banca empresas",
    ventajas: "Funciona con cualquier banco y no requiere un proyecto con el banco.",
    requisitos:
      "Usuario dedicado, resolver el segundo factor y mantener el robot cuando cambia el portal.",
    cuando: "Bancos sin otro canal, o mientras se habilita uno mejor.",
  },
  {
    canal: "Archivo que envía el banco",
    ventajas: "Formato estable y sin inicio de sesión interactivo.",
    requisitos:
      "Que el banco ofrezca el envío programado para tu cuenta, y un buzón o carpeta controlada.",
    cuando: "Cuentas con movimiento diario en bancos que ya lo ofrecen.",
  },
  {
    canal: "Host-to-host",
    ventajas:
      "Conexión directa y cifrada (por ejemplo, SFTP) con archivos diarios de movimientos y extractos.",
    requisitos: "Contrato con el banco, proyecto con TI, llaves y certificados.",
    cuando: "Empresas grandes con alto volumen en pocos bancos principales.",
  },
  {
    canal: "API del banco",
    ventajas: "Datos estructurados y consultas varias veces al día.",
    requisitos:
      "Que el banco la publique, credenciales o contrato, y desarrollo de la integración.",
    cuando: "Banco principal con API disponible y necesidad de conciliar en el día.",
  },
  {
    canal: "Plataforma multibanco (Argentina)",
    ventajas: "Un solo acceso para muchos bancos, con extractos y movimientos consolidados.",
    requisitos: "Suscripción a un plan y, para integrar, acceso a sus APIs.",
    cuando: "Empresas argentinas que operan con varios bancos.",
  },
];

const ventas = [
  {
    medio: "Getnet (Argentina)",
    reporte:
      "Mis transacciones (venta por venta) y Resumen de liquidaciones, con bruto, costos, impuestos y neto.",
    formato:
      "Excel o PDF. El de transacciones se puede programar a diario, semanal o mensual en Excel o CSV.",
    clave: "Código de autorización, fecha y monto bruto.",
  },
  {
    medio: "Mercado Pago (Argentina)",
    reporte:
      "Reporte de liquidaciones, con monto bruto, comisión, impuestos y neto acreditado de cada operación.",
    formato: "CSV o Excel, desde el panel o por API.",
    clave: "ID de la operación y la referencia externa que envía tu sistema.",
  },
  {
    medio: "Transbank (Chile)",
    reporte: "Informes de ventas y de depósitos del portal de clientes.",
    formato: "Excel, CSV o PDF.",
    clave: "Fecha del abono, código de local y monto.",
  },
];

const softwareChile = [
  {
    nombre: "Chipax",
    precio: "Desde UF 2 más IVA al mes con pago anual (plan Emprende, 1 cuenta corriente)",
    conecta: "SII y bancos. Integraciones publicadas con Bsale, Buk y Talana, más una API",
    ojo: "Es un espejo del SII y del banco: lo que cambias en Chipax no vuelve a ellos",
  },
  {
    nombre: "Clay",
    precio: "Desde UF 3 más IVA al mes (plan Pyme)",
    conecta: "SII, 10 bancos chilenos, Mercado Pago y Transbank. No cobra extra por cada RUT",
    ojo: "Para llevar lo conciliado a tu ERP o a SAP se usa su API, con el consultor de tu ERP",
  },
  {
    nombre: "Buk Finanzas",
    precio: "No publica precio, se cotiza",
    conecta: "SII, 5 bancos y ERP como Softland, SAP Business One, NetSuite, Dynamics, Defontana y Odoo",
    ojo: "No reemplaza la contabilidad. Pide ver en la demo la integración con tu ERP",
  },
];

const ExtLink = ({ href, children }) => (
  <a href={href} className={linkCls} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const ui = {
  faqItem: "group rounded-xl border border-white/10 bg-white/5 mb-3 overflow-hidden",
  faqQ:
    "cursor-pointer list-none flex justify-between items-center px-5 py-4 text-white font-bold text-base [&::-webkit-details-marker]:hidden",
  faqA: "px-5 pb-5 text-white/80 text-[15px] leading-relaxed",
  table: "w-full border-collapse my-7 text-[15px] rounded-xl overflow-hidden",
  th: "bg-primary text-white text-left text-[13px] font-semibold px-4 py-3 border-b border-white/10",
  td: "px-4 py-3 border-b border-white/10 text-white/90 align-top",
};

const slug = "como-automatizar-la-conciliacion-bancaria";

export const post = {
  slug,
  locale: "es",
  title: "Cómo automatizar la conciliación bancaria en Chile y Argentina",
  description:
    "Software de conciliación (Chipax, Clay, Buk) o un robot: precios, cuándo sirve cada uno y cómo cruzar cartolas y ventas de Getnet o Transbank con tu ERP.",
  keywords: [
    "automatizar conciliación bancaria",
    "conciliación bancaria automática Chile",
    "conciliación bancaria Argentina Interbanking",
    "robot de conciliación bancaria",
    "automatizar cartolas bancarias",
    "RPA conciliación bancaria ERP",
    "conciliación de tarjetas Getnet ERP",
    "software de conciliación bancaria Chile",
  ],
  categories: [
    categories.find((category) => category.slug === categorySlugs.fintech),
    categories.find((category) => category.slug === categorySlugs.tutoriales),
  ],
  author: authors.find((author) => author.slug === authorSlugs.DaniloToro),
  publishedAt: "2026-10-09",
  updatedAt: "2026-12-28",
  image: {
    src: thumbnail,
    urlRelative: "/blog/como-automatizar-la-conciliacion-bancaria/header.jpeg",
    alt: "Robot de conciliación bancaria que cruza cartolas de bancos de Chile y Argentina con el ERP",
  },
  faq: faqs,
  cta: {
    titulo: "¿Tu conciliación depende de varios portales bancarios y de un token?",
    texto:
      "Cuéntanos cuántos bancos, cuentas y movimientos manejas, y te decimos qué canal conviene para cada banco y si el robot se paga.",
    botonLabel: "Evaluar mi conciliación",
    botonUrl: "/es/contact-us?servicio=automatizacion&origen=blog-conciliacion",
    linkLabel: "Cuánto cuesta automatizar un proceso",
    linkUrl: "/blog/cuanto-cuesta-automatizar-un-proceso",
  },
  content: (
    <>
      <section className="space-y-4">
        <p className={styles.p}>
          Para automatizar la conciliación bancaria, un robot descarga los
          movimientos de cada banco, los cruza con los registros del ERP y deja
          para revisión humana solo las partidas que no calzan. Funciona con
          bancos de Chile y de Argentina aunque el banco no ofrezca API, porque
          el robot entra al mismo portal que usa tu equipo. En un grupo
          agropecuario argentino, un solo robot conectado a 3 bancos y al ERP
          Finnegans redujo la conciliación multibanco de horas a minutos.
        </p>
        <p className={styles.p}>
          En Robotipy hemos automatizado procesos sobre portales y cartolas de
          bancos de Chile y de Argentina, y sobre ERP como SAP, Defontana y
          Finnegans, dentro de nuestro servicio de{" "}
          <IntLink href="/es/rpa">automatización con RPA</IntLink>. De esos
          proyectos salen los criterios que usamos para elegir el canal de cada
          banco, manejar el token sin debilitar la seguridad y decidir cuándo
          recomendamos no automatizar.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          ¿Qué es la conciliación bancaria y por qué se atrasa?
        </h2>
        <p className={styles.p}>
          La conciliación bancaria es el control que compara cada movimiento de
          la cartola (en Chile) o del extracto (en Argentina) con lo registrado
          en la contabilidad, y explica cada diferencia. Su resultado es un saldo
          según banco y un saldo según libros que cuadran, con las partidas
          pendientes identificadas.
        </p>
        <p className={styles.p}>
          Los motivos del atraso suelen repetirse. Cada banco tiene su portal,
          su formato de descarga y su manera de describir una transferencia, así
          que con cinco o seis cuentas solo juntar los archivos toma una mañana.
          Luego hay que resolver los movimientos difíciles de calzar, como
          depósitos sin referencia, pagos de clientes que agrupan varias
          facturas o comisiones e impuestos que nadie registró. El token, además,
          suele estar en manos del tesorero, y la descarga depende de que esa
          persona esté disponible.
        </p>
        <p className={styles.p}>
          El efecto se nota en el cierre. Si concilias una vez al mes, los
          errores aparecen semanas después de ocurridos y cuesta más rastrearlos.
          Mientras tanto, la gerencia trabaja con una posición de caja menos
          confiable de lo que parece.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          ¿Qué hace un robot de conciliación bancaria, paso a paso?
        </h2>
        <p className={styles.p}>
          Un robot de conciliación bancaria trabaja en siete etapas seguidas.
          Obtiene los movimientos, los normaliza, lee el ERP, aplica reglas de
          calce, separa excepciones, registra lo conciliado y reporta. La tabla
          muestra qué puede fallar en cada etapa y cómo se controla.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Etapa</th>
                <th className={ui.th}>Qué hace el robot</th>
                <th className={ui.th}>Qué puede fallar</th>
                <th className={ui.th}>Cómo se controla</th>
              </tr>
            </thead>
            <tbody>
              {etapas.map((e) => (
                <tr key={e.etapa}>
                  <td className={`${ui.td} font-semibold text-white`}>
                    {e.etapa}
                  </td>
                  <td className={ui.td}>{e.hace}</td>
                  <td className={ui.td}>{e.falla}</td>
                  <td className={ui.td}>{e.control}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          La calidad del robot depende sobre todo de la etapa de calce, donde
          las reglas se aplican de la más exigente a la más laxa. Primero se
          busca monto exacto más referencia, que puede ser el número de
          documento, de cheque o de operación. Después, monto más RUT o CUIT del
          pagador cuando el banco lo informa, y al final, monto más fecha dentro
          de una tolerancia acordada. Si un movimiento calza con dos partidas
          posibles, el robot no elige ninguna y lo deja como excepción. Un calce
          falso queda como conciliado y nadie lo vuelve a mirar, por eso hace
          más daño que una excepción.
        </p>
        <p className={styles.p}>
          El calce por referencia mejora mucho cuando los pagos salen del ERP
          con el número de documento en la glosa. Por eso conviene
          diseñar la conciliación junto con{" "}
          <IntLink href="/blog/como-automatizar-cuentas-por-pagar-y-carga-de-facturas">
            la automatización de cuentas por pagar y carga de facturas
          </IntLink>
          . La escritura en SAP, Defontana o Finnegans sigue las reglas de
          cualquier integración, que detallamos en{" "}
          <IntLink href="/blog/como-integrar-rpa-con-tu-erp-sap-finnegans-y-otros">
            cómo integrar RPA con tu ERP
          </IntLink>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          ¿De qué formas puede un robot obtener los movimientos de cada banco?
        </h2>
        <p className={styles.p}>
          Existen cinco canales. El robot puede descargar desde el portal web,
          recibir el archivo que envía el banco, usar una conexión host-to-host
          o la API del banco y, en Argentina, conectarse a una plataforma
          multibanco como Interbanking. En la mayoría de los proyectos se
          combinan dos o más, según lo que ofrezca cada banco para tu tipo de
          cuenta.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Canal</th>
                <th className={ui.th}>Ventajas</th>
                <th className={ui.th}>Requisitos</th>
                <th className={ui.th}>Cuándo conviene</th>
              </tr>
            </thead>
            <tbody>
              {canales.map((c) => (
                <tr key={c.canal}>
                  <td className={`${ui.td} font-semibold text-white`}>
                    {c.canal}
                  </td>
                  <td className={ui.td}>{c.ventajas}</td>
                  <td className={ui.td}>{c.requisitos}</td>
                  <td className={ui.td}>{c.cuando}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          Hay canales oficiales en ambos países. En Chile, Scotiabank publica en
          su portal para desarrolladores una API de saldos y movimientos de cuenta
          corriente, que el propio banco presenta como apoyo a la conciliación
          bancaria. En Argentina, Interbanking indica en su sitio, a octubre de
          2026, que conecta a empresas con 58 bancos del país, y sus planes
          incluyen consulta de extractos, movimientos y saldos consolidados, con
          acceso a APIs en los planes superiores.
        </p>
        <p className={styles.p}>
          El portal web sigue siendo el canal más usado porque no exige nada del
          banco, aunque cada vez que el banco rediseña la pantalla de ingreso el
          robot se detiene. Conviene usarlo para empezar y migrar a archivo o API
          cuando el banco lo permita.
        </p>
      </section>

      <section className="space-y-3" id="conciliacion-de-tarjetas">
        <h2 className={styles.h2}>
          ¿Cómo se concilian las ventas con tarjeta y QR (Getnet, Mercado Pago,
          Transbank) con el ERP?
        </h2>
        <p className={styles.p}>
          Con un cruce de tres puntas: la venta en el ERP, la liquidación del
          procesador de pagos y el depósito en el banco. El banco solo muestra un
          abono neto que agrupa muchas ventas, así que calzar cartola contra
          facturas no alcanza. El reporte de liquidaciones es el que explica cómo
          se llega de las ventas brutas a ese abono.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Medio de pago</th>
                <th className={ui.th}>Qué reporte usar</th>
                <th className={ui.th}>Formato</th>
                <th className={ui.th}>Dato para calzar</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map((v) => (
                <tr key={v.medio}>
                  <td className={`${ui.td} font-semibold text-white`}>
                    {v.medio}
                  </td>
                  <td className={ui.td}>{v.reporte}</td>
                  <td className={ui.td}>{v.formato}</td>
                  <td className={ui.td}>{v.clave}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          Los formatos salen de la ayuda oficial de{" "}
          <ExtLink href="https://www.getnet.net/ar/ayuda/getnet-portal/conciliaciones-de-ventas">
            Getnet
          </ExtLink>
          ,{" "}
          <ExtLink href="https://www.mercadopago.com.ar/developers/es/docs/reports/released-money/generate">
            Mercado Pago
          </ExtLink>{" "}
          y{" "}
          <ExtLink href="https://ayuda.transbank.cl/revisar-depositos-transbank">
            Transbank
          </ExtLink>
          , consultada en diciembre de 2026.
        </p>
        <p className={styles.p}>
          El robot hace dos calces. Primero empareja cada venta del ERP con su
          transacción, y deja como excepción las ventas sin cobro y los cobros sin
          factura. Después suma las transacciones de cada liquidación, resta
          costos e impuestos y compara el resultado con el depósito del banco. Si
          el neto cuadra, registra la comisión y los impuestos en sus cuentas y
          cierra las facturas.
        </p>
        <p className={styles.p}>
          En Argentina conviene revisar las reglas de impuestos. La{" "}
          <ExtLink href="https://biblioteca.afip.gob.ar/dcp/REAG01005554_2024_08_20">
            Resolución General 5554/2024
          </ExtLink>{" "}
          eliminó las retenciones de IVA y Ganancias sobre cobros electrónicos
          desde el 1 de septiembre de 2024, mientras que Ingresos Brutos sigue
          apareciendo en las liquidaciones. Una planilla anterior a esa fecha
          puede estar buscando descuentos que ya no existen. Ojo también con los
          pagos QR con dinero en cuenta, porque Getnet los muestra en una sección
          distinta a la de tarjetas y es fácil dejarlos fuera.
        </p>
        <p className={styles.p}>
          Si vendes por un solo medio y en pocas sucursales, prueba antes con el
          conector de tu ERP o con un conciliador de tarjetas estándar. El robot
          tiene sentido cuando hay varios procesadores, muchas sucursales o un ERP
          sin conector.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          ¿Cómo se resuelven los tokens y claves dinámicas sin saltarse la
          seguridad?
        </h2>
        <p className={styles.p}>
          El segundo factor se resuelve con un acceso propio para el robot,
          acordado con el banco y con TI, y nunca con el token de una persona.
          Desconfía de un proveedor que te proponga saltarse el token.
        </p>
        <p className={styles.p}>
          En banca empresas, un administrador de la empresa crea los usuarios y
          les asigna productos y permisos. Lo primero es crear un usuario
          dedicado al robot con permisos de solo consulta, que le permitan ver
          cartolas y movimientos sin poder pagar, transferir ni firmar. Si esas
          credenciales se filtraran, el daño posible quedaría limitado a la
          lectura.
        </p>
        <p className={styles.p}>
          Después hay que preguntarle al banco si ese perfil exige el segundo
          factor en cada ingreso o solo al autorizar operaciones. Si lo pide en
          cada ingreso, se puede cambiar a un canal sin inicio de sesión
          interactivo, como archivo, host-to-host, API o Interbanking. Otra
          opción es dejar el robot semiatendido, de modo que una persona
          designada ingrese el código cuando el robot lo solicita. También se
          puede usar el mecanismo que el banco autorice formalmente para ese
          usuario.
        </p>
        <p className={styles.p}>
          Nunca se debe usar el usuario de un apoderado, copiar la semilla de un
          token, guardar claves en una planilla ni pedir que desactiven el
          segundo factor. Las credenciales del robot se guardan en un almacén
          cifrado y se rotan con la misma política que las de cualquier usuario.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>¿Qué cambia entre Chile y Argentina?</h2>
        <p className={styles.p}>
          El robot funciona igual en los dos países. Lo que cambia es el canal
          para obtener los movimientos, el identificador tributario y el tipo de
          partidas que hay que calzar.
        </p>
        <p className={styles.p}>
          En Chile se concilia sobre la cartola y el identificador es el RUT. La
          consolidación se resuelve banco por banco, con portal, archivo o API
          según lo que ofrezca cada uno. Algunos ERP locales ya importan
          cartolas. Según su centro de ayuda, Defontana acepta el archivo TXT
          descargado de Santander, Banco de Chile y BancoEstado, más un formato
          genérico para el resto. En finanzas abiertas, la CMF publicó el 1 de
          junio de 2026 una modificación a la NCG 514 que posterga hasta julio de
          2027 la entrada en vigor del Sistema de Finanzas Abiertas, así que
          todavía no sirve como canal para una conciliación que necesitas hoy.
        </p>
        <p className={styles.p}>
          En Argentina se concilia sobre el extracto y el identificador es el
          CUIT. Interbanking concentra en un solo acceso las cuentas de muchos
          bancos, y Finnegans documenta una integración que trae a diario
          movimientos y saldos desde Interbanking a su módulo de conciliación
          bancaria. También hay muchos débitos pequeños, porque los bancos actúan
          como agentes de percepción del impuesto sobre los créditos y débitos
          (Ley 25.413). Conviene agrupar esas líneas, junto con comisiones y
          otras percepciones, mediante reglas, por ejemplo en un asiento por día
          y por cuenta.
        </p>
        <p className={styles.p}>
          En los dos países, las cuentas en dólares se calzan en la moneda de la
          cuenta y la diferencia de cambio se registra aparte.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          ¿Qué resultados ha tenido Robotipy al automatizar cartolas y
          conciliaciones?
        </h2>
        <p className={styles.p}>
          Tenemos dos casos publicados, uno en cada país, y ambos se
          construyeron en Rocketbot.
        </p>
        <p className={styles.p}>
          En Argentina, un grupo agropecuario con operaciones en varias
          provincias conciliaba a mano contra el ERP Finnegans las cuentas que
          sus entidades tienen en distintos bancos, entre ellos Banco Córdoba y
          Banco Galicia. El robot entra a los portales, extrae los movimientos, los
          cruza con Finnegans y genera un reporte de discrepancias. Se ejecuta a
          diario de forma programada. Hoy la conciliación multibanco toma minutos
          en lugar de horas, y el grupo tiene una visión consolidada de su
          posición financiera. El detalle está en el{" "}
          <IntLink href="/blog/caso-exito-conciliacion-bancaria-agropecuario">
            caso de conciliación multibanco con Finnegans
          </IntLink>
          .
        </p>
        <p className={styles.p}>
          En Chile, una empresa vitivinícola y frutícola exportadora dedicaba
          horas diarias a descargar, formatear y cargar cartolas de varias
          cuentas y monedas. Ahora el robot las descarga de los portales, les
          aplica el formato que pide el sistema contable y las carga sin
          intervención humana. No fue necesario modificar ninguna plataforma, y
          el proceso diario bajó de horas a minutos, como cuenta el{" "}
          <IntLink href="/blog/caso-exito-cartolas-factoring-vitivinicola">
            caso de cartolas y factoring en viticultura
          </IntLink>
          .
        </p>
      </section>

      <section className="space-y-3" id="software-de-conciliacion-chile">
        <h2 className={styles.h2}>
          ¿Software de conciliación bancaria o un robot? Opciones en Chile
        </h2>
        <p className={styles.p}>
          Si llevas las finanzas fuera de un ERP o tu ERP es uno que estos
          productos ya integran, parte por un software por suscripción. Cuesta
          una fracción de un proyecto y se activa sin desarrollo. El robot
          conviene cuando el asiento tiene que quedar escrito en un ERP que el
          software no alcanza, cuando un banco no está en su lista o cuando el
          calce depende de reglas propias de tu negocio.
        </p>
        <div className="overflow-x-auto">
          <table className={ui.table}>
            <thead>
              <tr>
                <th className={ui.th}>Software</th>
                <th className={ui.th}>Precio publicado</th>
                <th className={ui.th}>Con qué se conecta</th>
                <th className={ui.th}>Qué revisar</th>
              </tr>
            </thead>
            <tbody>
              {softwareChile.map((o) => (
                <tr key={o.nombre}>
                  <td className={`${ui.td} font-semibold text-white`}>
                    {o.nombre}
                  </td>
                  <td className={ui.td}>{o.precio}</td>
                  <td className={ui.td}>{o.conecta}</td>
                  <td className={ui.td}>{o.ojo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.p}>
          Los datos salen de los sitios de{" "}
          <ExtLink href="https://www.chipax.com/precios">Chipax</ExtLink>,{" "}
          <ExtLink href="https://www.clay.cl/precios">Clay</ExtLink> y{" "}
          <ExtLink href="https://www.buk.cl/precios">Buk</ExtLink>, revisados el
          28 de diciembre de 2026. Robotipy no vende ninguno de los tres.
          Confirma los bancos y el precio con cada proveedor, porque cambian.
        </p>
        <h3 className={styles.h3}>
          Si facturas por proyecto y te llegan depósitos sin identificar
        </h3>
        <p className={styles.p}>
          Es lo habitual en consultoras y empresas de servicios: el cliente paga
          un avance, junta dos facturas en una transferencia o deposita desde
          otro RUT. Antes de elegir un producto, pide que te muestren tres cosas
          con tus propias cartolas: si propone el calce por RUT y monto contra
          las facturas emitidas en el SII, si acepta un depósito que paga varias
          facturas o una parte de una, y si puedes guardar el centro de costo o
          el proyecto. El último punto decide si el cierre queda listo o si
          alguien tiene que rehacerlo en una planilla.
        </p>
        <p className={styles.p}>
          Ningún producto adivina un depósito sin referencia. Pedir el número de
          factura en la glosa de la transferencia reduce más pendientes que
          cambiar de herramienta.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={styles.h2}>
          ¿Cuándo no conviene automatizar la conciliación bancaria?
        </h2>
        <p className={styles.p}>
          No conviene cuando el volumen es bajo o cuando tu ERP ya resuelve la
          conciliación con el banco. Con una o dos cuentas y pocas decenas de
          movimientos al mes, una persona concilia en menos tiempo del que toma
          mantener un robot, y el proyecto no se paga.
        </p>
        <p className={styles.p}>
          Antes de cotizar, revisa lo que ya tienes. Finnegans permite conciliar
          de forma automática importando un Excel con fecha e importe. Defontana
          tiene una opción de conciliación automática que parea cartola y
          contabilidad. SAP Business One ofrece conciliación manual, automática
          y semiautomática, además de un módulo de procesamiento de extractos.
          Si tu cuello de botella era solo cargar el archivo, puede bastar con
          configurar bien esa función o con un robot mucho más pequeño que solo
          descargue e importe.
        </p>
        <p className={styles.p}>
          Tampoco conviene si el problema está antes del banco. Cuando la mayoría
          de los cobros llega sin referencia, el robot genera tantas excepciones
          como las que hoy revisa tu equipo, y lo primero es ordenar cómo te
          pagan los clientes.
        </p>
        <p className={styles.p}>
          Como referencia, el desarrollo de un proyecto RPA en Robotipy cuesta en
          promedio USD 6.000, con un mes de trabajo y la marcha blanca
          incluidos. La licencia de Rocketbot (USD 2.640) solo se cobra si no
          tienes una, y el soporte mensual es opcional desde USD 300. El detalle
          está en{" "}
          <IntLink href="/blog/cuanto-cuesta-automatizar-un-proceso">
            cuánto cuesta automatizar un proceso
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
