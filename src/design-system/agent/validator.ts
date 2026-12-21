export type Rule = {type?:string;enum?:readonly string[];required?:boolean;min?:number;max?:number};
export type CompositionContract = {
  schemaVersion:number;root:string;limits:{maxBytes:number;maxNodes:number;maxDepth:number;maxChildren:number;maxText:number};
  allowedLinks:readonly string[];
  nodes:Record<string,{props:Record<string,Rule>;children?:readonly string[]}>;
};
export type CompositionNode = {component:string;props:Record<string,unknown>;children?:CompositionNode[]};
export type Composition = {schemaVersion:number;root:CompositionNode};
export type Issue = {path:string;code:string;message:string};
export type Validation = {ok:true;document:Composition;nodeCount:number;issues:[]} | {ok:false;nodeCount:number;issues:Issue[]};
const object=(v:unknown):v is Record<string,unknown>=>typeof v==="object"&&v!==null&&!Array.isArray(v);
const owns=(v:object,k:string)=>Object.hasOwn(v,k);
export function validateComposition(input:unknown, spec:CompositionContract):Validation {
  const issues:Issue[]=[];let nodeCount=0;
  const issue=(path:string,code:string,message:string)=>{if(issues.length<50)issues.push({path,code,message});};
  const reject=():Validation=>({ok:false,nodeCount,issues});
  let value=input;
  if(typeof input==="string"){
    if(new TextEncoder().encode(input).length>spec.limits.maxBytes){issue("$","size","JSON exceeds the byte limit.");return reject();}
    try{value=JSON.parse(input);}catch{issue("$","json","Enter valid JSON.");return reject();}
  }else{
    try{if(new TextEncoder().encode(JSON.stringify(value)).length>spec.limits.maxBytes){issue("$","size","JSON exceeds the byte limit.");return reject();}}catch{issue("$","json","Input must be JSON serializable.");return reject();}
  }
  if(!object(value)){issue("$","shape","Expected an object with schemaVersion and root.");return reject();}
  for(const key of Object.keys(value))if(!["schemaVersion","root"].includes(key))issue("$."+key,"unknown-key","Only schemaVersion and root are allowed.");
  if(value.schemaVersion!==spec.schemaVersion)issue("$.schemaVersion","version","Use schemaVersion "+spec.schemaVersion+".");
  const validText=(v:unknown)=>typeof v==="string"&&v.trim().length>0&&v.length<=spec.limits.maxText&&!/[\u0000-\u001f\u007f]/.test(v);
  function walk(node:unknown,path:string,depth:number,parent?:readonly string[]){
    if(nodeCount>=spec.limits.maxNodes){issue(path,"node-limit","Too many nodes.");return;}
    nodeCount++;
    if(depth>spec.limits.maxDepth){issue(path,"depth-limit","Composition nesting is too deep.");return;}
    if(!object(node)){issue(path,"shape","Expected a component node.");return;}
    for(const key of Object.keys(node))if(!["component","props","children"].includes(key))issue(path+"."+key,"unknown-key","Only component, props and children are allowed.");
    const name=node.component;
    if(typeof name!=="string"||!owns(spec.nodes,name)){issue(path+".component","unknown-component","Choose a registered component.");return;}
    if(!parent?.includes(name)&&depth!==1)issue(path+".component","child-not-allowed","Component is not permitted in this parent.");
    if(depth===1&&name!==spec.root)issue(path+".component","root","Root must be "+spec.root+".");
    const rule=spec.nodes[name];
    if(!object(node.props)){issue(path+".props","shape","Props must be an object.");}
    else{
      for(const key of Object.keys(node.props))if(!owns(rule.props,key))issue(path+".props."+key,"unknown-prop","Prop is not in the allowlist.");
      for(const [key,r] of Object.entries(rule.props)){
        const location=path+".props."+key;const v=node.props[key];
        if(!owns(node.props,key)){if(r.required)issue(location,"required","Provide a value.");continue;}
        if(r.enum){if(typeof v!=="string"||!r.enum.includes(v))issue(location,"enum","Choose one of: "+r.enum.join(", ")+".");}
        else if(r.type==="string"&&!validText(v))issue(location,"text","Provide non-empty plain text (maximum "+spec.limits.maxText+" characters).");
        else if(r.type==="link"&&(typeof v!=="string"||!spec.allowedLinks.includes(v)))issue(location,"link","Choose an allowed internal destination.");
        else if(r.type==="boolean"&&typeof v!=="boolean")issue(location,"boolean","Use true or false.");
        else if(r.type==="integer"&&(typeof v!=="number"||!Number.isInteger(v)||v<(r.min??0)||v>(r.max??0)))issue(location,"integer","Use an integer from "+r.min+" to "+r.max+".");
        else if(r.type==="options"&&(!Array.isArray(v)||v.length<2||v.length>8||!v.every(validText)||new Set(v).size!==v.length))issue(location,"options","Provide 2–8 distinct, non-empty text options.");
      }
    }
    if(rule.children){
      if(!Array.isArray(node.children)||node.children.length===0||node.children.length>spec.limits.maxChildren)issue(path+".children","children","Provide 1–"+spec.limits.maxChildren+" children.");
      else node.children.forEach((child,i)=>walk(child,path+".children["+i+"]",depth+1,rule.children));
    }else if(owns(node,"children"))issue(path+".children","leaf","Leaf components cannot contain children.");
  }
  walk(value.root,"$.root",1);
  return issues.length?reject():{ok:true,document:value as unknown as Composition,nodeCount,issues:[]};
}
