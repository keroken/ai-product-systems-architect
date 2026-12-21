import type { ReactNode } from "react";
import { Container, Link } from "@/design-system/components";

export default function DesignSystemLayout({children}:{children:ReactNode}) {
  return <div className="ns-gallery">
    <Container className="border-b border-border py-5">
      <nav aria-label="Design system navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <Link href="/design-system">Overview</Link>
        <Link href="/design-system/foundations">Foundations</Link>
        <Link href="/design-system/components">Components</Link>
        <Link href="/design-system/patterns">Patterns</Link>
        <Link href="/design-system/quality">Quality</Link>
        <Link href="/design-system/lab">AI Lab</Link>
        <Link href="/nextstage/manifest.json" download>JSON manifest ↓</Link>
      </nav>
    </Container>
    {children}
  </div>;
}
