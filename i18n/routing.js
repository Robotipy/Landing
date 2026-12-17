import { createElement } from "react";
import NextLink from "next/link";
import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["es", "en", "pt"],
  defaultLocale: "es",
  localePrefix: "always",
  localeDetection: true,
  // El hreflang sale de las etiquetas HTML (libs/seo.js). La cabecera Link
  // automática declaraba /en y /pt en páginas que solo existen en español.
  alternateLinks: false,
  localeCookie: {
    name: "NEXT_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
  },
});

export const localeNames = {
  es: "Español",
  en: "English",
  pt: "Português",
};

export const ogLocaleMap = {
  es: "es_ES",
  en: "en_US",
  pt: "pt_BR",
};

export const htmlLangMap = {
  es: "es-ES",
  en: "en-US",
  pt: "pt-BR",
};

const navigation = createNavigation(routing);
export const { redirect, usePathname, useRouter, getPathname } = navigation;

// El blog vive en /blog, sin prefijo de idioma. El Link de next-intl lo
// enlazaba como /es/blog/..., que responde con una redirección 308.
const isBlogHref = (href) =>
  typeof href === "string" && /^\/blog(?:[/?#]|$)/.test(href);

export const Link = ({ locale, ...props }) =>
  isBlogHref(props.href)
    ? createElement(NextLink, props)
    : createElement(navigation.Link, locale === undefined ? props : { ...props, locale });
