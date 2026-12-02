// The Midnight Toast Recipe Contest — entry program.
//
// Writes one toast recipe (one slice of bread, four ordinary pantry
// ingredients) to /output/entry.txt. The recipe was chosen after comparing
// two candidates: the honey-chilli peanut crunch below beat a burnt-honey
// banana melt, which lost because banana is fresh fruit rather than a
// pantry staple, its flavours are softer and less surprising, and its
// burnt-honey step is easier for a first-time cook to get wrong.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Pantry ingredients (4): salted butter, crunchy peanut butter, runny honey,
// chilli flakes — plus one thick slice of white bread. No special equipment.
const RECIPE = `Midnight Honey-Chilli Peanut Crunch

Toast one thick slice of white bread in a dry pan until golden on both sides. While it is still hot, spread 1 tbsp salted butter so it melts into the crumb, then 2 tbsp crunchy peanut butter edge to edge. Drizzle 1 tsp runny honey in slow zigzags and scatter a pinch of chilli flakes over the top. The heat blooms in the honey, the peanut butter turns silky, and every bite is sweet, salty, crunchy and warm. Eat it standing up, over the sink, at midnight.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`Recipe is ${RECIPE.length} characters; must be 1-600.`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
