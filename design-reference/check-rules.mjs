// Fails on the borders the owner never wants: dark or bold. Run before showing a drawing or a screen.
// Usage: node design-reference/check-rules.mjs [file or folder ...]
import fs from 'node:fs';
import path from 'node:path';

const rules = [
  // Drawings: a border or outline drawn in ink or another dark colour.
  { in: /\.mjs$/, find: /(?:border|outline)[a-z-]*:[^;"'`}]*#(?:000|111|222|333|444|555)\b/g },
  // App: ink borders and rings, or a line thicker than 1px.
  { in: /\.(tsx|ts|css)$/, find: /(?<![\w-])(?:(?:border|ring|outline)(?:-[trblxy])?-ink|border(?:-[trblxy])?-[248])(?![\w-])/g },
];

const roots = process.argv.slice(2).length ? process.argv.slice(2) : ['design-reference/source', 'src'];
const files = roots.flatMap((root) =>
  fs.statSync(root).isFile()
    ? [root]
    : fs.readdirSync(root, { recursive: true }).map((name) => path.join(root, name)),
);

let found = 0;
for (const file of files) {
  const rule = rules.find((r) => r.in.test(file));
  // Older sheets of screens that were settled before this rule are left alone.
  if (!rule || /[\\/](app-|company-|hero-|confirm-sale|approve-purchase|receive-goods|receive-saved-|receive-quality-variants)/.test(file)) continue;
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
    for (const hit of line.match(rule.find) ?? []) {
      found += 1;
      console.log(`${file.replaceAll('\\', '/')}:${index + 1}  ${hit}`);
    }
  });
}
console.log(found ? `\n${found} dark or bold border(s).` : 'No dark or bold borders.');
process.exit(found ? 1 : 0);
