import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Blue Kitchen (inspired by Bleu de Chanel, not the original) - 30.0 g, 15% oils
Top: lemon 1.0 g, mint 0.3 g
Heart: grapefruit 0.9 g, ginger 0.5 g
Base: cedarwood 0.8 g, sandalwood 0.6 g, incense 0.4 g
Plus perfumer's alcohol 25.5 g. Oils total 4.5 g; batch 30.0 g.
Mix: on a 0.1 g kitchen scale, weigh base oils first into a clean amber glass bottle, then heart, then top; swirl. Add alcohol slowly, cap, shake gently 30 seconds.
Macerate 14 days in a cool dark cupboard, shaking once daily for the first week; rest 2 days, then pour through a coffee filter if cloudy. Store capped in amber glass away from heat and sunlight.
Patch test: dab one drop on the inner forearm, wait 24 hours; use only if no redness or itching, never on broken or sun-exposed skin.
`;

const targets: string[] = [];
if (process.env.MAKEFUN_OUTPUT_DIR) {
  targets.push(process.env.MAKEFUN_OUTPUT_DIR + "/entry.txt");
}
targets.push("/output/entry.txt");
targets.push("./entry.txt");

let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry, "utf8");
    written = true;
    break;
  } catch {
    // Try the next location.
  }
}
if (!written) {
  throw new Error("could not write entry.txt");
}
console.log(entry);
