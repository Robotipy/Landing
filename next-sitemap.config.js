const locales = ["es", "en", "pt"];
const defaultLocale = "es";
const siteUrl = process.env.SITE_URL || "https://www.robotipy.com";

// El blog (posts, categorias y autores) no va en este sitemap estatico: lo
// sirve app/blog-sitemap.xml/route.js, que se regenera cada hora y respeta las
// fechas de publicacion programadas. Aqui solo se enlaza desde el indice.
const blogSitemapUrl = `${siteUrl}/blog-sitemap.xml`;
// Las páginas de servicio programadas (libs/schedule.js) tampoco van aquí: las
// lista app/pages-sitemap.xml/route.js cuando llega su fecha.
const pagesSitemapUrl = `${siteUrl}/pages-sitemap.xml`;

// Paginas que solo existen en espanol: el middleware redirige sus variantes
// /en y /pt a /es, asi que no se declaran alternativas de idioma.
const esOnlyPrefixes = [
  "/ai-info",
  "/automation",
  "/calculadora-vision-artificial",
  "/casos-exito",
  "/chatbot",
  "/evaluador-automatizacion",
  "/industries",
  "/portafolio",
  "/preguntas-frecuentes",
  "/privacy-policy",
  "/rpa-administrado",
  "/services",
  "/success-cases",
  "/tos",
];

// Paginas con slug distinto en ingles (ruta en espanol: ruta en ingles). Se
// publican las dos versiones con hreflang entre ellas; portugues redirige a
// espanol desde middleware.js.
const translatedPages = {
  "/vision-artificial": "/computer-vision",
  "/calculadora-aforo-vehicular": "/traffic-count-cost-calculator",
};
// Paginas que solo existen en ingles: el middleware redirige /es y /pt a /en.
const enOnlyPages = ["/how-to-do-a-traffic-count"];

const translatedFromEn =Object.fromEntries(
  Object.entries(translatedPages).map(([es, en]) => [en, es])
);

const isEsOnly = (pathWithoutLocale) =>
  esOnlyPrefixes.some(
    (prefix) => pathWithoutLocale === prefix || pathWithoutLocale.startsWith(`${prefix}/`)
  );

module.exports = {
  siteUrl,
  generateRobotsTxt: false,
  autoLastmod: false,
  exclude: [
    "/twitter-image.*",
    "/opengraph-image.*",
    "/icon.*",
    "/robots.txt",
    "/sitemap.xml",
    "/sitemap-*.xml",
    "/llms.txt",
    "/blog-sitemap.xml",
    "/pages-sitemap.xml",
    // Páginas programadas: las publica pages-sitemap.xml en su fecha.
    "/*/desarrollo-software/chile",
    "/*/desarrollo-software/argentina",
    "/*/integracion-erp",
    "/*/automatizacion-de-procesos",
    "/*/lectura-de-patentes",
    "/*/implementar-ia-en-tu-empresa",
    "/api/*",
    // Propuestas de rediseño: noindex y fuera del sitemap.
    "/*/home-*",
    // Postulaciones: noindex.
    "/*/trabaja-con-nosotros",
    // Las versiones en ingles con slug propio no existen en /es ni /pt.
    "/es/computer-vision",
    "/es/traffic-count-cost-calculator",
    "/es/how-to-do-a-traffic-count",
    // El blog vive en /blog sin prefijo de idioma y tiene su propio sitemap.
    "/*/blog",
    "/*/blog/*",
  ],
  robotsTxtOptions: {
    additionalSitemaps: [blogSitemapUrl, pagesSitemapUrl],
  },
  transform: async (config, p) => {
    const localeMatch = p.match(/^\/([a-z]{2})(\/|$)/);
    const pathLocale = localeMatch ? localeMatch[1] : null;
    const pathAfterLocale = pathLocale ? p.replace(`/${pathLocale}`, "") || "/" : p;
    if (pathLocale === "en" && enOnlyPages.includes(pathAfterLocale)) {
      return { loc: p, changefreq: config.changefreq, priority: config.priority };
    }
    const esPath =
      pathLocale === "en"
        ? translatedFromEn[pathAfterLocale]
        : pathLocale === defaultLocale && translatedPages[pathAfterLocale]
          ? pathAfterLocale
          : null;
    if (esPath) {
      return {
        loc: p,
        changefreq: config.changefreq,
        priority: config.priority,
        alternateRefs: [
          { href: `${config.siteUrl}/es${esPath}`, hreflang: "es" },
          { href: `${config.siteUrl}/en${translatedPages[esPath]}`, hreflang: "en" },
        ].map((ref) => ({ ...ref, hrefIsAbsolute: true })),
      };
    }
    if (pathLocale && pathLocale !== defaultLocale) {
      return null;
    }
    const pathWithoutLocale = pathLocale ? p.replace(`/${pathLocale}`, "") || "/" : p;
    const suffix = pathWithoutLocale === "/" ? "" : pathWithoutLocale;
    const alternateLocales = isEsOnly(pathWithoutLocale) ? [] : locales;
    return {
      loc: p,
      changefreq: config.changefreq,
      priority: config.priority,
      alternateRefs: alternateLocales.map((l) => ({
        href: `${config.siteUrl}/${l}${suffix}`,
        hreflang: l,
        // next-sitemap por defecto concatena `loc` al final de `href`. Como
        // aqui ya construimos la URL completa, lo deshabilitamos.
        hrefIsAbsolute: true,
      })),
    };
  },
};
