/** Reproduce the deterministic protocol trace for the recorded assistant-authored artifacts.
 * Does not call a model or claim to reproduce model generation. */
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { readFileSync,writeFileSync } from "node:fs";
const read=path=>JSON.parse(readFileSync(path,"utf8"));
const proc=spawn(process.execPath,["scripts/nextstage-mcp.mjs"],{stdio:["pipe","pipe","inherit"]});
const lines=createInterface({input:proc.stdout})[Symbol.asyncIterator]();
let id=0;
const trace=[];
async function request(method,params){
 const req={jsonrpc:"2.0",id:++id,method,...(params?{params}:{})};
 proc.stdin.write(JSON.stringify(req)+"\n");
 const next=await lines.next();if(next.done)throw Error("MCP subprocess exited early");
 const res=JSON.parse(next.value);if(res.id!==id||res.error)throw Error(JSON.stringify(res));
 trace.push({request:req,response:res});return res.result;
}
async function call(name,args){const result=await request("tools/call",{name,arguments:args});if(result.isError)throw Error(result.content[0].text);return JSON.parse(result.content[0].text);}
try{
 await request("initialize",{protocolVersion:"2025-11-25",capabilities:{},clientInfo:{name:"nextstage-evidence-replay",version:"1"}});
 const notification={jsonrpc:"2.0",method:"notifications/initialized"};proc.stdin.write(JSON.stringify(notification)+"\n");trace.push({request:notification});
 await request("tools/list");
 const context=await call("get_design_context",{});
 const draft=read("public/nextstage/evidence/agent-draft.json");
 const first=await call("validate_composition",{document:draft});
 if(first.ok)throw Error("Expected the seeded negative draft to fail.");
 const corrected=read("public/nextstage/evidence/agent-corrected.json");
 const second=await call("validate_composition",{document:corrected});
 if(!second.ok)throw Error("Expected corrected draft to pass.");
 const report={schemaVersion:1,recordedDate:"2026-12-21",author:"ChatGPT assistant; exact model version not recorded",prompt:"Using the returned NextStage design context, compose an integration review card for a fictional product team with incomplete evidence, a labelled review note and a local human-review action.",method:"Assistant inspected the local MCP design context in this development session, authored a deliberately faulty negative-test draft and corrected it after validator feedback. This deterministic replay records actual subprocess requests and responses; no live inference API is called.",manifestSha256:context.manifestSha256,draftResult:first,correctedResult:second,trace};
 const path="public/nextstage/evidence/agent-run.json";
 if(process.argv.includes("--check")){
   const existing=read(path);
   if(JSON.stringify(existing)!==JSON.stringify(report))throw Error("Recorded evidence is stale.");
 }else writeFileSync(path,JSON.stringify(report,null,2)+"\n");
 console.log("MCP replay: rejected",first.issues.length,"issues; corrected",second.nodeCount,"nodes validated.");
}finally{proc.stdin.end();}
