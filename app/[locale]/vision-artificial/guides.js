import { getArticlesByLocale } from "../blog/_assets/content";
import { isPageLive } from "@/libs/schedule";

// Guías de compra del blog. Las programadas aparecen el día que se publican.
const guides = [
  {
    slug: "camara-para-conteo-de-vehiculos",
    title: "Cámara para conteo de vehículos",
    description:
      "Autos y camiones que entran a un parque industrial, bodega o centro comercial: seis opciones, costos y cómo probar la precisión.",
  },
  {
    slug: "camaras-con-ia-para-restaurantes",
    title: "Cámaras con IA para restaurantes",
    description:
      "Entradas, filas y espera con las cámaras que ya tienes: qué se puede medir, cuánto cuesta y qué límites hay con el personal.",
  },
  {
    slug: "analisis-de-video-con-drones",
    title: "Análisis de video con drones e IA",
    description:
      "Aforos, giros en rotondas y estacionamientos desde una toma de dron: qué entrega, cuánto cuesta y qué permisos pide el vuelo.",
  },
  {
    slug: "control-de-estacionamiento-con-camaras",
    title: "Control de estacionamiento con visión artificial",
    description:
      "Barrera, patentes, sensor por plaza o video: qué mide cada opción, cuánto cuesta y cómo calcular la ocupación.",
  },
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

const platesPage = {
  href: "/lectura-de-patentes",
  title: "Sistema de lectura de patentes",
  description:
    "Sube el video de tu acceso y recibe cada patente con su hora. USD 7 por hora de video.",
};

export const liveVisionGuides = () => {
  const live = new Set(getArticlesByLocale("es").map((a) => a.slug));
  return [
    ...(isPageLive(platesPage.href) ? [platesPage] : []),
    ...guides
      .filter((g) => live.has(g.slug))
      .map(({ slug, ...g }) => ({ href: `/blog/${slug}`, ...g })),
  ];
};
