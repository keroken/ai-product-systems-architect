"use client";
import { useState } from "react";
import { Button, Card, Status, Text } from "@/design-system/components";
export function ThemeSpecimen() {
  const [reviewed,setReviewed]=useState(false);
  const [mode,setMode]=useState<"light"|"dark"|"system">("system");
  return <>
    <div className="my-4 flex flex-wrap items-center gap-3">
      <label htmlFor="specimen-mode" className="text-sm font-semibold">Preview appearance</label>
      <select id="specimen-mode" value={mode} onChange={e=>setMode(e.target.value as typeof mode)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select>
      <Text variant="label" tone="secondary">Changes the specimen only.</Text>
    </div>
    <div className="ns-preview" data-theme="vancouver" data-mode={mode}>
      <Card><Status variant={reviewed ? "positive" : "attention"}>{reviewed ? "Reviewed" : "Needs review"}</Status><Text as="h3" variant="heading" className="mt-4">UI integration</Text><Text tone="secondary" className="mt-2">A product team can review its integration status and next actions.</Text><div className="mt-5 flex flex-wrap gap-2"><Button variant="primary" onClick={()=>setReviewed(true)}>Review</Button><Button variant="secondary" onClick={()=>setReviewed(false)}>Reset</Button></div><Text variant="label" tone="secondary" className="mt-4">Local specimen only; no changes are made to a real product.</Text></Card>
    </div>
  </>;
}
