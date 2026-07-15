"use client";

import { useCallback, useState } from "react";

interface SmoothImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Classes for the wrapper that hosts the shimmer (size/radius live here). */
  wrapperClassName?: string;
}

/**
 * SmoothImage – plain <img> (tenant URLs need no remotePatterns allowlist)
 * with a shimmer placeholder while it loads and a fade-in when it arrives.
 * Keeps slow product photos from popping in raw.
 */
export function SmoothImage({
  wrapperClassName = "",
  className = "",
  alt = "",
  ...img
}: SmoothImageProps) {
  const [loaded, setLoaded] = useState(false);

  /* Cached images can finish before hydration — onLoad never fires then,
     so the mount ref checks .complete as well. */
  const ref = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete) setLoaded(true);
  }, []);

  return (
    <span className={`relative block overflow-hidden ${wrapperClassName}`}>
      {!loaded && <span aria-hidden className="absolute inset-0 skeleton" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        {...img}
        alt={alt}
        loading={img.loading ?? "lazy"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}
