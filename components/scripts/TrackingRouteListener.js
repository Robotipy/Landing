"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { captureAttribution } from "@/libs/attribution";

// Next.js cambia de página sin recargar: el píxel de Meta solo registra el
// PageView de la primera carga. Este componente envía un PageView en cada
// cambio de ruta y guarda los parámetros de campaña (UTM, gclid, fbclid).
export default function TrackingRouteListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const first = useRef(true);

  useEffect(() => {
    captureAttribution();
    if (first.current) {
      // El PageView inicial lo envía el snippet del píxel.
      first.current = false;
      return;
    }
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [pathname, searchParams]);

  return null;
}
