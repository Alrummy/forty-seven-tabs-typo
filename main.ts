// Writes the entry text to entry.txt under MAKEFUN_OUTPUT_DIR (default /output).
const fs = require('fs');
const path = require('path');

// The joke: one typo, forty-seven open tabs, and every false lead along the way.
const text =
  'I opened 47 tabs to fix one typo because tab 1 blamed the CSS, ' +
  'tab 12 blamed the cache, and by tab 47 I was reading a 2019 forum ' +
  'thread about whether semicolons cause divorce.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
