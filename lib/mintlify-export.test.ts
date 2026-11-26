import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEPLOY_CONFIG_SNIPPETS,
  DOC_GROUPS,
  ENV_AUTO_CONFIG_TEMPLATE,
  GENERATED_UNUL_README,
  UNUL_DOC_PAGES,
  UNUL_GAME_EXAMPLES,
} from './unul-docs-data';
import {
  buildMintlifyPackage,
  createMintlifyZipBytes,
  renderDocPageToMdx,
} from './mintlify-export';

test('renders Mintlify MDX with frontmatter, callouts, and code blocks', () => {
  const gamePage = UNUL_DOC_PAGES.find((p) => p.slug === 'contoh-game-tui-gui');
  assert.ok(gamePage, 'contoh-game-tui-gui page must exist');
  const mdx = renderDocPageToMdx(gamePage);
  assert.ok(mdx.startsWith('---\ntitle: "Contoh Game TUI & Aplikasi GUI UNUL"'));
  assert.ok(mdx.includes('<Tip>'));
  assert.ok(mdx.includes('<Note>Referensi kode sumber'));
  assert.equal(UNUL_GAME_EXAMPLES.length, 5);
});

test('builds complete Mintlify MDX package and valid PKZIP archive', () => {
  const files = buildMintlifyPackage({
    name: 'UNUL Official Docs',
    primaryColor: '#0D9373',
    githubRepo: 'https://github.com/wisatamasalalu/unul',
    pages: UNUL_DOC_PAGES,
    groups: DOC_GROUPS,
    readmeContent: GENERATED_UNUL_README,
    githubWorkflowYaml: DEPLOY_CONFIG_SNIPPETS.github.code,
    envExampleContent: ENV_AUTO_CONFIG_TEMPLATE,
  });

  // 4 core config/deploy files + 15 MDX pages = 19 files
  assert.equal(files.length, UNUL_DOC_PAGES.length + 4);
  assert.ok(files.some((f) => f.path === 'docs.json'));
  assert.ok(files.some((f) => f.path === 'README.md'));
  assert.ok(files.some((f) => f.path === '.env.example'));
  assert.ok(files.some((f) => f.path === 'contoh-game-tui-gui.mdx'));

  const zip = createMintlifyZipBytes(files);
  // Check PKZIP local header magic bytes PK\x03\x04
  assert.equal(zip[0], 0x50);
  assert.equal(zip[1], 0x4b);
  assert.equal(zip[2], 0x03);
  assert.equal(zip[3], 0x04);
  // Check EOCD magic bytes PK\x05\x06 at end - 22
  const eocdOffset = zip.length - 22;
  assert.equal(zip[eocdOffset], 0x50);
  assert.equal(zip[eocdOffset + 1], 0x4b);
  assert.equal(zip[eocdOffset + 2], 0x05);
  assert.equal(zip[eocdOffset + 3], 0x06);
});
