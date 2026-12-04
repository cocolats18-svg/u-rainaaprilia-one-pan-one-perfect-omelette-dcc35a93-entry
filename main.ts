import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `THE GOLDEN HERB OMELETTE

You need:
3 large eggs, 1 tbsp cold water, 1/4 tsp fine salt, a pinch of black pepper, 1 tbsp butter, 40 g grated Gruyere, 1 tbsp each chopped chives and parsley.

Method:
1. Whisk eggs, water, salt and pepper 20 seconds until smooth.
2. Melt butter in a 20 cm nonstick pan over medium heat, 1 minute, until foaming.
3. Pour in the eggs, stir gently 20 seconds, then leave to set 30 seconds.
4. Scatter cheese and herbs over one half; cook 30 seconds more until just glossy.
5. Fold in half, slide onto a warm plate and serve at once.

Variations:
- Mushroom and thyme: fry 60 g sliced mushrooms in the butter 3 minutes first.
- Smoked salmon and dill: swap cheese for 40 g smoked salmon, chives for dill.

Tips:
1. Medium heat only: high heat browns the eggs and turns them rubbery.
2. Take the pan off the heat while the top is glossy; it finishes on the plate.
3. Whisked-in water makes steam that keeps it fluffy.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
