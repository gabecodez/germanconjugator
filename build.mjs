import { copyFile, mkdir } from "node:fs/promises";
import { build } from "esbuild";

await mkdir("dist/scripts", { recursive: true });
await Promise.all([
  copyFile("index.html", "dist/index.html"),
  copyFile("gabecodez.png", "dist/gabecodez.png"),
  copyFile("verbconjugatorstyles.css", "dist/verbconjugatorstyles.css"),
  copyFile("Flag_of_Germany.svg.png", "dist/Flag_of_Germany.svg.png"),
  build({
    entryPoints: ["scripts/german_verb_game.ts"],
    outfile: "dist/scripts/german_verb_game.js",
    bundle: true,
    minify: true,
  }),
]);
