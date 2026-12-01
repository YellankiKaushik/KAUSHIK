import type { MouseEventHandler, ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function DetailLayout({ back, label, onBack, children }: { back: string; label: string; onBack?: MouseEventHandler<HTMLAnchorElement>; children: ReactNode }) {
  return <article className="wrap reading-width reading-page">
    <Link className="text-link" to={back} onClick={onBack}><ArrowLeft size={16} aria-hidden="true" />{label}</Link>{children}
  </article>;
}

export function DetailSection({ title, content }: { title: string; content?: string | string[] }) {
  if (!content?.length) return null;
  return <section className="detail-section golden-surface"><h2 className="record-title professional-subheading">{title}</h2>
    {typeof content === "string" ? <p className="copy">{content}</p> :
      <ul className="copy list-disc pl-5 space-y-2">{content.map(item => <li key={item}>{item}</li>)}</ul>}
  </section>;
}
