// Copies the Pyodide runtime from node_modules into public/pyodide so the app
// serves it from its own files instead of a CDN. Runs before dev and build.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const from = join(root, "node_modules", "pyodide");
const to = join(root, "public", "pyodide");

const FILES = [
  "pyodide.js",
  "pyodide.asm.js",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

mkdirSync(to, { recursive: true });
for (const f of FILES) cpSync(join(from, f), join(to, f));
console.log(`Pyodide copied to public/pyodide (${FILES.length} files)`);
