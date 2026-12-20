import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, cpSync, readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root=process.cwd();
function fixture(run) {
  const dir=mkdtempSync(join(tmpdir(),"nextstage-"));
  try {
    mkdirSync(join(dir,"scripts"),{recursive:true});
    mkdirSync(join(dir,"src/design-system"),{recursive:true});
    cpSync("scripts/nextstage.mjs",join(dir,"scripts/nextstage.mjs"));
    cpSync("src/design-system/tokens",join(dir,"src/design-system/tokens"),{recursive:true});
    cpSync("src/design-system/contracts",join(dir,"src/design-system/contracts"),{recursive:true});
    const execute=(...args)=>spawnSync(process.execPath,["scripts/nextstage.mjs",...args],{cwd:dir,encoding:"utf8"});
    const mutate=(file,fn)=>{const p=join(dir,file);const obj=JSON.parse(readFileSync(p,"utf8"));fn(obj);writeFileSync(p,JSON.stringify(obj));};
    run({dir,execute,mutate});
  } finally {rmSync(dir,{recursive:true,force:true});}
}
const tokens="src/design-system/tokens/source.json";
const contracts="src/design-system/contracts/components.json";
test("deterministic generation and stale artifact detection",()=>fixture(({dir,execute})=>{
  assert.equal(execute().status,0);
  const p=join(dir,"public/nextstage/manifest.json");
  const first=readFileSync(p,"utf8");
  assert.equal(execute().status,0);
  assert.equal(readFileSync(p,"utf8"),first);
  assert.equal(execute("--check").status,0);
  writeFileSync(p,first+" ");
  assert.notEqual(execute("--check").status,0);
}));
test("reject unknown palette reference",()=>fixture(({execute,mutate})=>{
  mutate(tokens,d=>{d.themes.editorial.dark["surface.canvas"]="missing";});
  const r=execute();assert.notEqual(r.status,0);assert.match(r.stderr,/Unresolved role/);
}));
test("reject missing semantic role",()=>fixture(({execute,mutate})=>{
  mutate(tokens,d=>{delete d.themes.editorial.light["focus.ring"];});
  assert.notEqual(execute().status,0);
}));
test("reject inadequate contrast",()=>fixture(({execute,mutate})=>{
  mutate(tokens,d=>{d.themes.vancouver.light["text.primary"]="fog-paper";});
  const r=execute();assert.notEqual(r.status,0);assert.match(r.stderr,/text.primary/);
}));
test("reject invented example variant",()=>fixture(({execute,mutate})=>{
  mutate(contracts,d=>{d.components[0].example='<Button variant="invented">Save</Button>';});
  const r=execute();assert.notEqual(r.status,0);assert.match(r.stderr,/Invalid example/);
}));
test("reject duplicate component",()=>fixture(({execute,mutate})=>{
  mutate(contracts,d=>{d.components.push(d.components[0]);});
  const r=execute();assert.notEqual(r.status,0);assert.match(r.stderr,/Duplicate component/);
}));
test("no direct HTML action or form primitives outside registry, raw hex colors or OS-only dark classes",()=>{
  function visit(dir){
    for(const item of readdirSync(dir,{withFileTypes:true})){
      const p=join(dir,item.name);
      if(item.isDirectory())visit(p);
      else if(p.endsWith(".tsx") && !p.endsWith("design-system/components.tsx")){
        const s=readFileSync(p,"utf8");
        assert(!/<(?:a|button|select|textarea)(?:\s|>)/.test(s),p+" native primitive");
        assert(!/#[0-9a-fA-F]{6}\b/.test(s),p+" literal color");
        assert(!/\bdark:/.test(s),p+" OS-only mode");
      }
    }
  }
  visit(join(root,"src"));
});

test("theme preferences validate stored values and pre-paint state",async()=>{
  const {parsePreference,preferenceBootstrap,themes,themeLabels}=await import("../src/design-system/preferences.ts");
  const {runInNewContext}=await import("node:vm");
  assert.deepEqual(parsePreference(null),{theme:"vancouver",mode:"system"});
  assert.deepEqual(parsePreference('{bad'),{theme:"vancouver",mode:"system"});
  assert.deepEqual(parsePreference('{"theme":"invented","mode":"dark"}'),{theme:"vancouver",mode:"system"});
  assert.deepEqual([...themes],Object.keys(JSON.parse(readFileSync(tokens,"utf8")).themes));
  assert.equal(themeLabels.tokyo,"Tokyo");
  const valid=JSON.stringify({theme:"tokyo",mode:"dark"});
  assert.deepEqual(parsePreference(valid),{theme:"tokyo",mode:"dark"});
  const dataset={theme:"vancouver",mode:"system"};
  runInNewContext(preferenceBootstrap,{document:{documentElement:{dataset}},localStorage:{getItem:()=>valid}});
  assert.deepEqual(dataset,{theme:"tokyo",mode:"dark"});
  runInNewContext(preferenceBootstrap,{document:{documentElement:{dataset}},localStorage:{getItem:()=>{throw Error("blocked");}}});
  assert.deepEqual(dataset,{theme:"tokyo",mode:"dark"});
});
