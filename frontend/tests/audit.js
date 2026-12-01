const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const src = path.join(root, "src");
const errors = [];
const files = fs.readdirSync(src).filter(f => f.endsWith(".js")).map(f => path.join(src, f));

console.log("WildSphere frontend audit");
console.log("Checking JavaScript syntax, local script references, duplicate IDs, and control characters.");

for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    errors.push("JS syntax: " + path.relative(root, file) + "\n" + (result.stderr || result.stdout));
  }
  const content = fs.readFileSync(file, "utf8");
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(content)) {
    errors.push("Control character found in " + path.relative(root, file));
  }
}

const htmlFiles = fs.readdirSync(root).filter(f => f.endsWith(".html"));
for (const name of htmlFiles) {
  const file = path.join(root, name);
  const html = fs.readFileSync(file, "utf8");
  const ids = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m => m[1]);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (duplicates.length) errors.push("Duplicate IDs in " + name + ": " + [...new Set(duplicates)].join(", "));

  for (const m of html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const scriptSrc = m[1];
    if (/^(https?:)?\/\//i.test(scriptSrc) || scriptSrc.startsWith("data:")) continue;
    const localPath = path.resolve(root, scriptSrc.replace(/^\.\//, ""));
    if (!fs.existsSync(localPath)) errors.push("Missing script in " + name + ": " + scriptSrc);
  }
}

if (errors.length) {
  console.error("\nAUDIT FAILED:");
  errors.forEach(e => console.error("- " + e));
  process.exit(1);
}

console.log("PASS: " + files.length + " JavaScript files parsed with node --check.");
console.log("PASS: " + htmlFiles.length + " HTML pages checked for duplicate IDs and local script references.");
console.log("PASS: No prohibited control characters found in source JavaScript.");
