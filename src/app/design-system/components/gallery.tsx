"use client";
import { useState } from "react";
import { themes, themeLabels } from "@/design-system/preferences";
import { Button, Card, Container, Link, Status, Text, Textarea, Select } from "@/design-system/components";
import { contracts } from "@/design-system/generated/contracts";
type Id = (typeof contracts)[number]["id"];
function Preview({id}:{id:Id}) {
  const [count,setCount]=useState(0);
  if(id==="Button") return <div className="grid gap-4">
    <div className="flex flex-wrap items-center gap-3"><Button onClick={()=>setCount(v=>v+1)}>Save changes</Button><Button variant="secondary" onClick={()=>setCount(0)}>Reset</Button><Button variant="quiet" onClick={()=>setCount(v=>v+1)}>Quiet action</Button><Button disabled>Unavailable</Button></div>
    <div className="flex flex-wrap items-center gap-3"><Button size="sm" onClick={()=>setCount(v=>v+1)}>Small</Button><Button size="lg" onClick={()=>setCount(v=>v+1)}>Large</Button></div><Text tone="secondary" variant="label"><span role="status">Actions triggered: {count}</span></Text>
  </div>;
  if(id==="Link") return <div className="flex flex-wrap items-center gap-4"><Link href="/case-studies" variant="primary">View work</Link><Link href="/design-system/foundations" variant="secondary">Foundations</Link><Link href="#contract-Link">Read contract</Link><Link href="/about" variant="quiet">About</Link></div>;
  if(id==="Card") return <div className="grid gap-3 sm:grid-cols-2"><Card><Text as="h3" variant="heading">Default surface</Text><Text tone="secondary" className="mt-2">Group related details.</Text></Card><Card variant="flat"><Text as="h3" variant="heading">Flat surface</Text><Text tone="secondary" className="mt-2">Inherit the canvas.</Text></Card></div>;
  if(id==="Status") return <div className="flex flex-wrap gap-3"><Status>Not assessed</Status><Status variant="positive">Ready</Status><Status variant="attention">Needs review</Status></div>;
  if(id==="Select") return <Select id="gallery-select" label="Release channel"><option>Stable</option><option>Preview</option></Select>;
  if(id==="Textarea") return <Textarea id="gallery-note" label="Project note" rows={3} placeholder="Describe a UI improvement…"/>;
  if(id==="Text") return <div className="grid gap-3"><Text variant="display">Display</Text><Text variant="heading">Heading</Text><Text>Body — readable content.</Text><Text variant="label" tone="secondary">Label — supporting information</Text></div>;
  return <Container className="border border-dashed border-current py-4"><Text>Content constrained to shared page gutters.</Text></Container>;
}
export function ComponentGallery() {
  const [mode,setMode]=useState<"system"|"light"|"dark">("system");
  const [theme,setTheme]=useState("vancouver");
  return <>
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Select id="component-theme" label="Preview theme" value={theme} onChange={e=>setTheme(e.target.value)}>{themes.map(id=><option key={id} value={id}>{themeLabels[id]}</option>)}</Select>
      <Select id="component-mode" label="Preview appearance" value={mode} onChange={e=>setMode(e.target.value as typeof mode)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></Select>
    </div>
    <nav aria-label="Component index" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">{contracts.map(c=><Link key={c.id} href={"#contract-"+c.id}>{c.id}</Link>)}</nav>
    <div className="mt-8 grid gap-8">
      {contracts.map(c=><section key={c.id} id={"contract-"+c.id} className="scroll-mt-36 border-t border-border pt-6">
        <Text as="h2" variant="heading">{c.id}</Text><Text tone="secondary" className="mt-2">{c.intent}</Text>
        <div className="ns-preview mt-4" data-theme={theme} data-mode={mode}><Preview id={c.id}/></div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]"><div>
          <Text as="h3" variant="label">Usage contract</Text><Text tone="secondary" className="mt-2">{c.semantics}</Text>
          {c.variants.length>0&&<Text variant="label" className="mt-3">Variants: {c.variants.join(", ")}</Text>}
          {c.sizes.length>0&&<Text variant="label" className="mt-2">Sizes: {c.sizes.join(", ")}</Text>}
          <details className="mt-4"><summary className="cursor-pointer font-semibold text-sm">Machine-readable contract</summary><pre className="mt-2">{JSON.stringify(c,null,2)}</pre></details>
        </div><div><Text as="h3" variant="label">React example</Text><pre className="mt-2">{c.example}</pre></div></div>
      </section>)}
    </div>
  </>;
}
