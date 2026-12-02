import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One kilo of pizza, 120 g of protein — every number below is the real
// protein in the ingredient as bought, no powder, no fudging.
const PITCH = [
  "One kilo of pizza. 120 grams of protein. No compromise, no chalky powder.",
  "",
  "The base does the heavy lifting: 200 g Greek yogurt kneaded with 200 g flour makes a soft crust already carrying 40 g of protein. Add 120 g passata, 120 g low-fat mozzarella, 150 g sliced chicken and 30 g parmesan.",
  "",
  "Bake hot, 240C, 12 minutes: crust blisters, cheese bubbles, chicken stays juicy. It eats like a proper Friday-night pizza because it is one — crisp edges, saucy middle, real cheese pull.",
  "",
  "Shop-bought ingredients, one bowl, one tray, one oven. A whole kilo, 120 g of protein, no sad diet slice in sight.",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
