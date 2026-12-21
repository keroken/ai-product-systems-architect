/** Minimal local stdio MCP adapter, protocol revision 2025-11-25. No remote transport or write tools. */
import { createInterface } from "node:readline";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { validateComposition } from "../src/design-system/agent/validator.ts";
const bytes=readFileSync(new URL("../public/nextstage/manifest.json",import.meta.url));
const manifest=JSON.parse(bytes);
const contextHash=createHash("sha256").update(bytes).digest("hex");
const empty={type:"object",properties:{},additionalProperties:false};
const tools=[
 {name:"list_components",description:"List NextStage components with purposes and variants.",inputSchema:empty},
 {name:"get_component_contract",description:"Read a component's usage contract and permitted composition props.",inputSchema:{type:"object",properties:{id:{type:"string",enum:manifest.components.map(c=>c.id)}},required:["id"],additionalProperties:false}},
 {name:"get_design_context",description:"Read the versioned composition contract and available design themes.",inputSchema:empty},
 {name:"get_tokens",description:"Read the palette and semantic mappings for one theme.",inputSchema:{type:"object",properties:{theme:{type:"string",enum:Object.keys(manifest.tokens.themes)}},required:["theme"],additionalProperties:false}},
 {name:"validate_composition",description:"Validate a proposed JSON composition. Returns errors with paths; never renders or executes code.",inputSchema:{type:"object",properties:{document:{type:"object"}},required:["document"],additionalProperties:false}}
].map(tool=>({...tool,annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}}));
const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const exact=(x,keys)=>obj(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
function call(name,args={}){
 if(name==="list_components"&&exact(args,[]))return manifest.components.map(({id,intent,variants,sizes})=>({id,intent,variants,sizes}));
 if(name==="get_design_context"&&exact(args,[]))return {manifestSha256:contextHash,schemaVersion:manifest.schemaVersion,themes:Object.keys(manifest.tokens.themes),composition:manifest.composition};
 if(name==="get_component_contract"&&exact(args,["id"])&&typeof args.id==="string"&&Object.hasOwn(manifest.composition.nodes,args.id))return {component:manifest.components.find(c=>c.id===args.id),composition:manifest.composition.nodes[args.id]};
 if(name==="get_tokens"&&exact(args,["theme"])&&typeof args.theme==="string"&&Object.hasOwn(manifest.tokens.themes,args.theme))return {theme:args.theme,palette:manifest.tokens.palette,mappings:manifest.tokens.themes[args.theme]};
 if(name==="validate_composition"&&exact(args,["document"])&&obj(args.document))return validateComposition(args.document,manifest.composition);
 throw new Error("Unknown tool or invalid arguments.");
}
const send=value=>process.stdout.write(JSON.stringify(value)+"\n");
const error=(id,code,message)=>send({jsonrpc:"2.0",id,error:{code,message}});
const reply=(id,result)=>send({jsonrpc:"2.0",id,result});
let phase="new";
const lines=createInterface({input:process.stdin,crlfDelay:Infinity,terminal:false});
for await(const line of lines){
 let msg;
 try{if(Buffer.byteLength(line)>128*1024){error(null,-32600,"Message too large");continue;}msg=JSON.parse(line);}catch{error(null,-32700,"Parse error");continue;}
 if(!obj(msg)||msg.jsonrpc!=="2.0"||typeof msg.method!=="string"){error(null,-32600,"Invalid request");continue;}
 const hasId=Object.hasOwn(msg,"id");
 if(!hasId){if(msg.method==="notifications/initialized"&&phase==="initialized")phase="ready";continue;}
 const id=msg.id;
 if(typeof id!=="string"&&typeof id!=="number"){error(null,-32600,"Invalid request ID");continue;}
 if(msg.method==="ping"){reply(id,{});continue;}
 if(msg.method==="initialize"&&phase==="new"){
   if(!obj(msg.params)||typeof msg.params.protocolVersion!=="string"||!obj(msg.params.capabilities)||!obj(msg.params.clientInfo)){error(id,-32602,"Invalid initialization");continue;}
   phase="initialized";
   reply(id,{protocolVersion:"2025-11-25",capabilities:{tools:{listChanged:false}},serverInfo:{name:"nextstage-design-system",version:"0.3.0"},instructions:"Read the design context, compose JSON, then call validate_composition. Tools are read-only; no UI is executed."});continue;
 }
 if(phase!=="ready"){error(id,-32002,"Server not initialized");continue;}
 if(msg.method==="tools/list"){reply(id,{tools});continue;}
 if(msg.method==="tools/call"){
   if(!obj(msg.params)||typeof msg.params.name!=="string"){error(id,-32602,"Invalid params");continue;}
   try{const result=call(msg.params.name,msg.params.arguments);reply(id,{content:[{type:"text",text:JSON.stringify(result,null,2)}],isError:false});}
   catch(e){reply(id,{content:[{type:"text",text:e.message}],isError:true});}
   continue;
 }
 error(id,-32601,"Method not found");
}
