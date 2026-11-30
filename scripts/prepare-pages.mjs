import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const details = JSON.parse(readFileSync(new URL('../src/details.json', import.meta.url), 'utf8'));
const detailSlugs = [...Object.keys(details), 'contact', 'passport'];
for (const route of [...detailSlugs.map(slug => 'detail/' + slug), 'dewednesdaymap']) {
  const folder = 'dist/' + route;
  mkdirSync(folder, { recursive: true });
  copyFileSync('dist/index.html', folder + '/index.html');
}

copyFileSync('dist/index.html', 'dist/404.html');
writeFileSync('dist/.nojekyll', '');
writeFileSync('dist/CNAME', 'riaura.ai\n');
