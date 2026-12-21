import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { figmaContract, compareSnapshot } from "../scripts/nextstage-figma.mjs";
import { validateComposition } from "../src/design-system/agent/validator.ts";

const read = path => JSON.parse(readFileSync(path, "utf8"));
const snapshot = read("docs/design-system/phase3d/figma-variables.json");
const evidence = read("docs/design-system/phase3d/figma-specimens.json");
const fixture = read("public/nextstage/examples/figma-release-review.json");
const spec = read("src/design-system/contracts/composition.json");

test("Figma readback covers every palette, scale and theme role", () => {
  assert.equal(figmaContract.collections.length, 8);
  assert.equal(figmaContract.collections.flatMap(c => c.variables).length, 168);
  assert.equal(figmaContract.collections.flatMap(c => c.variables).filter(v => v.alias).length, 108);
  assert.deepEqual(compareSnapshot(snapshot), []);
});

test("Figma drift detects missing variables, alias changes and unexpected names", () => {
  const changed = structuredClone(snapshot);
  changed.collections[0].variables.pop();
  changed.collections[2].variables[0].alias.name = "palette/white";
  changed.collections[2].variables.push({name:"untracked",type:"COLOR"});
  assert.equal(compareSnapshot(changed).length, 3);
});

test("six Figma specimens retain actual component identity and semantic fills", () => {
  assert.equal(evidence.specimens.length, 6);
  for (const item of evidence.specimens) {
    const collection = snapshot.collections.find(c => c.name === `NextStage / ${item.theme} / ${item.mode}`);
    const id = name => collection.variables.find(v => v.name === name).id;
    assert.equal(item.cardFill, id("surface/panel"));
    assert.equal(item.cardBorder, id("border/subtle"));
    assert.equal(item.buttonFill, id("action/primary/background"));
    assert.equal(item.statusFill, id("status/attention/background"));
    assert.equal(item.children[0].main, item.status);
    assert.equal(item.children[3].main, item.button);
    assert.equal(item.children[1].fill, id("text/primary"));
    assert.equal(item.children[2].fill, id("text/secondary"));
    assert.equal(item.cardSize.width, 320);
    assert.equal(item.padding, 24);
    assert.equal(item.gap, 12);
  }
});

test("design-to-code composition matches the retrieved specimen and validates", () => {
  const observed = evidence.specimens.find(x => x.card === evidence.designContext.nodeId);
  const children = fixture.root.children[0].children;
  assert.deepEqual(children.map(c=>c.component), ["Status","Text","Text","Button"]);
  assert.deepEqual(children.map(c=>c.props.text), observed.children.map(n=>Array.isArray(n.text) ? n.text[0] : n.text));
  const result = validateComposition(fixture, spec);
  assert(result.ok);
  assert.equal(result.nodeCount, 6);
});
