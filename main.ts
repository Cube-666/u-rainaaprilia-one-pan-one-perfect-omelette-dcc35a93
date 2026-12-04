// One Pan, One Perfect Omelette — make.fun bounty entry
// Competition: u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93
// The program writes one complete omelette recipe as plain text to
// /output/entry.txt. The sealed gate requires 1-1000 UTF-8 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `THE GOLDEN 3-EGG OMELETTE (serves 1)

You need: 3 large eggs, 2 tbsp milk, 1 tbsp cold butter, 1 tsp for the pan, 1/4 tsp fine salt, a pinch of pepper, 30 g Gruyere, 1 tbsp chives.

1. Whisk eggs, milk, salt and pepper 20 seconds, just until blended.
2. Melt the pan butter in a 20 cm non-stick pan, medium heat, 1 minute, until foaming, not brown.
3. Pour in the eggs. Stir slowly with a spatula 20 seconds, then leave 30 seconds to set.
4. Scatter cheese and chives over one half. Cook 45 seconds more on medium-low until the top is just set.
5. Fold, slide onto a warm plate, rest 30 seconds, serve.

Variations: (1) Smoky mushroom — swap cheese for 40 g sauteed mushrooms + smoked paprika. (2) Green garden — swap chives for basil and mint, Gruyere for goat cheese.

Tips: (1) Cold butter in the eggs keeps them creamy. (2) Pull the pan off the heat 10 seconds before the eggs look done; carry-over heat finishes them. (3) Gentle heat only — browned butter or high heat is what turns it rubbery.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
