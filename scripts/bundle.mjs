import { build } from "esbuild";
import { statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outfile = join(root, "dist", "hirevelle-mcp-stdio.mjs");

await build({
  entryPoints: [join(root, "stdio.mjs")],
  outfile,
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  minify: true,
  legalComments: "eof",
  banner: { js: "import { createRequire as __hvRequire } from 'node:module'; const require = __hvRequire(import.meta.url);" }
});
console.log(`bundled ${outfile} (${Math.round(statSync(outfile).size / 1024)} KB)`);
