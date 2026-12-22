import { Suspense } from "react";
import NextLink from "next/link";
import { Link } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ButtonMain from "@/components/ButtonMain";

// Plantilla de las páginas de servicio de software por intención y país
// (desarrollo-software/chile, desarrollo-software/argentina, integracion-erp,
// automatizacion-de-procesos, lectura-de-patentes) y de agentes de IA (chatbot).
// Las FAQ y el JSON-LD salen del mismo array `faqs`.
const linkCls = "text-accent hover:underline";

// El blog vive en /blog sin prefijo de idioma: con el Link de next-intl el
// enlace saldría a /es/blog y pasaría por una redirección.
export const PageLink = ({ href, children }) => {
  const Component = href.startsWith("/blog") ? NextLink : Link;
  return (
    <Component href={href} className={linkCls}>
      {children}
    </Component>
  );
};

const SoftwareServicePage = ({
  breadcrumb,
  kicker,
  title,
  intro,
  sections,
  casos,
  casosNote,
  faqs,
  ctaTitle,
  ctaText,
  jsonLd,
  primaryCta = { href: "/contact-us", text: "Cotizar mi proyecto" },
  ctaButton = { href: "/contact-us", text: "Agendar diagnóstico" },
  secondaryLink = { href: "/desarrollo-software", text: "Ver cómo trabajamos" },
}) => (
  <>
    <Suspense>
      <Header />
    </Suspense>

    <main id="main-content" className="bg-[#00182B] text-white">
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-10 md:pt-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
          {breadcrumb.map((item, i) => (
            <span key={item.name}>
              {i > 0 && <span className="px-2">/</span>}
              {item.href ? (
                <Link href={item.href} className="hover:text-white">
                  {item.name}
                </Link>
              ) : (
                <span className="text-white/80">{item.name}</span>
              )}
            </span>
          ))}
        </nav>

        {kicker && (
          <div className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            {kicker}
          </div>
        )}
        <h1 className="mb-6 font-display text-[clamp(30px,4.5vw,46px)] font-extrabold leading-[1.08] tracking-[-0.02em]">
          {title}
        </h1>
        <div className="max-w-3xl space-y-4 text-[18px] leading-[1.7] text-white/85">
          {intro}
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <ButtonMain link={primaryCta.href} text={primaryCta.text} type="primary" rounded noblank />
          <Link
            href={secondaryLink.href}
            className="text-[15px] font-semibold text-accent underline-offset-4 hover:underline"
          >
            {secondaryLink.text}
          </Link>
        </div>
      </section>

      {sections.map((s) => (
        <section key={s.h2} className="mx-auto max-w-5xl px-6 py-10">
          <h2 className="mb-4 font-display text-2xl font-extrabold tracking-tight lg:text-3xl">
            {s.h2}
          </h2>
          <div className="max-w-3xl space-y-4 text-[17px] leading-[1.7] text-white/80">
            {s.body}
          </div>
        </section>
      ))}

      {casos?.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 py-10">
          <h2 className="mb-8 font-display text-2xl font-extrabold tracking-tight lg:text-3xl">
            Proyectos reales
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {casos.map((c) => (
              <div
                key={c.rubro}
                className="rounded-2xl border border-white/[0.07] bg-secondary p-6"
              >
                <h3 className="mb-2 font-display text-[18px] font-bold text-white">
                  {c.rubro}
                </h3>
                <p className="text-[15px] leading-[1.6] text-white/75">{c.detalle}</p>
              </div>
            ))}
          </div>
          {casosNote && <p className="mt-5 text-[13px] text-white/50">{casosNote}</p>}
        </section>
      )}

      <section className="mx-auto max-w-5xl px-6 py-10">
        <div className="mx-auto max-w-[760px] rounded-2xl border border-accent/30 bg-[#2D3648] px-8 py-10 text-center">
          <h2 className="mb-3 font-display text-[26px] font-extrabold leading-[1.15] tracking-tight md:text-[30px]">
            {ctaTitle}
          </h2>
          <p className="mx-auto mb-7 max-w-[540px] text-[16px] leading-[1.6] text-white/80">
            {ctaText}
          </p>
          <ButtonMain link={ctaButton.href} text={ctaButton.text} type="primary" rounded noblank />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-10 pb-20">
        <h2 className="mb-8 font-display text-2xl font-extrabold tracking-tight lg:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mx-auto max-w-3xl">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="group mb-3 overflow-hidden rounded-xl border border-white/10 bg-white/5"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-bold text-white [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <span className="ml-4 flex-shrink-0 text-2xl font-light text-accent">+</span>
              </summary>
              <div className="px-5 pb-5 text-[15px] leading-relaxed text-white/80">{f.a}</div>
            </details>
          ))}
        </div>
      </section>
    </main>

    <Footer />

    {jsonLd.map((block, idx) => (
      <script
        key={idx}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
      />
    ))}
  </>
);

export const buildServiceJsonLd = ({ siteOrigin, path, name, serviceType, area, description, crumbs, faqs }) => {
  const pageUrl = `${siteOrigin}/es${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      serviceType,
      provider: { "@type": "Organization", name: "Robotipy", url: siteOrigin },
      areaServed: area.map((c) => ({ "@type": "Country", name: c })),
      description,
      url: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.href ? `${siteOrigin}/es${c.href === "/" ? "" : c.href}` : pageUrl,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
};

export default SoftwareServicePage;
