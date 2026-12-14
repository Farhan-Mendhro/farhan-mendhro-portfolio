// Pre-launch check: lists every link in src/data/portfolio.ts that is still empty.
// Exit code 1 means "not ready to go live".
import { readFileSync } from 'node:fs';

const lines = readFileSync(new URL('../src/data/portfolio.ts', import.meta.url), 'utf8').split('\n');
const missing = [];
let current = '';
for (const line of lines) {
  const title = line.match(/^\s*title:\s*'([^']+)'/);
  if (title) current = title[1];
  const empty = line.match(/^\s*(linkedin|email|resume|credly|repoUrl):\s*'',?\s*(\/\/.*)?$/);
  if (empty) missing.push(empty[1] === 'repoUrl' ? `repoUrl for project "${current}"` : `links.${empty[1]}`);
}
if (missing.length) {
  console.log('Missing links in src/data/portfolio.ts:');
  missing.forEach((m) => console.log('  - ' + m));
  process.exit(1);
}
console.log('All links are filled in.');
