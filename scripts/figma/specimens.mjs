// Executed with the Figma Plugin API in the dedicated NextStage file.
export async function createSpecimens(figma) {
  const api = figma.variables;
  const collections = await api.getLocalVariableCollectionsAsync();
  const variables = await api.getLocalVariablesAsync();
  const collection = name => {
    const found = collections.find(c => c.name === name);
    if (!found) throw Error("Missing collection: " + name);
    return found;
  };
  const variable = (source, name) => {
    const found = variables.find(v => v.variableCollectionId === source.id && v.name === name);
    if (!found) throw Error("Missing variable: " + name);
    return found;
  };
  const scales = collection("NextStage / Scales");
  const scale = name => variable(scales, name);
  const amount = name => scale(name).valuesByMode[scales.modes[0].modeId];
  const paint = variable => api.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", variable);
  const page = figma.currentPage;
  if (page.children.some(n => n.name === "NextStage / Theme specimens" || n.name === "NextStage / Primitive specimens")) {
    throw Error("Existing specimens found. Inspect them before editing.");
  }
  const fonts = await figma.listAvailableFontsAsync();
  for (const style of ["Regular", "Semi Bold"]) {
    if (!fonts.some(f => f.fontName.family === "Inter" && f.fontName.style === style)) throw Error("Inter font style unavailable: " + style);
    await figma.loadFontAsync({ family: "Inter", style });
  }
  page.name = "NextStage";
  const bind = (node, field, name) => node.setBoundVariable(field, scale(name));
  const fill = (node, role) => { node.fills = [paint(role)]; };
  function padding(node, horizontal, vertical) {
    for (const field of ["paddingLeft", "paddingRight"]) bind(node, field, horizontal);
    for (const field of ["paddingTop", "paddingBottom"]) bind(node, field, vertical);
  }
  function layout(node, direction, gap) {
    node.layoutMode = direction;
    node.primaryAxisSizingMode = "AUTO";
    node.counterAxisSizingMode = "AUTO";
    bind(node, "itemSpacing", gap);
    node.fills = [];
  }
  function text(value, size, weight, role) {
    const node = figma.createText();
    node.fontName = { family: "Inter", style: weight === "strong" ? "Semi Bold" : "Regular" };
    node.characters = value;
    bind(node, "fontSize", "type/" + size);
    node.lineHeight = { unit: "PERCENT", value: amount("line/" + (size === "heading" ? "heading" : "body")) * 100 };
    fill(node, role);
    return node;
  }
  function outline(node, role, radius) {
    node.strokes = [paint(role)];
    bind(node, "strokeWeight", "border/width");
    bind(node, "cornerRadius", radius);
  }
  const vancouver = collection("NextStage / vancouver / light");
  const neutral = variable(vancouver, "text/primary");
  const primitiveBoard = figma.createAutoLayout("VERTICAL");
  primitiveBoard.name = "NextStage / Primitive specimens";
  layout(primitiveBoard, "VERTICAL", "space/4");
  padding(primitiveBoard, "space/6", "space/6");
  fill(primitiveBoard, variable(vancouver, "surface/canvas"));
  primitiveBoard.appendChild(text("Reusable primitives · fixed variant specimens", "heading", "strong", neutral));
  const board = figma.createAutoLayout("VERTICAL");
  board.name = "NextStage / Theme specimens";
  layout(board, "VERTICAL", "space/6");
  padding(board, "space/6", "space/6");
  fill(board, variable(vancouver, "surface/canvas"));
  board.appendChild(text("NextStage · release review", "heading", "strong", neutral));
  board.appendChild(text("Repository token roles · three identities, two appearances", "body", "normal", neutral));
  const rows = [];
  const records = [];
  function newRow(parent) {
    const row = figma.createAutoLayout("HORIZONTAL");
    layout(row, "HORIZONTAL", "space/6");
    parent.appendChild(row);
    return row;
  }
  for (const theme of ["vancouver", "editorial", "tokyo"]) {
    const row = newRow(board);
    rows.push(row);
    const primitives = newRow(primitiveBoard);
    for (const mode of ["light", "dark"]) {
      const semantic = collection("NextStage / " + theme + " / " + mode);
      const role = name => variable(semantic, name);
      const identity = theme + " / " + mode;
      const button = figma.createComponent();
      button.name = "Button / primary / md / " + identity;
      button.description = "Button variant primary, size md. Triggers an action; use a visible label.";
      layout(button, "HORIZONTAL", "space/2");
      bind(button, "paddingLeft", "space/4");
      bind(button, "paddingRight", "space/4");
      button.paddingTop = 0;
      button.paddingBottom = 0;
      button.primaryAxisAlignItems = "CENTER";
      button.counterAxisAlignItems = "CENTER";
      button.counterAxisSizingMode = "FIXED";
      bind(button, "height", "size/control-md");
      bind(button, "cornerRadius", "radius/md");
      fill(button, role("action/primary/background"));
      const buttonLabel = text("Request review", "label", "strong", role("action/primary/foreground"));
      buttonLabel.lineHeight = { unit: "PERCENT", value: amount("line/heading") * 100 };
      button.appendChild(buttonLabel);
      primitives.appendChild(button);
      const status = figma.createComponent();
      status.name = "Status / attention / " + identity;
      status.description = "Status variant attention. Always provide a visible text label.";
      layout(status, "HORIZONTAL", "space/1");
      padding(status, "space/2", "space/1");
      bind(status, "cornerRadius", "radius/sm");
      fill(status, role("status/attention/background"));
      const statusLabel = text("Needs review", "label", "strong", role("status/attention/foreground"));
      statusLabel.lineHeight = { unit: "PERCENT", value: 150 };
      status.appendChild(statusLabel);
      primitives.appendChild(status);
      const specimen = figma.createAutoLayout("VERTICAL");
      specimen.name = identity;
      layout(specimen, "VERTICAL", "space/3");
      padding(specimen, "space/4", "space/4");
      fill(specimen, role("surface/canvas"));
      specimen.appendChild(text(identity, "label", "strong", role("text/primary")));
      const card = figma.createComponent();
      card.name = "Card / default / " + identity;
      card.description = "Synthetic release review. Card uses Status, Text and Button from the NextStage component contract.";
      layout(card, "VERTICAL", "space/3");
      card.counterAxisSizingMode = "FIXED";
      card.resize(320, 200);
      padding(card, "space/6", "space/6");
      fill(card, role("surface/panel"));
      outline(card, role("border/subtle"), "radius/lg");
      card.appendChild(status.createInstance());
      const heading = text("Release readiness", "heading", "strong", role("text/primary"));
      card.appendChild(heading);
      heading.layoutSizingHorizontal = "FILL";
      heading.textAutoResize = "HEIGHT";
      const description = text("One synthetic checklist item still needs human review.", "body", "normal", role("text/secondary"));
      card.appendChild(description);
      description.layoutSizingHorizontal = "FILL";
      description.textAutoResize = "HEIGHT";
      card.appendChild(button.createInstance());
      card.primaryAxisSizingMode = "AUTO";
      specimen.appendChild(card);
      row.appendChild(specimen);
      records.push({ theme, mode, card: card.id, button: button.id, status: status.id, specimen: specimen.id });
    }
  }
  board.x = 0;
  board.y = 0;
  primitiveBoard.x = board.width + 48;
  primitiveBoard.y = 0;
  return { page: page.id, board: board.id, primitiveBoard: primitiveBoard.id, records };
}
