const fs = require('node:fs');

const solution = `const fs = require('node:fs');

const data = JSON.parse(fs.readFileSync(0, 'utf8'));
const seen = new Map();
for (const item of data) {
  if (!seen.has(item.id)) seen.set(item.id, item);
}
const out = [...seen.values()].sort((a, b) => Number(a.id) - Number(b.id));
process.stdout.write(JSON.stringify(out));
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', solution, 'utf8');
