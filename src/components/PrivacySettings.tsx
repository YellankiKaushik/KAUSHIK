import { useRef, useSyncExternalStore } from "react";
import { analyticsConfigured, getAnalyticsConsent, setAnalyticsConsent, subscribeAnalytics } from "@/utils/analytics";

export default function PrivacySettings() {
  const dialog = useRef<HTMLDialogElement>(null);
  const done = useRef<HTMLButtonElement>(null);
  const consent = useSyncExternalStore(subscribeAnalytics, getAnalyticsConsent, () => "unset" as const);
  const enabled = analyticsConfigured && consent === "allow";

  return <>
    <button type="button" className="text-link" onClick={() => dialog.current?.showModal()}>Privacy settings</button>
    <dialog ref={dialog} className="privacy-dialog" aria-labelledby="privacy-title" aria-describedby="privacy-description">
      <h2 id="privacy-title" className="professional-subheading">Privacy settings</h2>
      <p id="privacy-description" className="copy">Optional Google Analytics measures how people find and use this portfolio, including approximate location, device type and interactions. It uses analytics cookies and stays off until you allow it.</p>
      <p className="copy">Search text, assistant conversations and form entries are excluded. Session replay is off. You can change your choice here at any time and use the full portfolio either way.</p>
      <p className="copy">The portfolio assistant runs locally in your browser. Appearance and motion preferences are stored on your device. If you send a contact message, an email delivery service and the recipient's mailbox process your name, email and message. Abuse prevention uses a protected identifier derived from your network address; if shared protection is enabled, a rate-limit service processes that identifier and short-lived attempt counts. Optional newsletter subscriptions are handled separately by Buttondown when available.</p>
      <p className="meta" role="status">{analyticsConfigured ? (enabled ? "Analytics allowed" : "Analytics off") : "Analytics is unavailable on this site build"}</p>
      <div className="privacy-actions">
        {analyticsConfigured && <button type="button" className="text-link" onClick={() => { setAnalyticsConsent("off"); done.current?.focus(); }}>
          {enabled ? "Turn off analytics" : "Keep analytics off"}
        </button>}
        {analyticsConfigured && !enabled && <button type="button" className="action golden-surface" onClick={() => { setAnalyticsConsent("allow"); done.current?.focus(); }}>
          Allow analytics
        </button>}
        <button ref={done} type="button" className="text-link" onClick={() => dialog.current?.close()}>Done</button>
      </div>
    </dialog>
  </>;
}
