// Render the existing room template to HTML using only Node's built-in modules.
// The browser reuses this markup and attaches its existing interactions.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const data = fs.readFileSync(path.join(root, "js/room-data.js"), "utf8");
const template = fs.readFileSync(path.join(root, "js/room-detail.js"), "utf8");
for (const slug of ["super-deluxe-room", "deluxe-room", "cottage-room"]) {
  let markup;
  const finished = {};
  const main = {
    dataset: { room: slug },
    querySelector: () => null,
    set innerHTML(value) { markup = value; throw finished; }
  };
  const context = vm.createContext({
    window: {},
    document: { querySelector: () => main }
  });
  vm.runInContext(data, context);
  try { vm.runInContext(template, context); }
  catch (error) { if (error !== finished) throw error; }
  if (!markup) throw new Error("No room markup generated for " + slug);
  const file = path.join(root, "stay", slug, "index.html");
  const html = fs.readFileSync(file, "utf8");
  if (!/<main id="main" data-room="[^"]+">[\s\S]*?<\/main>/.test(html)) {
    throw new Error("Room container missing in " + file);
  }
  fs.writeFileSync(file, html.replace(
    /(<main id="main" data-room="[^"]+">)[\s\S]*?(<\/main>)/,
    (_, open, close) => open + "\n" + markup + "\n" + close
  ));
}
