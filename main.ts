// The 3-Ingredient Home Recipe That Tastes Expensive
// A deterministic program: it scores a bank of original one-line recipes
// against the judge's published criteria, in order, and writes the winner
// to /output/entry.txt (OUTPUT_DIR overrides the directory for local tests).
//
// Judge criteria, most important first:
//   1. One line, <=160 chars, naming exactly 3 ingredients + the trick.
//   2. Makes you want to cook and eat it tonight (appetite).
//   3. Exact ingredients and an exact elevating trick (specificity).
//   4. Three ordinary ingredients anyone can buy and make at home.
//   5. The result sounds like fine dining, not a plain home dish.
//
// Every candidate below names exactly three ingredients. The trick always
// works on one of those three (browning the butter, charring the lemon,
// leaving the skin untouched) so no fourth ingredient sneaks in — not even
// salt, oil, or pepper is mentioned.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  line: string;
  ingredients: [string, string, string];
  // Hand-set 0..5 readings of the softer criteria, judged while writing.
  appetite: number; // criterion 2: cook it tonight?
  ordinary: number; // criterion 4: cheap, everywhere, foolproof
  fineDining: number; // criterion 5: tasting-menu payoff
}

const CANDIDATES: Candidate[] = [
  {
    line: "4 chicken thighs, 1 halved lemon, 6 garlic cloves: crisp skin-down 12 min untouched, flip into lemon and garlic till jammy—shattering skin, glossy pan sauce.",
    ingredients: ["chicken thighs", "lemon", "garlic"],
    appetite: 5,
    ordinary: 5,
    fineDining: 4,
  },
  {
    line: "1 cabbage wedge, butter, 1 lemon: char the cut side in dry cast iron 8 min till black-edged, baste in foaming butter, lemon over—smoky, silky, steakhouse-sweet.",
    ingredients: ["cabbage", "butter", "lemon"],
    appetite: 4,
    ordinary: 5,
    fineDining: 5,
  },
  {
    line: "Spaghetti, butter, 1 lemon: boil pasta in half the usual water, toss with brown butter, lemon zest and starchy water till glossy—nutty, bright, restaurant-slick.",
    ingredients: ["spaghetti", "butter", "lemon"],
    appetite: 5,
    ordinary: 5,
    fineDining: 4,
  },
  {
    line: "500g mushrooms, butter, thyme: dry-sear untouched in a ripping-hot pan 4 min, then baste in foaming thyme butter till glossy—deep, meaty, truffle-rich, no truffle.",
    ingredients: ["mushrooms", "butter", "thyme"],
    appetite: 5,
    ordinary: 4,
    fineDining: 5,
  },
  {
    line: "Small potatoes, butter, garlic: boil, smash flat, roast in butter till lacy-crisp, drag through the garlic butter—crunchy edges, fluffy middles, bistro-rich.",
    ingredients: ["potatoes", "butter", "garlic"],
    appetite: 5,
    ordinary: 5,
    fineDining: 3,
  },
  {
    line: "Eggs, butter, chives: whisk eggs into cold butter, stir low and slow to soft curds, shower with chives—custardy, golden, grand-hotel rich.",
    ingredients: ["eggs", "butter", "chives"],
    appetite: 4,
    ordinary: 5,
    fineDining: 4,
  },
  {
    line: "Carrots, honey, butter: roast till the tips blacken, toss in foaming honey butter until lacquered—sweet, smoky, glossy as a tasting-menu side.",
    ingredients: ["carrots", "honey", "butter"],
    appetite: 4,
    ordinary: 5,
    fineDining: 4,
  },
  {
    line: "Cauliflower, butter, lemon: sear one thick steak in butter, baste with the browned foam, squeeze lemon over—nutty, charred, cut-it-with-a-fork tender.",
    ingredients: ["cauliflower", "butter", "lemon"],
    appetite: 4,
    ordinary: 5,
    fineDining: 5,
  },
  {
    line: "Pork chops, apples, butter: sear chops hard, cook apple wedges in the drippings with butter till caramel-edged—savory, jammy, old-school bistro.",
    ingredients: ["pork chops", "apples", "butter"],
    appetite: 5,
    ordinary: 4,
    fineDining: 4,
  },
  {
    line: "Bananas, butter, brown sugar: fry banana halves cut-side down till amber, spoon the bubbling caramel over—crisp edges, molten middle, steakhouse dessert.",
    ingredients: ["bananas", "butter", "brown sugar"],
    appetite: 5,
    ordinary: 5,
    fineDining: 3,
  },
  {
    line: "Leeks, butter, lemon: braise halved leeks cut-side down in butter till they slump and caramelize, finish with lemon—silky, sweet, quietly luxurious.",
    ingredients: ["leeks", "butter", "lemon"],
    appetite: 3,
    ordinary: 4,
    fineDining: 5,
  },
  {
    line: "Rice, eggs, scallions: fry yesterday's rice in a dry hot pan till grains crisp, fold in soft eggs and scallion greens—smoky, custardy, wok-kissed.",
    ingredients: ["rice", "eggs", "scallions"],
    appetite: 5,
    ordinary: 5,
    fineDining: 2,
  },
  {
    line: "Pears, butter, honey: roast pear halves cut-side down till the edges catch, glaze with honey butter—jammy, floral, patisserie-soft.",
    ingredients: ["pears", "butter", "honey"],
    appetite: 4,
    ordinary: 4,
    fineDining: 4,
  },
  {
    line: "Onions, butter, bread: cook onions in butter 40 slow minutes till mahogany, pile on toast crisped in the same pan—sweet, jammy, French-bistro deep.",
    ingredients: ["onions", "butter", "bread"],
    appetite: 4,
    ordinary: 5,
    fineDining: 4,
  },
];

