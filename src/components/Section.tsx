import { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-14 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-medium tracking-tight">{title}</h2>
        {description && (
          <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
        )}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
