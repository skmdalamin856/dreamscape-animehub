import { useState } from "react";
import fallbackPoster from "@/assets/poster-1.jpg";

type SmartImageProps = {
  src?: string | undefined;
  alt: string;
  /** Tailwind aspect utility, e.g. "aspect-[2/3]" or "aspect-video". */
  aspect?: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
};

/**
 * Image with a loading skeleton, lazy loading, fixed aspect ratio and a
 * graceful fallback when the remote poster fails to load.
 */
export function SmartImage({
  src,
  alt,
  aspect = "aspect-[2/3]",
  className = "",
  imgClassName = "",
  width,
  height,
  priority = false,
  sizes,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const resolved = !src || errored ? fallbackPoster : src;

  return (
    <div className={`relative overflow-hidden bg-muted ${aspect} ${className}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-muted" aria-hidden />}
      <img
        src={resolved}
        alt={alt}
        {...(width ? { width } : {})}
        {...(height ? { height } : {})}
        {...(sizes ? { sizes } : {})}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setErrored(true);
          setLoaded(true);
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}