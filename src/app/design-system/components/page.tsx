import type { Metadata } from "next";
import { Container, Text } from "@/design-system/components";
import { ComponentGallery } from "./gallery";
export const metadata: Metadata = {title:"NextStage Components",alternates:{canonical:"/design-system/components"}};
export default function ComponentsPage() {
  return <Container className="py-12 sm:py-16">
    <Text as="h1" variant="display">Components</Text>
    <Text tone="secondary" className="mt-4 max-w-2xl">Eight production primitives. Inspect real variants and interaction states, the intended semantics, example usage and the same versioned contracts available to developers and future agents.</Text>
    <ComponentGallery/>
  </Container>;
}
