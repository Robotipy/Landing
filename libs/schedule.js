// Fecha de hoy en Chile (AAAA-MM-DD). La usan el blog y las páginas de
// servicio programadas para decidir qué está publicado.
// BLOG_TODAY=AAAA-MM-DD permite previsualizar en local otra fecha.
export const todayInChile = () =>
  process.env.BLOG_TODAY ||
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago" }).format(new Date());

// Páginas de servicio que se publican solas en su fecha, sin redeploy. Antes
// de esa fecha responden 404 y no salen en pages-sitemap.xml. Cada página
// declara `export const revalidate = 3600`, llama a `setRequestLocale(locale)` y
// responde `notFound()` si `isPageLive` es falso. Sin setRequestLocale la
// revalidación falla (DYNAMIC_SERVER_USAGE) y el 404 queda en caché.
// Si agregas una, súmala también a `exclude` en next-sitemap.config.js.
export const scheduledPages = [
  { path: "/desarrollo-software/chile", publishedAt: "2026-12-15" },
  { path: "/integracion-erp", publishedAt: "2026-12-22" },
  { path: "/lectura-de-patentes", publishedAt: "2026-12-24" },
  { path: "/automatizacion-de-procesos", publishedAt: "2026-12-31" },
  { path: "/implementar-ia-en-tu-empresa", publishedAt: "2027-01-04" },
  { path: "/desarrollo-software/argentina", publishedAt: "2027-01-05" },
];

export const isPageLive = (path, today = todayInChile()) => {
  const page = scheduledPages.find((p) => p.path === path);
  return !page || page.publishedAt <= today;
};

export const livePages = (today = todayInChile()) =>
  scheduledPages.filter((p) => p.publishedAt <= today);
