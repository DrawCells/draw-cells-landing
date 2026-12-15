export const FALLBACK_DOMAIN = "scillustrate.io";
const FALLBACK_APP_URL = `https://app.${FALLBACK_DOMAIN}`;
const BRAND = "scillustrate.";

/**
 * Returns "scillustrate.<tld>" from the hostname, dropping any subdomain
 * (www.scillustrate.co.uk -> scillustrate.co.uk), or null if the hostname
 * isn't a scillustrate domain.
 */
export function getRootDomain(hostname: string): string | null {
  const host = hostname.toLowerCase();
  const i = host.lastIndexOf(BRAND);
  // Must start a label: "scillustrate." at the start or right after a dot,
  // so e.g. "myscillustrate.com" doesn't match.
  if (i === -1 || (i > 0 && host[i - 1] !== ".")) return null;
  if (i + BRAND.length >= host.length) return null; // nothing after "scillustrate."
  return host.slice(i);
}

/**
 * Returns the root domain of the current page (beta.scillustrate.tech ->
 * scillustrate.tech). Falls back to scillustrate.io on localhost, other hosts,
 * or during SSR. To render it, use the useSiteDomain hook instead, which avoids
 * hydration mismatches.
 */
export function getSiteDomain(): string {
  if (typeof window === "undefined") return FALLBACK_DOMAIN;
  return getRootDomain(window.location.hostname) ?? FALLBACK_DOMAIN;
}

/**
 * Returns the app URL on the same domain as the current page:
 *   beta.scillustrate.tech  -> https://app.scillustrate.tech
 *   www.scillustrate.co.uk  -> https://app.scillustrate.co.uk
 * Falls back to app.scillustrate.io on localhost, other hosts, or during SSR.
 */
export function getAppUrl(): string {
  if (typeof window === "undefined") return FALLBACK_APP_URL;

  const { protocol, hostname } = window.location;
  const root = getRootDomain(hostname);
  return root ? `${protocol}//app.${root}` : FALLBACK_APP_URL;
}

export function openApp() {
  window.open(getAppUrl(), "_blank");
}
