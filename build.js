import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
for (const file of ['index.html', 'styles.css', 'app.js', 'calc.js']) {
  await cp(file, `dist/${file}`);
}
console.log('Build static finalizat în dist/.');
