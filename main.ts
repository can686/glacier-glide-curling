// Glacier Glide — Curling
// Entry point: verifies the static game bundle and prints how to play.
// Run with Node 22+:  node main.ts   (type stripping is built in)
// No dependencies, no network access.
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameFile: string = join(root, "game", "index.html");

if (!existsSync(gameFile)) {
  console.error("Missing game/index.html — bundle is incomplete.");
  process.exit(1);
}

const html: string = readFileSync(gameFile, "utf8");
const checks: Array<[string, boolean]> = [
  ["single-file game present", html.length > 5000],
  ["canvas renderer", html.includes("<canvas")],
  ["no external scripts", !/<script[^>]+src=/i.test(html)],
  ["no external stylesheets", !/<link[^>]+stylesheet/i.test(html)],
  ["no network calls", !/fetch\(|XMLHttpRequest|WebSocket/.test(html)],
  ["physics + scoring included", html.includes("scoreEnd") && html.includes("stepPhysics")],
  ["responsive mobile viewport", html.includes("viewport-fit=cover") && html.includes("resizeCanvas")],
  ["touch pointer controls", html.includes("pointerdown") && html.includes("touchGesture")],
  ["large touch controls", html.includes('id="mobile-controls"') && html.includes("min-height:48px")],
];

let ok = true;
for (const [name, pass] of checks) {
  console.log(`${pass ? "✓" : "✗"} ${name}`);
  if (!pass) ok = false;
}
console.log(`game/index.html: ${(statSync(gameFile).size / 1024).toFixed(1)} KB`);
console.log("");
console.log("Play: open game/index.html in a desktop or mobile browser (works offline).");
console.log("Desktop: aim with the mouse, hold mouse/SPACE to charge, release to throw,");
console.log("Q/E sets curl, hold mouse/SPACE while sliding to sweep.");
console.log("Touch: drag to aim, hold still to charge, release to throw; use the");
console.log("on-screen curl buttons and press-and-hold the ice to sweep.");
process.exit(ok ? 0 : 1);
