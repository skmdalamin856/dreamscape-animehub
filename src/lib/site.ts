/** Canonical public origin used for SEO metadata. */
export const SITE_URL = "https://aanimeverse.lovable.app";

export function canonical(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}