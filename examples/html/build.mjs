import { readFile, writeFile } from 'node:fs/promises';

const [template, engine, image] = await Promise.all([
  readFile(new URL('./demo.template.html', import.meta.url), 'utf8'),
  readFile(new URL('../../liquid-glass.js', import.meta.url), 'utf8'),
  readFile(new URL('../../assets/clarity.webp', import.meta.url)),
]);

const html = template
  .replace('@@ENGINE@@', () => engine.replace(/<\/script/gi, '<\\/script'))
  .replace('@@IMAGE@@', () => `data:image/webp;base64,${image.toString('base64')}`);

await writeFile(new URL('../../demo.html', import.meta.url), html);
