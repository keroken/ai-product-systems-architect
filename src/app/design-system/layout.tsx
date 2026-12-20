import type { ReactNode } from "react";
import { Container, Link } from "@/design-system/components";

export default function DesignSystemLayout({children}:{children:ReactNode}) {
  return <div className="ns-gallery">
    <Container className="border-b border-black/10 py-5 dark:border-white/10">
      <nav aria-label="Design system navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <Link href="/design-system">Overview</Link>
        <Link href="/design-system/foundations">Foundations</Link>
        <Link href="/design-system/components">Components</Link>
        <Link href="/nextstage/manifest.json" download>JSON manifest ↓</Link>
      </nav>
    </Container>
    {children}
  </div>;
}
