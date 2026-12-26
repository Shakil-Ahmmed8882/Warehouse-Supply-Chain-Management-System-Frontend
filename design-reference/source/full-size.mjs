// One full-size picture (1440x900) per variant: node full-size.mjs <spec.mjs> [2,5]
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { chrome, shoot } = await import(pathToFileURL(`${os.homedir()}/.claude/skills/system-x-create-ui-variations/scripts/lib.mjs`).href);
const file = path.resolve(process.argv[2]); const spec = (await import(pathToFileURL(file).href)).default; const only = process.argv[3]?.split(',').map(Number);
const dir = path.join(path.dirname(path.dirname(file)), 'lab', spec.section, 'full'); fs.mkdirSync(dir, { recursive: true });
const { width, height } = spec.frame;
spec.variants.forEach((v, i) => { if (only && !only.includes(i + 1)) return;
  const name = `${String(i + 1).padStart(2, '0')}-${v.name.split(':')[0].toLowerCase().replace(/[^a-z]+/g, '-')}`; const html = path.join(dir, `${name}.html`);
  fs.writeFileSync(html, `<!doctype html><meta charset="utf-8"><base href="${pathToFileURL(path.dirname(file) + path.sep).href}"><link rel="stylesheet" href="${spec.fonts}"><style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:${width}px;height:${height}px;overflow:hidden}${spec.base}${v.css}</style><body>${v.html}</body>`);
  shoot(chrome(), html, path.join(dir, `${name}.png`), width, height, spec.wait); fs.unlinkSync(html); console.log(name); });
