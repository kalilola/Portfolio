import { mkdir, readFile, copyFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const files = new Set(['index.html', 'styles.css', 'script.js']);
for (const match of html.matchAll(/(?:src|data-src)="([^"]+)"/g)) {
  const source = match[1];
  if (!/^(?:https?:|data:|\/\/)/i.test(source)) files.add(source);
}

for (const file of files) {
  const source = path.resolve(root, file);
  if (!source.startsWith(root + path.sep)) throw new Error(`Invalid path: ${file}`);
  const output = path.join(root, 'dist', file);
  await mkdir(path.dirname(output), { recursive: true });
  await copyFile(source, output);
}
console.log('Portfolio ready in dist/');
