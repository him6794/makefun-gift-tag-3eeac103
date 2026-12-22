import { writeFileSync, mkdirSync } from 'node:fs';

// One funny, original fictional Christmas gift tag. Gate: at most 120 characters.
const LINE =
  'TO: Neighbor who steals our driveway. FROM: Santa. CONTENTS: One parking spot. P.S. The reindeer saw everything.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
