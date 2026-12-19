/* eslint-disable no-control-regex -- Reject header/control characters in untrusted input. */
export const contactLimits = { name: 100, email: 254, messageMin: 10, message: 3000, bodyBytes: 16 * 1024 } as const;

export type ContactFields = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

// Conservative public mailbox syntax; deliberately excludes header syntax and whitespace.
export function validContactEmail(value: string) {
  if (value.length > contactLimits.email || /[\r\n]/.test(value)) return false;
  const [local, domain, extra] = value.split("@");
  return extra === undefined && !!local && local.length <= 64 && !!domain &&
    /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(local) &&
    domain.split(".").length >= 2 && domain.split(".").every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

export function normalizeContact(fields: ContactFields): ContactFields {
  return { name: fields.name.trim(), email: fields.email.trim(), message: fields.message.replace(/\r\n?/g, "\n").trim() };
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const normalized = normalizeContact(fields);
  // Check raw header fields before trimming, including any line breaks at the boundaries.
  if (!normalized.name || fields.name.length > contactLimits.name || /[\x00-\x1f\x7f]/.test(fields.name)) errors.name = "Enter your name (up to 100 characters).";
  if (fields.email.length > contactLimits.email || /[\x00-\x1f\x7f]/.test(fields.email) || !validContactEmail(normalized.email)) errors.email = "Enter a valid email address.";
  if (normalized.message.length < contactLimits.messageMin || fields.message.length > contactLimits.message || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(fields.message)) errors.message = "Enter a message between 10 and 3,000 characters.";
  return errors;
}
