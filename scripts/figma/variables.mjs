// This function executes inside an authorized Figma Plugin API session.
// It creates missing identifiers and reports drift instead of overwriting.
export async function syncVariables(contract, figma) {
  const api = figma.variables;
  const collections = await api.getLocalVariableCollectionsAsync();
  const variables = await api.getLocalVariablesAsync();
  const objects = new Map();
  const collectionById = new Map(collections.map(c => [c.id, c]));
  const variableById = new Map(variables.map(v => [v.id, v]));
  const key = (collection, name) => JSON.stringify([collection, name]);
  const toHex = value => {
    const channels = [value.r, value.g, value.b];
    if (value.a !== undefined && value.a !== 1) channels.push(value.a);
    return "#" + channels.map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
  };
  const toColor = hex => ({ r: parseInt(hex.slice(1, 3), 16) / 255, g: parseInt(hex.slice(3, 5), 16) / 255, b: parseInt(hex.slice(5, 7), 16) / 255, a: 1 });
  function readVariable(variable, collection) {
    const value = variable.valuesByMode[collection.modes[0].modeId];
    const result = { id: variable.id, name: variable.name, type: variable.resolvedType, css: variable.codeSyntax.WEB };
    if (value?.type === "VARIABLE_ALIAS") {
      const target = variableById.get(value.id);
      const targetCollection = target && collectionById.get(target.variableCollectionId);
      result.alias = { collection: targetCollection?.name ?? null, name: target?.name ?? null };
    } else {
      result.value = variable.resolvedType === "COLOR" && value ? toHex(value) : value;
    }
    return result;
  }
  const drift = [];
  for (const expected of contract.collections) {
    const matches = collections.filter(c => c.name === expected.name);
    if (matches.length > 1) drift.push({ collection: expected.name, issue: "duplicate collection" });
    const collection = matches[0];
    if (!collection) continue;
    if (collection.modes.length !== 1 || collection.modes[0].name !== expected.mode) drift.push({ collection: expected.name, issue: "mode mismatch" });
    for (const variable of variables.filter(v => v.variableCollectionId === collection.id)) {
      const desired = expected.variables.find(v => v.name === variable.name);
      const observed = readVariable(variable, collection);
      const identity = key(expected.name, variable.name);
      if (!desired || objects.has(identity) || observed.type !== desired.type || observed.css !== desired.css ||
          (desired.type === "FLOAT" ? Math.fround(observed.value) !== Math.fround(desired.value) :
            JSON.stringify(observed.alias ?? observed.value) !== JSON.stringify(desired.alias ?? desired.value))) {
        drift.push({ collection: expected.name, variable: variable.name, issue: "unexpected, duplicate or changed variable" });
      }
      objects.set(identity, variable);
    }
  }
  if (drift.length) return { passed: false, drift };
  for (const expected of contract.collections) {
    let collection = collections.find(c => c.name === expected.name);
    if (!collection) {
      collection = api.createVariableCollection(expected.name);
      collection.renameMode(collection.modes[0].modeId, expected.mode);
      collections.push(collection);
      collectionById.set(collection.id, collection);
    }
    for (const desired of expected.variables) {
      const identity = key(expected.name, desired.name);
      if (objects.has(identity)) continue;
      const variable = api.createVariable(desired.name, collection, desired.type);
      const alias = desired.alias && objects.get(key(desired.alias.collection, desired.alias.name));
      if (desired.alias && !alias) throw Error("Unresolved alias: " + desired.name);
      const value = alias ? { type: "VARIABLE_ALIAS", id: alias.id } : desired.type === "COLOR" ? toColor(desired.value) : desired.value;
      variable.setValueForMode(collection.modes[0].modeId, value);
      variable.setVariableCodeSyntax("WEB", desired.css);
      variable.scopes = desired.scopes;
      if (desired.source) variable.description = "Repository value: " + desired.source;
      objects.set(identity, variable);
      variableById.set(variable.id, variable);
    }
  }
  return {
    passed: true,
    collections: contract.collections.map(expected => {
      const collection = collections.find(c => c.name === expected.name);
      return {
        id: collection.id, name: collection.name, mode: collection.modes[0].name,
        variables: expected.variables.map(v => readVariable(objects.get(key(expected.name, v.name)), collection)),
      };
    }),
  };
}
