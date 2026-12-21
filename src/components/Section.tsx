import type { ReactNode } from "react";
import { Container, Text } from "@/design-system/components";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, description, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`w-full ${className}`}>
      <Container className="py-16 sm:py-20">
        {(eyebrow || title || description) && (
          <div className="mb-10 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end">
            <div>
              {eyebrow && (
                <Text variant="label" tone="accent" className="uppercase tracking-[0.24em]">
                  {eyebrow}
                </Text>
              )}
              {title && (
                <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                  {title}
                </h2>
              )}
            </div>
            {description && <p className="max-w-2xl text-base leading-8 text-muted">{description}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
