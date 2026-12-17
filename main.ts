const fs = require('node:fs');

const solution = `const fs = require('node:fs');

const data = JSON.parse(fs.readFileSync(0, 'utf8'));
const byId = new Map();
for (const item of data) {
  if (!byId.has(item.id)) byId.set(item.id, item);
}
const out = Array.from(byId.values()).sort((a, b) => Number(a.id) - Number(b.id));
process.stdout.write(JSON.stringify(out));
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', solution, 'utf8');
