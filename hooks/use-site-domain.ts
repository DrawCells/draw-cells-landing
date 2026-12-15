import { useSyncExternalStore } from "react";
import { FALLBACK_DOMAIN, getSiteDomain } from "@/lib/app-url";

// The hostname can't change without a page load, so there's nothing to watch.
const subscribe = () => () => {};

/**
 * The domain the site is being viewed on (e.g. "scillustrate.tech"), for use in
 * rendered output. The static HTML is shared by all domains, so it contains the
 * fallback domain, which is swapped for the real one on hydration.
 */
export function useSiteDomain(): string {
  return useSyncExternalStore(subscribe, getSiteDomain, () => FALLBACK_DOMAIN);
}
