import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { contactLimits, normalizeContact, validateContact, type ContactErrors, type ContactFields } from "@/utils/contactValidation";
import "./ContactForm.css";

const emptyFields: ContactFields = { name: "", email: "", message: "" };
const canSubmit = import.meta.env.DEV || import.meta.env.BASE_URL === "/";
type Status = "idle" | "sending" | "success" | "unavailable" | "rate_limited" | "failure";

export default function ContactForm() {
  const [open, setOpen] = useState(false);
  const [fields, setFields] = useState(emptyFields);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const trigger = useRef<HTMLButtonElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const restore = useRef(false);
  const pending = useRef(false);
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) name.current?.focus();
    else if (restore.current) { trigger.current?.focus(); restore.current = false; }
  }, [open]);
  useEffect(() => {
    if (status === "success") confirmation.current?.focus();
    // Disabling a focused submit control can drop keyboard focus to the document.
    // Recover focus for retry, but don't interrupt someone who moved to another control.
    else if ((status === "failure" || status === "unavailable" || status === "rate_limited") &&
      document.activeElement === document.body) submitButton.current?.focus();
  }, [status]);
  useEffect(() => () => controller.current?.abort(), []);

  const change = (key: keyof ContactFields, value: string) => {
    setFields(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
    if (status !== "idle") setStatus("idle");
  };
  const close = () => {
    if (pending.current) return;
    restore.current = true;
    setOpen(false);
    setErrors({});
    setStatus("idle");
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const invalid = validateContact(fields);
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      if (invalid.name) name.current?.focus();
      else if (invalid.email) email.current?.focus();
      else message.current?.focus();
      return;
    }
    pending.current = true;
    setStatus("sending");
    const abort = new AbortController();
    controller.current = abort;
    const timer = window.setTimeout(() => abort.abort(), 12_000);
    try {
      const payload = { ...normalizeContact(fields), website: honeypot.current?.value ?? "" };
      const serialized = JSON.stringify(payload);
      if (attempt.current?.payload !== serialized) attempt.current = { payload: serialized, id: crypto.randomUUID() };
      const response = await fetch("/api/contact", { method: "POST", credentials: "same-origin", redirect: "error",
        signal: abort.signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, requestId: attempt.current.id }) });
      if (response.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") { setStatus("unavailable"); return; }
      const result = await response.json();
      if (response.ok && result?.ok === true) {
        setFields(emptyFields);
        attempt.current = null;
        setStatus("success");
      } else if (response.status === 503 || response.status === 404) setStatus("unavailable");
      else if (response.status === 429) setStatus("rate_limited");
      else setStatus("failure");
    } catch { setStatus("failure"); }
    finally { window.clearTimeout(timer); controller.current = null; pending.current = false; }
  }

  if (!canSubmit) return <p className="copy contact-availability">Direct messaging is unavailable on this static site. You can reach me by email below.</p>;
  if (!open) return <button ref={trigger} type="button" className="action golden-surface contact-invitation" aria-expanded={false} onClick={() => setOpen(true)}>
    <Send size={18} aria-hidden="true" /> Send a Message
  </button>;

  const sending = status === "sending";
  return <div className="contact-card">
    <div className="contact-card-header">
      <button type="button" className="text-link contact-back" onClick={close} disabled={sending}><ArrowLeft size={16} aria-hidden="true" /> Back</button>
      <h3 id="contact-form-title" className="record-title">Send a message</h3>
    </div>
    {status === "success" ? <div className="contact-confirmation" role="status">
      <CheckCircle2 size={28} aria-hidden="true" />
      <h4 ref={confirmation} tabIndex={-1}>Message accepted for delivery</h4>
      <p>Thanks for reaching out - I'll get back to you as soon as I can.</p>
    </div> : <form onSubmit={submit} noValidate aria-labelledby="contact-form-title">
      <p className="contact-helper">All fields are required. Your details and message will be sent to my inbox through an email delivery service.</p>
      <div className="contact-field">
        <label htmlFor="contact-name">Your Name</label>
        <input ref={name} id="contact-name" name="name" autoComplete="name" required maxLength={contactLimits.name} value={fields.name} readOnly={sending} onChange={event => change("name", event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} />
        {errors.name && <p id="contact-name-error" className="contact-error" role="alert">{errors.name}</p>}
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">Your Email</label>
        <input ref={email} id="contact-email" name="email" type="email" autoComplete="email" required maxLength={contactLimits.email} value={fields.email} readOnly={sending} onChange={event => change("email", event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} />
        {errors.email && <p id="contact-email-error" className="contact-error" role="alert">{errors.email}</p>}
      </div>
      <div className="contact-field">
        <label htmlFor="contact-message">Your Message</label>
        <textarea ref={message} id="contact-message" name="message" rows={5} required minLength={contactLimits.messageMin} maxLength={contactLimits.message} value={fields.message} readOnly={sending} onChange={event => change("message", event.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} />
        {errors.message && <p id="contact-message-error" className="contact-error" role="alert">{errors.message}</p>}
      </div>
      <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this empty</label><input ref={honeypot} id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button ref={submitButton} type="submit" className="action golden-surface contact-submit" disabled={sending}>
        <Send size={18} aria-hidden="true" /> {sending ? "Sending…" : "Send Message"}
      </button>
      <div role="status" aria-live="polite" className="contact-status">
        {sending && "Sending your message…"}
        {status === "unavailable" && "Direct messaging is currently unavailable. Please use the email link below."}
        {status === "rate_limited" && "Too many attempts. Please wait a few minutes or use the email link below."}
        {status === "failure" && "We couldn't confirm your message was sent. Please try again or use the email link below."}
      </div>
    </form>}
  </div>;
}
