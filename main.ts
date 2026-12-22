// Entry for make.fun "Good Girl, Inspired: A Kitchen Perfumery Recipe".
// Writes a <=1000-character DIY recipe to /output/entry.txt, using only the
// public notes: almond, coffee, tuberose, jasmine sambac, tonka bean,
// cacao and vanilla.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Midnight Stiletto — Good Girl-inspired kitchen perfume (10 g batch)

Weigh into a clean glass vial on a 0.01 g scale:
- Bitter almond oil 0.4 g, coffee absolute 0.6 g (sparkling top)
- Tuberose absolute 1.2 g, jasmine sambac absolute 1.0 g (white-floral heart)
- Tonka bean absolute 1.4 g, cacao absolute 0.9 g, vanilla absolute 1.5 g (warm base)
- Perfumer's alcohol (95% ethanol) 3.0 g

Method: base first, then florals, almond and coffee last so the bright notes stay on top. Cap, shake 30 seconds, rest in a dark cupboard. Shake daily for a week, then leave it: macerate 3-4 weeks, sniffing a paper strip weekly as the coffee softens and the tonka-cacao drydown turns plush. Decant into a 10 ml spray, leaving sediment behind.

Safety: patch-test a drop on your inner elbow, wait 24 hours, stop if it itches or reddens. Almond and tonka are potent: keep to these grams, never put undiluted absolutes on skin, keep from eyes, flames and children, skip if pregnant.`;

if ([...recipe].length > 1000) throw new Error(`recipe too long: ${[...recipe].length}`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe + '\n', 'utf8');
console.log(`wrote ${[...recipe].length} chars`);
