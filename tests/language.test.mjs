import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

// Use the project's TypeScript compiler without adding a test runner dependency.
const importTypeScript = async (relativePath) => {
  const source = await readFile(new URL(relativePath, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
};

const { resolveLanguage } = await importTypeScript('../src/locales/language.ts');
const { pt } = await importTypeScript('../src/locales/pt.ts');
const { en } = await importTypeScript('../src/locales/en.ts');
const shared = await importTypeScript('../src/data/portfolio.ts');

test('Portuguese browser variants select Portuguese', () => {
  for (const language of ['pt', 'pt-BR', 'pt-PT', 'pt-AO', 'PT-br']) {
    assert.equal(resolveLanguage(language), 'pt');
  }
});

test('Other or unavailable browser languages fall back to English', () => {
  for (const language of ['en-US', 'es', 'de-DE', 'ja-JP', '', undefined]) {
    assert.equal(resolveLanguage(language), 'en');
  }
});

test('A valid manual preference overrides browser detection', () => {
  assert.equal(resolveLanguage('pt-BR', 'en'), 'en');
  assert.equal(resolveLanguage('en-US', 'pt'), 'pt');
});

test('Invalid saved values do not override the browser language', () => {
  for (const saved of ['invalid', 'null', 'en-US', '', null]) {
    assert.equal(resolveLanguage('pt-BR', saved), 'pt');
    assert.equal(resolveLanguage('fr-FR', saved), 'en');
  }
});

const leafKeys = (value, prefix = '') => Object.entries(value).flatMap(([key, child]) => {
  const path = prefix ? `${prefix}.${key}` : key;
  return child !== null && typeof child === 'object' ? leafKeys(child, path) : [path];
});

test('Both languages cover the same interface and project content', () => {
  const { technologyLabels: ptLabels, ...ptContent } = pt;
  const { technologyLabels: enLabels, ...enContent } = en;
  assert.ok(ptLabels && enLabels);
  assert.deepEqual(leafKeys(ptContent).sort(), leafKeys(enContent).sort());
  for (const locale of [pt, en]) {
    for (const project of shared.experiences) assert.ok(locale.featured[project.id]?.summary);
    for (const project of shared.projects) assert.ok(locale.projects[project.id]?.description);
    for (const item of shared.education) assert.ok(locale.education[item.id]);
    for (const group of shared.skillGroups) assert.ok(locale.skillGroups[group.id]);
  }
});

test('The English interface identifies the Portuguese-language résumé', () => {
  assert.match(en.ui.resume, /Portuguese/);
  assert.match(en.ui.viewResume, /Portuguese/);
});
