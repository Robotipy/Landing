import { categorySlugs } from "./categories.js";

// Servicio que se preselecciona en /contact-us según el tema del post. Sin
// `servicio`, la página muestra primero el selector "¿Qué te interesa?" y el
// visitante, que viene de leer sobre un tema, tiene que volver a elegirlo.
export const contactService = ({ slug, categories = [] }) => {
  const has = (categorySlug) =>
    categories.some((category) => category?.slug === categorySlug);
  if (has(categorySlugs.visionArtificial)) return "videoanalisis";
  if (/agentes?-de-ia|chatbot/.test(slug)) return "chatbot";
  if (/software|erp-por-api/.test(slug)) return "software";
  if (has(categorySlugs.capacitacion)) return "capacitacion";
  return "automatizacion";
};

// Los artículos están en español: enlazan a /es directo. Sin el prefijo, la
// página se abre en el idioma del navegador y pasa por una redirección.
export const contactHref = (article) =>
  `/es/contact-us?${new URLSearchParams({
    servicio: contactService(article),
    origen: `blog-${article.slug}`,
  })}`;

// Completa los enlaces a contacto sin parámetros del CTA de cierre. Los posts
// que ya definen su servicio y origen quedan igual.
export const withContactParams = (cta, article) => {
  const fix = (url) => (url === "/es/contact-us" ? contactHref(article) : url);
  return { ...cta, botonUrl: fix(cta.botonUrl), linkUrl: fix(cta.linkUrl) };
};

// El botón flotante usa el mismo destino que el CTA de cierre si ese ya lleva a
// contacto, y si no, el que corresponde al tema.
export const stickyContactHref = (article) =>
  article.cta?.botonUrl?.startsWith("/es/contact-us?")
    ? article.cta.botonUrl
    : contactHref(article);