// Criterion 3, specificity, is measured from the line itself: exact
// quantities, exact times, and a named technique verb all count.
const TECHNIQUES = [
  "untouched", "char", "brown butter", "baste", "smash", "low and slow",
  "blacken", "sear", "caramel", "dry hot pan", "dry-sear", "foaming", "jammy",
];

// Sensory payoff words: the result you can almost taste (criteria 2 and 5).
const SENSORY = [
  "glossy", "shattering", "silky", "crisp", "custardy", "molten",
  "lacquered", "smoky", "meaty", "nutty", "jammy", "fluffy",
];

function specificity(c: Candidate): number {
  const text = c.line.toLowerCase();
  let score = 0;
  if (/\d/.test(text)) score += 2; // an exact quantity or time
  if (/\d+\s*(min|minutes)/.test(text)) score += 2; // an exact cooking time
  for (const t of TECHNIQUES) if (text.includes(t)) score += 1;
  for (const s of SENSORY) if (text.includes(s)) score += 1;
  // All three ingredients must actually be named in the line.
  for (const ing of c.ingredients) {
    const head = ing.split(" ").pop() as string;
    if (text.includes(head.replace(/s$/, ""))) score += 1;
  }
  return score;
}

// Criterion 1 is a hard gate, not a score: one line, 1..160 characters,
// exactly three ingredients. Anything failing it can never win.
function valid(c: Candidate): boolean {
  return (
    c.line.length >= 1 &&
    c.line.length <= 160 &&
    !c.line.includes("\n") &&
    c.ingredients.length === 3 &&
    c.line.trim().length > 0
  );
}

function total(c: Candidate): number {
  // Weights follow the judge's order: appetite first, then specificity,
  // then ordinariness, then the fine-dining payoff.
  return (
    c.appetite * 100 +
    specificity(c) * 10 +
    c.ordinary * 5 +
    c.fineDining * 3 -
    Math.max(0, c.line.length - 150) // mild preference for a tight line
  );
}

const ranked = CANDIDATES.filter(valid)
  .map((c) => ({ c, score: total(c) }))
  .sort((a, b) => b.score - a.score || a.c.line.localeCompare(b.c.line));

if (ranked.length === 0) throw new Error("no valid candidate");

const winner = ranked[0].c.line;
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");
console.log(winner);
console.log(`(${winner.length} chars, score ${ranked[0].score})`);
