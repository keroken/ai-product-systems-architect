import { readFileSync } from "node:fs";
import { validateComposition } from "../src/design-system/agent/validator.ts";
const spec=JSON.parse(readFileSync(new URL("../src/design-system/contracts/composition.json",import.meta.url)));
const input=readFileSync(process.argv[2]??0,"utf8");
const result=validateComposition(input,spec);
console.log(JSON.stringify(result,null,2));
if(!result.ok)process.exitCode=1;
