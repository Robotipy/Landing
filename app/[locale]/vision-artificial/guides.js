import { getArticlesByLocale } from "../blog/_assets/content";

// Guías de compra del blog. Las programadas aparecen el día que se publican.
const guides = [
  {
    slug: "como-elegir-empresa-de-vision-artificial",
    title: "Cómo elegir una empresa de visión artificial",
    description:
      "Qué tipo de proveedor pide tu caso, qué debe traer la propuesta y cómo comparar el costo a tres años.",
  },
  {
    slug: "vision-artificial-para-control-de-calidad",
    title: "Visión artificial para control de calidad",
    description:
      "Qué defectos revisa una cámara con IA, cuánto cuesta por punto de inspección y cuándo no conviene.",
  },
];

export const liveVisionGuides = () => {
  const live = new Set(getArticlesByLocale("es").map((a) => a.slug));
  return guides
    .filter((g) => live.has(g.slug))
    .map(({ slug, ...g }) => ({ href: `/blog/${slug}`, ...g }));
};
