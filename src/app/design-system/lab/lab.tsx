"use client";
import { useMemo, useState } from "react";
import { Button, Card, Link, Select, Status, Text, Textarea } from "@/design-system/components";
import { validateComposition } from "@/design-system/agent/validator";
import spec from "@/design-system/contracts/composition.json";
import valid from "../../../../public/nextstage/examples/ui-health-valid.json";
import invalid from "../../../../public/nextstage/examples/ui-health-invalid.json";
import corrected from "../../../../public/nextstage/evidence/agent-corrected.json";
import draft from "../../../../public/nextstage/evidence/agent-draft.json";
import codex from "../../../../public/nextstage/evidence/codex-final-2026-12-21.json";
import { CompositionPreview } from "./renderer";
const fixtures={valid,invalid,corrected,draft,codex};
type Fixture = keyof typeof fixtures;
const format=(key:Fixture)=>JSON.stringify(fixtures[key],null,2);
export function Lab(){
  const [fixture,setFixture]=useState<Fixture>("valid");
  const [source,setSource]=useState(format("valid"));
  const [submitted,setSubmitted]=useState(format("valid"));
  const result=useMemo(()=>validateComposition(submitted,spec),[submitted]);
  const pending=source!==submitted;
  function load(key:Fixture){setFixture(key);setSource(format(key));setSubmitted(format(key));}
  return <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
    <Card className="min-w-0 !p-4 sm:!p-6">
      <Text as="h2" variant="heading">Composition editor</Text>
      <Text tone="secondary" className="mt-2">Load a fixture or paste JSON from an external AI agent. The editor does not call a model.</Text>
      <div className="mt-5"><Select id="lab-fixture" label="Example" value={fixture} onChange={e=>load(e.target.value as Fixture)}>
        <option value="valid">UI health · valid fixture</option><option value="invalid">UI health · invalid fixture</option><option value="draft">Replay · seeded failure</option><option value="corrected">Replay · corrected draft</option><option value="codex">Codex run · accepted proposal</option>
      </Select></div>
      <div className="mt-5"><Textarea id="lab-source" label="Composition JSON" value={source} onChange={e=>setSource(e.target.value)} rows={18} maxLength={30000} spellCheck={false} aria-invalid={!pending&&!result.ok} aria-describedby="lab-validation-status" className="min-w-0 font-mono text-xs" /></div>
      <div className="mt-4 flex flex-wrap items-center gap-3"><Button onClick={()=>setSubmitted(source)}>Validate and preview</Button><Button variant="secondary" onClick={()=>load(fixture)}>Reset example</Button></div>
      <div className="mt-5"><Link href="/nextstage/manifest.json" download>Download design context</Link></div>
    </Card>
    <div className="min-w-0 grid grid-cols-1 content-start gap-5">
      <Card className="!p-4 sm:!p-6">
        <Text as="h2" variant="heading">Validation result</Text>
        <div id="lab-validation-status" className="mt-3" role="status" aria-live="polite">
          {pending?<Status variant="neutral">Edited · validate to update</Status>:result.ok?<Status variant="positive">Accepted · {result.nodeCount} nodes</Status>:<Status variant="attention">Rejected · {result.issues.length} reported issues</Status>}
        </div>
        {!pending&&!result.ok&&<ul className="mt-4 grid gap-3">{result.issues.map((issue,i)=><li key={i} className="border-t border-border pt-3"><code className="text-xs break-all text-accent">{issue.path}</code><Text variant="label">{issue.code}</Text><Text tone="secondary">{issue.message}</Text></li>)}</ul>}
        {!pending&&result.ok&&<Text tone="secondary" className="mt-3">Allowed structure, component IDs, props and bounded content. Visual and semantic review remain necessary.</Text>}
      </Card>
      <div className="ns-preview min-w-0 !p-4 sm:!p-6">
        <Text as="h2" variant="heading">Live preview</Text>
        <Text tone="secondary" className="mt-2 mb-5">Uses the same components and active theme as this portfolio.</Text>
        {!pending&&result.ok?<CompositionPreview key={submitted} document={result.document}/>:<Text tone="secondary">Preview withheld until the current document passes validation.</Text>}
      </div>
    </div>
  </div>;
}
