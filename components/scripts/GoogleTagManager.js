"use client";

import Script from "next/script";

export default function GoogleTagManager() {
  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-BL178EBQYH" strategy="lazyOnload" />
      <Script id="google-gtag" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-BL178EBQYH');
          // Google Ads (cuenta Robotipy 408-961-7901): conversión del formulario de contacto
          gtag('config', 'AW-18581299087');
        `}
      </Script>
    </>
  );
} 