/* Export an independent, editable GitHub Pages repository. */
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'build', 'quantumquintet.github.io');
const group = path.join(root, 'docs', 'group');
execFileSync(process.execPath, [path.join(__dirname, 'build-group.cjs')], { stdio: 'inherit' });
fs.mkdirSync(path.join(output, 'docs', 'photos'), { recursive: true });
fs.mkdirSync(path.join(output, 'scripts'), { recursive: true });

for (const name of ['index.html', 'research.html', 'people.html', 'publications.html', 'group.css', 'group.js', 'mark.svg', 'content.cjs']) {
  fs.copyFileSync(path.join(group, name), path.join(output, 'docs', name));
}
const { people } = require(path.join(group, 'content.cjs'));
for (const person of people.filter(person => person.photo)) {
  fs.copyFileSync(path.join(group, person.photo), path.join(output, 'docs', person.photo));
}
fs.writeFileSync(path.join(output, 'docs', '.nojekyll'), '');

const generator = fs.readFileSync(path.join(__dirname, 'build-group.cjs'), 'utf8')
  .replace("path.join(__dirname, '../docs/group')", "path.join(__dirname, '../docs')");
fs.writeFileSync(path.join(output, 'scripts', 'build-group.cjs'), generator);
const server = fs.readFileSync(path.join(__dirname, 'serve.mjs'), 'utf8')
  .replace('\\nGroup: http://127.0.0.1:${port}/group/', '');
fs.writeFileSync(path.join(output, 'scripts', 'serve.mjs'), server);
const checker = fs.readFileSync(path.join(__dirname, 'check.mjs'), 'utf8')
  .replace("'group/index.html'", "'research.html', 'people.html', 'publications.html'");
fs.writeFileSync(path.join(output, 'scripts', 'check.mjs'), checker);
fs.writeFileSync(path.join(output, 'package.json'), JSON.stringify({
  name: 'quantum-quintet', version: '1.0.0', private: true,
  description: 'The Quantum Quintet research group at Shanghai Jiao Tong University',
  scripts: { dev: 'node scripts/serve.mjs', build: 'node scripts/build-group.cjs', check: 'node scripts/check.mjs' }
}, null, 2) + '\n');
fs.writeFileSync(path.join(output, '.gitignore'), 'node_modules/\n.DS_Store\n');
fs.writeFileSync(path.join(output, 'README.md'), `# The Quantum Quintet

Our research group at Shanghai Jiao Tong University. This repository contains our website: research, people and publications.

## Edit and preview

Update people and papers in \`docs/content.cjs\`, page text in \`scripts/build-group.cjs\`, and styles in \`docs/group.css\`. Portraits live in \`docs/photos/\`; their framing is configured in the people catalog.

Run \`npm run build\` after editing the catalog or page text, then \`npm run check\`. Run \`npm run dev\` to preview at http://127.0.0.1:4173. Only Node.js is needed; there are no package dependencies.

## GitHub Pages

The website repository is https://github.com/quantumquintet/quantumquintet.github.io. Its Pages source is **Deploy from a branch → main → /docs**. Commit both editable sources and generated HTML when publishing changes.

The website is **https://quantumquintet.github.io/**. This export is a snapshot of the conference repository's copy; compare it with the standalone repository before replacing any newer work. The website uses relative links and needs no CNAME file.
`);
// Render the exported snapshot at its standalone /docs root, without legacy forwards.
execFileSync(process.execPath, [path.join(output, 'scripts', 'build-group.cjs')], { stdio: 'inherit' });
console.log(`Standalone repository exported to ${output}`);
