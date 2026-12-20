"use client";
import { useState } from "react";
import { themes, themeLabels } from "@/design-system/preferences";
import { Button, Card, Status, Text, Select } from "@/design-system/components";
export function ThemeSpecimen() {
  const [theme,setTheme]=useState("vancouver");
  const [reviewed,setReviewed]=useState(false);
  const [mode,setMode]=useState<"light"|"dark"|"system">("system");
  return <>
    <div className="my-4 flex flex-wrap items-center gap-3">
      <Select id="specimen-theme" label="Preview theme" value={theme} onChange={e=>setTheme(e.target.value)}>{themes.map(id=><option key={id} value={id}>{themeLabels[id]}</option>)}</Select>
      <Select id="specimen-mode" label="Preview appearance" value={mode} onChange={e=>setMode(e.target.value as typeof mode)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></Select>
      <Text variant="label" tone="secondary">Changes the specimen only.</Text>
    </div>
    <div className="ns-preview" data-theme={theme} data-mode={mode}>
      <Card><Status variant={reviewed ? "positive" : "attention"}>{reviewed ? "Reviewed" : "Needs review"}</Status><Text as="h3" variant="heading" className="mt-4">UI integration</Text><Text tone="secondary" className="mt-2">A product team can review its integration status and next actions.</Text><div className="mt-5 flex flex-wrap gap-2"><Button variant="primary" onClick={()=>setReviewed(true)}>Review</Button><Button variant="secondary" onClick={()=>setReviewed(false)}>Reset</Button></div><Text variant="label" tone="secondary" className="mt-4">Local specimen only; no changes are made to a real product.</Text></Card>
    </div>
  </>;
}
