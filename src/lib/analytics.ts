import type { PostHog } from "posthog-js";

/* Visitor statistics with PostHog. Without a project token (NEXT_PUBLIC_POSTHOG_TOKEN)
   nothing loads and nothing is sent.

   The settings below are what the privacy policy describes: no cookies or browser
   storage, no recordings, servers in the EU. If you change them, update
   src/content/legal.ts too, and add a cookie banner if cookies are turned on. */
const token = process.env.NEXT_PUBLIC_POSTHOG_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

// PostHog's own respect_dnt setting does nothing in cookieless mode, so check here
const optedOut = () =>
  navigator.doNotTrack === "1" ||
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

let client: Promise<PostHog | null> | undefined;

export function startAnalytics() {
  if (!token || optedOut()) return;
  client ??= import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(token, {
        api_host: host,
        defaults: "2026-08-30",
        cookieless_mode: "always",
        person_profiles: "never",
        disable_session_recording: true,
        disable_surveys: true,
        capture_heatmaps: false,
        capture_performance: false,
        capture_exceptions: false,
      });
      return posthog;
    })
    // Statistics must never get in the way of the site
    .catch(() => null);
}

type Event = "audit_requested" | "audit_request_failed";

/* Never pass names, emails, phone numbers or message text here */
export function track(event: Event, details?: { language: string }) {
  client?.then((posthog) => posthog?.capture(event, details));
}
