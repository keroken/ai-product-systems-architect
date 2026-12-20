import type { Metadata } from "next";
import { Container, Text } from "@/design-system/components";
import tokens from "@/design-system/tokens/source.json";
import { ThemeSpecimen } from "./specimen";
export const metadata: Metadata = {title:"NextStage Foundations",alternates:{canonical:"/design-system/foundations"}};
const names: Record<string,string> = {"forest":"Forest","cedar":"Cedar","moss":"Moss","coastal-mist":"Coastal Mist","mountain-slate":"Mountain Slate","stone":"Stone","copper":"Copper","fog-paper":"Fog Paper","white":"White","deep-forest":"Deep Forest","tokyo-ai-indigo":"Ai · Indigo","tokyo-shu-vermilion":"Shu · Vermilion","tokyo-sakura":"Sakura · Pink","tokyo-washi":"Washi · Paper","tokyo-matcha":"Matcha · Green","tokyo-asagi":"Asagi · Aqua","tokyo-sumi":"Sumi · Ink","tokyo-deep-vermilion":"Deep Vermilion","tokyo-midnight":"Midnight"};
const colorName = (key:string) => names[key] ?? key.split("-").map(w=>w[0].toUpperCase()+w.slice(1)).join(" ");
export default function Foundations() {
  return <Container className="py-12 sm:py-16">
    <Text as="h1" variant="display">Foundations</Text>
    <Text tone="secondary" className="mt-4 max-w-2xl">Vancouver evokes evergreen forests and mountain ridges; Editorial recalls warm paper and clay; Tokyo pairs traditional Japanese color associations with a modern pop palette. Theme-independent roles translate each palette into usable interfaces.</Text>
    <section className="mt-12">
      <Text as="h2" variant="heading">Source palette</Text>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {Object.entries(tokens.palette).map(([name,value])=><div key={name} className="overflow-hidden rounded-lg border border-border"><div className="h-24" style={{backgroundColor:value}} aria-hidden="true"/><div className="p-3"><Text variant="label">{colorName(name)}</Text><code className="text-xs text-muted">{value}</code></div></div>)}
      </div>
    </section>
    <section className="mt-14"><Text as="h2" variant="heading">Appearance comparison</Text><ThemeSpecimen/></section>
    {Object.entries(tokens.themes).map(([theme,mapping])=><section key={theme} className="mt-14">
      <Text as="h2" variant="heading">{colorName(theme)} semantic mappings</Text>
      <p className="mt-2 text-sm text-muted sm:hidden">Scroll horizontally to compare the light and dark mappings.</p>
      <div role="region" aria-label={colorName(theme)+" semantic token mappings"} tabIndex={0} className="mt-5 overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead><tr className="border-b border-border"><th scope="col" className="p-3">Role</th><th scope="col" className="p-3">Light</th><th scope="col" className="p-3">Dark</th></tr></thead>
          <tbody>{Object.entries(mapping.light).map(([role,light])=>{
            const dark=mapping.dark[role as keyof typeof mapping.dark];
            return <tr key={role} className="border-b border-border"><th scope="row" className="p-3 font-mono font-normal">{role}</th>{[light,dark].map((name,i)=><td key={i} className="p-3"><span className="mr-2 inline-block size-4 rounded-sm border align-middle" style={{backgroundColor:tokens.palette[name as keyof typeof tokens.palette]}} aria-hidden="true"/>{colorName(name)}</td>)}</tr>;
          })}</tbody>
        </table>
      </div>
    </section>)}
    <section className="mt-14">
      <Text as="h2" variant="heading">Spacing & typography</Text>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="grid gap-3">{Object.entries(tokens.scales.space).map(([key,val])=><div key={key} className="flex items-center gap-4"><code className="w-24 shrink-0 text-xs">space.{key} · {val}</code><span className="h-4 rounded-sm" style={{width:val,maxWidth:"55%",background:"var(--ns-action-primary-background)"}} aria-hidden="true"/></div>)}</div>
        <div className="grid gap-4"><Text as="p" variant="display">Display</Text><Text variant="heading">Heading</Text><Text>Body — clarity in every detail.</Text><Text variant="label" tone="secondary">Label — component metadata</Text></div>
      </div>
    </section>
  </Container>;
}
