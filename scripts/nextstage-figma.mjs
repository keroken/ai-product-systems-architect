import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { syncVariables } from "./figma/variables.mjs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const manifestBytes = read("../public/nextstage/manifest.json");
const manifest = JSON.parse(manifestBytes);
const { palette, scales, themes } = JSON.parse(read("../src/design-system/tokens/source.json"));
assert.deepEqual(manifest.tokens, JSON.parse(read("../src/design-system/tokens/source.json")), "Regenerate the manifest before exporting.");

// Starter plans support a single Figma mode in each collection. Keep each
// theme/appearance pair independently addressable without duplicating colors.
const primitiveCollection = "NextStage / Palette";
const scaleCollection = "NextStage / Scales";
const css = name => `var(--ns-${name})`;
const primitive = Object.entries(palette).map(([name, value]) => ({
  name: `palette/${name}`, type: "COLOR", value, css: css(`palette-${name}`), scopes: [],
}));
const scopeByScale = {
  space: ["GAP"], radius: ["CORNER_RADIUS"], type: ["FONT_SIZE"],
  weight: ["FONT_WEIGHT"], size: ["WIDTH_HEIGHT"], border: ["STROKE_FLOAT"],
};
const scaleVariables = Object.entries(scales).flatMap(([group, entries]) =>
  Object.entries(entries).map(([name, source]) => {
    const type = group === "font" ? "STRING" : "FLOAT";
    const value = type === "STRING" ? source : parseFloat(source) * (source.endsWith("rem") ? 16 : 1);
    return { name: `${group}/${name}`, type, value, source, css: css(`${group}-${name}`), scopes: scopeByScale[group] ?? [] };
  }));

const scopesForRole = role => {
  if (role.startsWith("border.") || role === "focus.ring") return ["STROKE_COLOR"];
  if (role.startsWith("text.") || role.endsWith(".foreground")) return ["TEXT_FILL"];
  return ["FRAME_FILL", "SHAPE_FILL"];
};
const collections = [
  { name: primitiveCollection, mode: "Value", variables: primitive },
  { name: scaleCollection, mode: "Value", variables: scaleVariables },
  ...Object.entries(themes).flatMap(([theme, modes]) =>
    Object.entries(modes).map(([mode, roles]) => ({
      name: `NextStage / ${theme} / ${mode}`, mode: "Value",
      variables: Object.entries(roles).map(([role, ref]) => ({
        name: role.replaceAll(".", "/"), type: "COLOR",
        alias: { collection: primitiveCollection, name: `palette/${ref}` },
        css: css(role.replaceAll(".", "-")), scopes: scopesForRole(role),
      })),
    }))),
];
export const figmaContract = {
  schemaVersion: 1,
  manifestSha256: createHash("sha256").update(manifestBytes).digest("hex"),
  collections,
  components: manifest.components,
};

export function compareSnapshot(snapshot) {
  const differences = [];
  for (const expected of collections) {
    const matches = snapshot.collections.filter(c => c.name === expected.name);
    const actual = matches[0];
    if (matches.length !== 1) {
      differences.push({ collection: expected.name, issue: "missing or duplicate collection" });
      continue;
    }
    if (actual.mode !== expected.mode) differences.push({ collection: expected.name, issue: "mode mismatch" });
    for (const variable of expected.variables) {
      const matches = actual.variables.filter(v => v.name === variable.name);
      const observed = matches[0];
      if (matches.length !== 1 || observed.type !== variable.type || observed.css !== variable.css ||
          (variable.type === "FLOAT" ? Math.fround(observed.value) !== Math.fround(variable.value) :
            JSON.stringify(observed.alias ?? observed.value) !== JSON.stringify(variable.alias ?? variable.value))) {
        differences.push({ collection: expected.name, variable: variable.name, issue: "missing, duplicate or mismatched variable" });
      }
    }
    for (const variable of actual.variables) {
      if (!expected.variables.some(v => v.name === variable.name)) differences.push({ collection: expected.name, variable: variable.name, issue: "unexpected variable" });
    }
  }
  return differences;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const command = process.argv[2];
  if (command === "--check") {
    const snapshot = JSON.parse(readFileSync(process.argv[3], "utf8"));
    const differences = compareSnapshot(snapshot);
    console.log(JSON.stringify({ differences, passed: differences.length === 0 }, null, 2));
    if (differences.length) process.exitCode = 1;
  } else if (command === "--plugin") {
    console.log("const contract = " + JSON.stringify(figmaContract) + ";\n" + syncVariables.toString() + "\nreturn await syncVariables(contract, figma);");
  } else {
    console.log(JSON.stringify(figmaContract, null, 2));
  }
}
