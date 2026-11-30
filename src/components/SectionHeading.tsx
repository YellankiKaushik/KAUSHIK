import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  description?: string;
  id?: string;
  children?: ReactNode;
};

export default function SectionHeading({ title, description, id, children }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <h2 className="section-title" id={id}>{title}</h2>
      {description && <p className="copy section-heading-description">{description}</p>}
      {children}
    </header>
  );
}
