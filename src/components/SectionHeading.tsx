import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export const SectionHeading = ({ eyebrow, title, subtitle, children }: SectionHeadingProps) => (
  <div className="mb-10 flex flex-col gap-3">
    {eyebrow ? (
      <span className="tag text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</span>
    ) : null}
    <h2 className="text-3xl font-semibold text-text md:text-4xl">{title}</h2>
    {subtitle ? <p className="max-w-2xl text-base text-muted">{subtitle}</p> : null}
    {children}
  </div>
);
