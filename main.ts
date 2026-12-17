import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Iced Matcha Latte
4g ceremonial matcha
60g water, 75°C
180g cold milk
10g honey/sugar syrup
120g ice

Sift matcha into a bowl. Whisk with 20g water into a smooth paste, then whisk in the other 40g in a brisk M motion, 20 seconds, until frothy. Fill a glass with ice, add milk and sweetener, stir. Pour matcha slowly over a spoon's back so it layers on top; stir to drink.
Tip: 75°C water whisks smooth without the bitterness of boiling water.
`;

const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
