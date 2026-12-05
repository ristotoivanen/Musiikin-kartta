// Selaimen välimuisti käyttää myös jokaisen moduuli-importin omaa URL:ia.
// Päivitä ensin tuontien tunnisteet ja tiivistä sen jälkeen niitä käyttävä tiedosto.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const assets = fileURLToPath(new URL('../assets/', import.meta.url));
const modules = new Map();
const visiting = new Set();
const localJs = /^(\.\.?\/[^?#]+\.js)(?:\?v=[0-9a-f]+)?$/;

function importStrings(source) {
  const found = [];
  function visit(node) {
    let specifier;
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      specifier = node.moduleSpecifier;
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      specifier = node.arguments[0];
    }
    if (specifier && (ts.isStringLiteral(specifier) || ts.isNoSubstitutionTemplateLiteral(specifier))) {
      found.push(specifier);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return found;
}

function versionedModule(file) {
  if (modules.has(file)) return modules.get(file);
  if (visiting.has(file)) throw new Error(`Syklinen moduulituonti: ${relative(assets, file)}`);
  visiting.add(file);

  const original = readFileSync(file, 'utf8');
  const source = ts.createSourceFile(file, original, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  let updated = '';
  let offset = 0;
  for (const specifier of importStrings(source)) {
    const match = specifier.text.match(localJs);
    if (!match) continue;
    const [, href] = match;
    const target = resolve(dirname(file), href);
    const dep = versionedModule(target);
    updated += original.slice(offset, specifier.getStart(source) + 1) + href + '?v=' + dep.version;
    offset = specifier.getEnd() - 1;
  }
  updated += original.slice(offset);
  const version = createHash('sha256').update(updated).digest('hex').slice(0, 10);
  const result = { original, updated, version };
  visiting.delete(file);
  modules.set(file, result);
  return result;
}

for (const name of readdirSync(assets).filter(name => name.endsWith('.js'))) {
  versionedModule(join(assets, name));
}
const check = process.argv.includes('--tarkista');
for (const [file, { original, updated }] of modules) {
  if (original === updated) continue;
  if (check) {
    console.error(`Vanhentunut moduulituonnin tunniste: assets/${relative(assets, file)}`);
    process.exitCode = 1;
  } else {
    writeFileSync(file, updated);
  }
}
