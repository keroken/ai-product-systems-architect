import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { validateComposition } from "../src/design-system/agent/validator.ts";
const read=p=>JSON.parse(readFileSync(p,"utf8"));
const spec=read("src/design-system/contracts/composition.json");
const good=()=>read("public/nextstage/examples/ui-health-valid.json");
const codes=v=>validateComposition(v,spec).issues.map(x=>x.code);
test("valid UI health composition uses all eight registered primitives",()=>{
 const r=validateComposition(good(),spec);assert(r.ok);assert.equal(r.nodeCount,10);
});
test("invalid fixture blocks invented components, raw event props, unrecognized variants and external URLs",()=>{
 const r=validateComposition(read("public/nextstage/examples/ui-health-invalid.json"),spec);
 assert(!r.ok);assert.deepEqual(r.issues.map(x=>x.code),["unknown-component","unknown-prop","enum","link"]);
 assert(!("document" in r));
});
test("malformed JSON and oversized input are rejected",()=>{
 assert.deepEqual(codes("{x"),["json"]);
 assert.deepEqual(codes(" ".repeat(spec.limits.maxBytes+1)),["size"]);
 assert.deepEqual(codes(null),["shape"]);
 assert.deepEqual(codes({payload:"x".repeat(spec.limits.maxBytes)}),["size"]);
});
test("unsafe destinations, arbitrary markup props and malformed values are rejected",()=>{
 const d=good();
 const card=d.root.children[1].children;
 card[0].props.text="x".repeat(spec.limits.maxText+1);
 card[4].props.rows="3";
 card[5].props.disabled="false";
 card[6].props.href="javascript:alert(1)";
 card[1].props.dangerouslySetInnerHTML={__html:"<script>alert(1)</script>"};
 assert.deepEqual(codes(d),["text","unknown-prop","integer","boolean","link"]);
});
test("unknown fields and prototype-like property names are rejected",()=>{
 const d=good();d.root.props=JSON.parse('{"__proto__":{},"style":"color:red"}');
 assert.equal(codes(d).filter(c=>c==="unknown-prop").length,2);
 const x=good();x.root.children[0].component="constructor";assert(codes(x).includes("unknown-component"));
});
test("required visible labels and bounded option lists are enforced",()=>{
 const d=good();const card=d.root.children[1];delete card.children[4].props.label;card.children[3].props.options=["High","High"];assert(codes(d).includes("required"));assert(codes(d).includes("options"));
});
test("root and parent/child constraints prevent nested or interactive leaves",()=>{
 const d=good();d.root.component="Card";assert(codes(d).includes("root"));
 const x=good();x.root.children[0].children=[{component:"Button",props:{text:"Nested"}}];assert(codes(x).includes("leaf"));
 const y=good();y.root.children.push({component:"Button",props:{text:"Not in root"}});assert(codes(y).includes("child-not-allowed"));
});
test("node limit and child limits are enforced",()=>{
 const d=good();d.root.children=Array.from({length:12},()=>({component:"Card",props:{},children:Array.from({length:5},()=>({component:"Text",props:{text:"x"}}))}));assert(codes(d).includes("node-limit"));
 d.root.children.push(d.root.children[0]);assert(codes(d).includes("children"));
});
test("MCP initialization, discovery, context, token and validation calls",()=>{
 const init={jsonrpc:"2.0",id:1,method:"initialize",params:{protocolVersion:"2025-11-25",capabilities:{},clientInfo:{name:"test-client",version:"1"}}};
 const req=(id,method,params)=>({jsonrpc:"2.0",id,method,params});
 const input=[init,{jsonrpc:"2.0",method:"notifications/initialized"},req(2,"tools/list",{}),req(3,"tools/call",{name:"get_component_contract",arguments:{id:"Button"}}),req(4,"tools/call",{name:"get_tokens",arguments:{theme:"tokyo"}}),req(5,"tools/call",{name:"validate_composition",arguments:{document:good()}}),req(6,"tools/call",{name:"get_component_contract",arguments:{id:"constructor"}}),req(7,"unavailable",{}),req(8,"tools/call",{name:"get_tokens",arguments:{theme:["tokyo"]}}),req(9,"tools/call",{name:"list_components",arguments:{}}),req(10,"tools/call",{name:"get_design_context",arguments:{}}),req(11,"tools/call",{name:"validate_composition",arguments:{document:read("public/nextstage/examples/ui-health-invalid.json")}})];
 const result=spawnSync(process.execPath,["scripts/nextstage-mcp.mjs"],{input:input.map(x=>JSON.stringify(x)).join("\n")+"\n",encoding:"utf8",timeout:10000});
 assert.equal(result.status,0,result.stderr);
 const out=result.stdout.trim().split("\n").map(JSON.parse);
 assert.equal(out.length,11);
 assert.equal(out[0].result.protocolVersion,"2025-11-25");
 assert.equal(out[1].result.tools.length,5);
 const payload=i=>JSON.parse(out[i].result.content[0].text);
 assert.equal(payload(2).component.id,"Button");assert.equal(payload(3).theme,"tokyo");assert(payload(4).ok);
 assert(out[5].result.isError);assert.equal(out[6].error.code,-32601);assert(out[7].result.isError);
 assert.equal(payload(8).length,8);
 assert.deepEqual(payload(9).composition,spec);
 assert.equal(payload(10).ok,false);
 assert.deepEqual(payload(10).issues.map(x=>x.code),["unknown-component","unknown-prop","enum","link"]);
});
test("recorded MCP evidence reproduces against the current manifest",()=>{
 const r=spawnSync(process.execPath,["scripts/record-nextstage-run.mjs","--check"],{encoding:"utf8",timeout:10000});assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/corrected 7 nodes/);
});
test("fresh Codex client evidence matches the validator and accepted fixture",()=>{
 const report=read("public/nextstage/evidence/codex-run-2026-12-21.json");
 const fixture=read("public/nextstage/evidence/codex-final-2026-12-21.json");
 const manifestHash=createHash("sha256").update(readFileSync("public/nextstage/manifest.json")).digest("hex");
 assert.equal(report.manifestSha256,manifestHash);
 const attempts=report.proposalTraceIndices.map(i=>report.trace[i]);
 assert.deepEqual(attempts.map(x=>x.result.issues.length),[3,1,0]);
 for(const attempt of [...attempts,report.trace[report.negativeProbeTraceIndex]]){
   assert.equal(attempt.tool,"validate_composition");
   assert.deepEqual(validateComposition(attempt.arguments.document,spec),attempt.result);
 }
 assert.deepEqual(fixture,attempts.at(-1).result.document);
 assert(validateComposition(fixture,spec).ok);
 assert(!report.trace[report.negativeProbeTraceIndex].result.ok);
});
