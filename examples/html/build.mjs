import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const [template, engine, image] = await Promise.all([
  readFile(new URL('./demo.template.html', import.meta.url), 'utf8'),
  readFile(new URL('../../liquid-glass.js', import.meta.url), 'utf8'),
  readFile(new URL('../../assets/clarity.webp', import.meta.url)),
]);

const html = template
  .replace('@@ENGINE@@', () => engine.replace(/<\/script/gi, '<\\/script'))
  .replace('@@IMAGE@@', () => `data:image/webp;base64,${image.toString('base64')}`);

await writeFile(new URL('../../demo.html', import.meta.url), html);

const lab = await readFile(new URL('./lab.template.html', import.meta.url), 'utf8');
const cwd = fileURLToPath(new URL('.', import.meta.url));
const controls = await build({
  absWorkingDir: cwd,
  entryPoints: ['controls.jsx'],
  nodePaths: [cwd + 'node_modules'],
  bundle: true,
  jsx: 'automatic',
  minify: true,
  write: false,
});
const css = execFileSync('./node_modules/.bin/tailwindcss', ['-i', '-', '--minify'], {
  cwd, encoding: 'utf8',
  input: `@import "tailwindcss" source(none);
    @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
    @source "../../context/liquid-glass-ui/source/components/liquid-glass";
    @source "./gallery.jsx";
    @source "./kit.jsx";
    @source "./controls.jsx";`,
});
const license = await readFile(new URL('../../context/liquid-glass-ui/LICENSE', import.meta.url), 'utf8');
await writeFile(new URL('../../lab.html', import.meta.url), lab
  .replace('@@CSS@@', () => css)
  .replace('@@CONTROLS@@', () => `/* ${license} */\n${controls.outputFiles[0].text}`)
  .replace('@@ENGINE@@', () => engine.replace(/<\/script/gi, '<\\/script'))
  .replace('@@IMAGE@@', () => `data:image/webp;base64,${image.toString('base64')}`));
