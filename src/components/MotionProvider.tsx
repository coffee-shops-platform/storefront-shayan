"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Global Framer Motion config for page content.
 *
 * Desktop: full animations; visitors with prefers-reduced-motion get them
 * stripped ("user").
 * Mobile (< 1024px): scroll-reveal movement is disabled entirely ("always"
 * skips every transform animation) — sections simply fade in quickly, which
 * reads instantly on small screens instead of content sliding around.
 *
 * NOTE: functional overlays (CartDrawer/CartButton) are mounted OUTSIDE this
 * provider in layout.tsx so the cart keeps its slide-in on mobile.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <MotionConfig reducedMotion={isMobile ? "always" : "user"}>
      {children}
    </MotionConfig>
  );
}
