import ContactUsContent from "./_components/ContactUsContent";

// Página dinámica: lee los parámetros en el servidor y entrega el contenido
// completo en el HTML (antes solo salía "Loading..." para Google).
export default async function ClientInfoPage({ searchParams }) {
  const query = await searchParams;
  return <ContactUsContent query={query} />;
}
