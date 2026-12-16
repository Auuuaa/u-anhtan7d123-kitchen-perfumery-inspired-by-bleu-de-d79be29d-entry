import * as fs from "node:fs";
import * as path from "node:path";

type Note = readonly [name: string, grams: number];
type Phase = readonly [label: string, notes: readonly Note[]];

const oneDecimal = (value: number): string => value.toFixed(1);

const formula: readonly Phase[] = [
  ["Top", [["lemon", 1.0], ["mint", 0.3]]],
  ["Heart", [["grapefruit", 0.9], ["ginger", 0.5]]],
  [
    "Base",
    [
      ["cedarwood", 0.8],
      ["sandalwood", 0.6],
      ["incense", 0.4],
    ],
  ],
];

const renderPhase = ([label, notes]: Phase): string =>
  label +
  ": " +
  notes.map(([name, grams]) => `${name} ${oneDecimal(grams)} g`).join(", ");

const sumGrams = (notes: readonly Note[]): number =>
  notes.reduce((total, [, grams]) => total + grams, 0);

const oilGrams = formula.reduce((total, [, notes]) => total + sumGrams(notes), 0);
const alcoholGrams = 25.5;
const batchGrams = oilGrams + alcoholGrams;
const oilPercent = Math.round((oilGrams / batchGrams) * 100);

const heading =
  "Blue Kitchen (inspired by Bleu de Chanel, not the original) - " +
  `${oneDecimal(batchGrams)} g, ${oilPercent}% oils`;

const dilution =
  `Plus perfumer's alcohol ${oneDecimal(alcoholGrams)} g. ` +
  `Oils total ${oneDecimal(oilGrams)} g; batch ${oneDecimal(batchGrams)} g.`;

const method = [
  "Mix: on a 0.1 g kitchen scale,",
  "weigh base oils first into a clean amber glass bottle,",
  "then heart, then top; swirl.",
  "Add alcohol slowly, cap, shake gently 30 seconds.",
].join(" ");

const ageing = [
  "Macerate 14 days in a cool dark cupboard,",
  "shaking once daily for the first week;",
  "rest 2 days, then pour through a coffee filter if cloudy.",
  "Store capped in amber glass away from heat and sunlight.",
].join(" ");

const safety = [
  "Patch test: dab one drop on the inner forearm, wait 24 hours;",
  "use only if no redness or itching,",
  "never on broken or sun-exposed skin.",
].join(" ");

const entryText =
  [heading, ...formula.map(renderPhase), dilution, method, ageing, safety].join(
    "\n",
  ) + "\n";

function candidatePaths(): string[] {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  const ordered = [
    fromEnv ? path.join(fromEnv, "entry.txt") : undefined,
    "/output/entry.txt",
    "./entry.txt",
  ];
  return ordered.filter((p): p is string => typeof p === "string" && p.length > 0);
}

function persist(text: string): boolean {
  for (const destination of candidatePaths()) {
    try {
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, text, "utf8");
      return true;
    } catch {
      continue;
    }
  }
  return false;
}

if (!persist(entryText)) {
  throw new Error("could not write entry.txt");
}
// Match the original console output, including its trailing blank line.
process.stdout.write(entryText + "\n");
