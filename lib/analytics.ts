/**
 * Safe wrapper around gtag for conversion events.
 *
 * `window.gtag` only exists after the visitor accepts cookies (see
 * components/analytics-provider.tsx), so everything here no-ops for visitors
 * who decline, and reported numbers undercount real ones.
 *
 * Do not name custom parameters `source`, `medium`, `campaign`, `term` or
 * `content`: GA4 can treat them as traffic-source data and re-attribute the
 * visit.
 */

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: GtagParams,
    ) => void;
  }
}

/**
 * Send a GA4 event, if and only if analytics is loaded and consented.
 * Returns true if the event was handed to gtag.
 */
export function trackEvent(name: string, params: GtagParams = {}): boolean {
  if (typeof window === "undefined") return false;
  if (typeof window.gtag !== "function") return false;

  try {
    window.gtag("event", name, params);
    return true;
  } catch {
    // Ad blockers, privacy extensions and flaky networks all end up here.
    // Silently ignore — a failed analytics call is never worth an error.
    return false;
  }
}

/**
 * A genuine enquiry: the server confirmed the contact form was sent. Do not
 * call this on button click, because submissions can fail.
 *
 * Google Ads import settings: Primarno, count "Ena", 30-day window.
 */
export function trackLeadSubmission(params: GtagParams = {}): boolean {
  return trackEvent("generate_lead", params);
}
