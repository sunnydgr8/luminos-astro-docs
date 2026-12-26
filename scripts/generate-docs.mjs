#!/usr/bin/env node
/**
 * Generate Starlight section/block reference pages from LuminOS Liquid schemas.
 * Preserves content between <!-- MANUAL:START --> and <!-- MANUAL:END -->.
 * Also writes src/data/reference.json: the sidebar lists and the permanent /help/ addresses.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { descriptions, guides, internal, productBlocks, removedPages, where } from './reference-data.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_ROOT = path.resolve(__dirname, '..');
const THEME_ROOT = path.resolve(
  process.env.LUMINOS_THEME_PATH || path.join(DOCS_ROOT, '..', 'LuminOS New')
);
const SECTIONS_OUT = path.join(DOCS_ROOT, 'src', 'content', 'docs', 'sections');

const DATA_OUT = path.join(DOCS_ROOT, 'src', 'data', 'reference.json');

// Blocks whose file name starts with "_" are parts of another feature. Only these get their own page.
const PART_INCLUDE =
  /lumin|quantity-break|frequently-bought|sibling|free-shipping|mega-menu|waitlist|cart-drawer|gift|size-chart|preorder|purchase-options|cost-per-use|delivery-estimator|product-countdown|comparison-slider|swatches|sticky-add-to-cart|product-custom-property|product-badges|wishlist|featured-collection-pro/i;

const MANUAL_START = '<!-- MANUAL:START -->';
const MANUAL_END = '<!-- MANUAL:END -->';

function stripJsonComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}

function loadTranslations() {
  const localePath = path.join(THEME_ROOT, 'locales', 'en.default.schema.json');
  if (!fs.existsSync(localePath)) return {};
  try {
    return JSON.parse(stripJsonComments(fs.readFileSync(localePath, 'utf8')));
  } catch (err) {
    console.warn('Could not parse en.default.schema.json:', err.message);
    return {};
  }
}

function getByPath(obj, dotted) {
  return dotted.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

function resolveLabel(value, translations) {
  if (typeof value !== 'string') return value == null ? '' : String(value);
  if (!value.startsWith('t:')) return value;
  const key = value.slice(2);
  const found = getByPath(translations, key);
  return typeof found === 'string' ? found : key.split('.').pop() || value;
}

function extractSchema(liquidSource) {
  const match = liquidSource.match(/\{%\s*schema\s*%\}([\s\S]*?)\{%\s*endschema\s*%\}/i);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch (err) {
    return { __parseError: err.message };
  }
}

function detectRequirements(schema, liquidSource) {
  const blob = `${JSON.stringify(schema)}\n${liquidSource}`.toLowerCase();
  const notes = [];
  if (blob.includes('lumin discount') || blob.includes('lumin_discount')) {
    notes.push('Needs the [Lumin Discount App](/guides/lumin-discount-app/) for discounts at checkout');
  }
  if (blob.includes('lumin kit') || blob.includes('app proxy') || blob.includes('/apps/lumin')) {
    notes.push('Lumin Kit app');
  }
  if (blob.includes('metaobject') || blob.includes('lumin_review')) {
    notes.push('Uses Shopify metaobjects');
  }
  if (blob.includes('metafield')) {
    notes.push('Can use product or shop metafields');
  }
  return [...new Set(notes)];
}

function escapeCell(text) {
  return String(text ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\n+/g, ' ')
    .trim();
}

const TYPE_TEXT = {
  article: 'Blog post', blog: 'Blog', checkbox: 'On or off', collection: 'Collection', collection_list: 'Collections',
  color: 'Colour', color_background: 'Colour or gradient', color_palette: 'Colour palette', color_scheme: 'Colour scheme',
  font_picker: 'Font', html: 'HTML', image_picker: 'Image', inline_richtext: 'Text', link_list: 'Menu', liquid: 'Liquid code',
  metaobject: 'Metaobject entry', metaobject_list: 'Metaobject entries', number: 'Number', page: 'Page', product: 'Product',
  product_list: 'Products', richtext: 'Text', text: 'Text', textarea: 'Text', text_alignment: 'Left, centre or right',
  url: 'Link', video: 'Video', video_url: 'YouTube or Vimeo link',
};

function choices(setting, translations) {
  if (setting.options) {
    const labels = setting.options.map((o) => resolveLabel(o.label, translations));
    return labels.length > 12 ? `${labels.slice(0, 10).join(', ')} and ${labels.length - 10} more` : labels.join(', ');
  }
  if (setting.type === 'range') return `${setting.min} to ${setting.max}${setting.unit ? ` ${setting.unit}` : ''}`;
  return TYPE_TEXT[setting.type] || setting.type.replaceAll('_', ' ');
}

// Admin and editor links only work inside Shopify, so those keep their text only.
function infoText(info, translations) {
  return resolveLabel(info, translations)
    .replace(/\[([^\]]+)\]\(\/[^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '');
}

function safe(text) {
  return escapeCell(text).replace(/</g, '&lt;').replace(/\*/g, '\\*').replace(/_/g, '\\_');
}

function settingsTable(settings, translations) {
  const groups = [{ title: '', rows: [] }];
  for (const setting of settings || []) {
    if (!setting || setting.type === 'paragraph') continue;
    if (setting.type === 'header') {
      groups.push({ title: resolveLabel(setting.content, translations), rows: [] });
      continue;
    }
    const label = resolveLabel(setting.label || setting.id || setting.type, translations);
    const info = setting.info ? `. ${escapeCell(infoText(setting.info, translations)).replace(/</g, '&lt;')}` : '';
    groups.at(-1).rows.push(`| ${safe(label)} | ${safe(choices(setting, translations))}${info} |`);
  }
  // Almost every section has the same 30 divider settings, so one line covers them.
  const isDivider = (g) => /^(Top|Bottom) divider$/.test(g.title);
  const dividers = groups.some((g) => isDivider(g) && g.rows.length);
  const used = groups.filter((g) => g.rows.length && !isDivider(g));
  if (!used.length) return 'This feature has no settings of its own.';
  const tables = used
    .map((g) => `${g.title ? `### ${g.title}\n\n` : ''}| Setting | Choices |\n| --- | --- |\n${g.rows.join('\n')}`)
    .join('\n\n');
  return dividers ? `${tables}\n\nUnder **Top divider** and **Bottom divider**, you can also add a shaped edge or a line, such as a wave.` : tables;
}

function blocksList(blocks, translations, names) {
  const lines = [];
  for (const block of blocks || []) {
    if (block.type === '@theme') lines.push('- Most theme blocks, such as text, images and buttons');
    else if (block.type === '@app') lines.push('- Blocks from your apps');
    else if (!internal.has(`block-${block.type}`)) {
      const page = `block-${block.type}`;
      const name = block.name ? resolveLabel(block.name, translations) : names.get(page) || block.type;
      lines.push(hasPage(page) && names.has(page) ? `- [${name}](/sections/${page}/)` : `- **${name}**`);
    }
  }
  return [...new Set(lines)].join('\n');
}

function hasPage(page) {
  return !internal.has(page) && (!page.startsWith('block-_') || PART_INCLUDE.test(page.slice(6)));
}

const PLACES = { header: 'header group', footer: 'footer group', 'custom.overlay': 'Overlay group' };
const TEMPLATES = { product: 'a product page', collection: 'a collection page', page: 'a page', 404: 'the 404 page', password: 'the password page' };

function whereToFind({ page, handle, kind, schema, title, translations, parents }) {
  if (where[page]) return where[page];
  if (handle.startsWith('_')) {
    const list = parents.get(page) || [];
    return list.length
      ? `It’s part of ${list.slice(0, 3).map((n) => `**${n}**`).join(' or ')}. Open that in the theme editor and select **${title}**.`
      : `Open the feature it belongs to in the theme editor and select **${title}**.`;
  }
  const presets = [...new Set((schema.presets || []).map((p) => resolveLabel(p.name, translations)))];
  if (!presets.length) return `It’s already on its own page. Open that page in the theme editor and select **${title}**.`;
  const pick = presets.includes(title)
    ? `choose **${title}**`
    : `choose ${presets.length > 1 ? `a design, such as **${presets[0]}** or **${presets[1]}**` : `**${presets[0]}**`}`;
  if (kind === 'block') {
    if (handle.startsWith('advertorial-')) return `In the theme editor, open the [Advertorial review](/sections/advertorial-review/) section on a page. Click **Add block** and ${pick}.`;
    if (productBlocks.has(handle)) return `In the theme editor, open a product page. Under **Product information → Details**, click **Add block** and ${pick}.`;
    return `In the theme editor, open a section that has **Add block**, click it and ${pick}.`;
  }
  const templates = (schema.enabled_on?.templates || []).filter((x) => TEMPLATES[x]).map((x) => TEMPLATES[x]);
  const groups = (schema.enabled_on?.groups || []).filter((x) => PLACES[x]).map((x) => PLACES[x]);
  if (templates.length) return `In the theme editor, open ${templates.join(' or ')}. Click **Add section** and ${pick}.`;
  if (groups.length && !schema.enabled_on?.templates) return `In the theme editor, find the ${groups.join(' or ')}. Click **Add section** there and ${pick}.`;
  return `In the theme editor, open the page you want. Click **Add section** and ${pick}.`;
}

function extractManual(existing) {
  if (!existing) return '';
  const start = existing.indexOf(MANUAL_START);
  const end = existing.indexOf(MANUAL_END);
  if (start === -1 || end === -1 || end < start) return '';
  return existing.slice(start, end + MANUAL_END.length);
}

// Empty manual area: nothing merchant-facing until someone writes real tips.
function defaultManual() {
  return `${MANUAL_START}\n${MANUAL_END}`;
}

// The old template shipped a "VIDEO_ID" placeholder that rendered on the live site.
function isPlaceholderManual(manual) {
  return !manual || manual.includes('VIDEO_ID') || !manual.replace(MANUAL_START, '').replace(MANUAL_END, '').trim();
}

function buildPage({ page, handle, kind, schema, liquidSource, translations, manual, names, parents }) {
  const title = resolveLabel(schema.name || handle, translations);
  const requirements = detectRequirements(schema, liquidSource);
  const about = descriptions[page] || `The **${title}** ${kind} of the LuminOS theme.`;
  const blocks = blocksList(schema.blocks, translations, names);
  const parts = [about];
  if (guides[page]) parts.push(`:::tip[Step-by-step guide]\nFor the full setup, see the [guide](/guides/${guides[page]}).\n:::`);
  parts.push(`## Where to find it\n\n${whereToFind({ page, handle, kind, schema, title, translations, parents })}`);
  if (requirements.length) parts.push(`:::note[Good to know]\n${requirements.join('. ')}.\n:::`);
  parts.push(`## Settings\n\n${settingsTable(schema.settings, translations)}`);
  if (blocks) parts.push(`## Blocks you can add\n\n${blocks}`);
  parts.push(manual || defaultManual());

  return `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify((descriptions[page] || `Settings of the LuminOS ${title} ${kind}`).split('. ')[0].replace(/\.$/, ''))}
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

${parts.join('\n\n')}
`;
}

function listLiquidFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.liquid') && !f.startsWith('.'))
    .map((f) => path.join(dir, f));
}

function readFile(filePath, kind) {
  // Starlight skips files that start with "_", so the blank section needs another name.
  const file = path.basename(filePath, '.liquid');
  const handle = file === '_blocks' ? 'blank-section' : file;
  const page = kind === 'block' ? `block-${handle}` : handle;
  const liquidSource = fs.readFileSync(filePath, 'utf8');
  const schema = extractSchema(liquidSource);
  if (!schema) return null;
  if (schema.__parseError) throw new Error(`Schema parse error in ${kind}/${handle}: ${schema.__parseError}`);
  return { page, handle, kind, schema, liquidSource };
}

function writePage(item, context) {
  // Use .md (not .mdx) so HTML MANUAL markers and raw tables parse reliably.
  const outPath = path.join(SECTIONS_OUT, `${item.page}.md`);
  const existingManual = extractManual(fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '');
  // The guide link is written from reference-data.mjs, so an old "see the guide" line isn't needed twice.
  const body = existingManual.replace(MANUAL_START, '').replace(MANUAL_END, '').replace(/^##.*$/gm, '').trim();
  const onlyGuideLink = guides[item.page] && body.includes('](/guides/') && !body.includes('\n');
  const manual = isPlaceholderManual(existingManual) || onlyGuideLink ? defaultManual() : existingManual;
  fs.writeFileSync(outPath, buildPage({ ...item, ...context, manual }), 'utf8');
}

// Permanent short addresses the theme editor links to: /help/coupon/. Once a theme version that uses
// an address is released, never remove or rename it. Change only where it goes.
function helpAddresses(items) {
  const before = fs.existsSync(DATA_OUT) ? JSON.parse(fs.readFileSync(DATA_OUT, 'utf8')).help : {};
  const taken = new Map(Object.entries(before).map(([slug, { page }]) => [page, slug]));
  const sections = new Set(items.filter((i) => i.kind === 'section').map((i) => i.handle));
  const goal = (page) => (guides[page] ? `/guides/${guides[page]}` : `/sections/${page}/`);
  const help = {};
  for (const [slug, { page }] of Object.entries(before)) {
    const now = items.some((i) => i.page === page) ? page : removedPages[page];
    if (!now) throw new Error(`/help/${slug} is already in use, but ${page} is gone. Add it to removedPages.`);
    help[slug] = { page, url: goal(now) };
  }
  for (const { page, handle, kind } of items) {
    if (taken.has(page)) continue;
    let slug = handle.replace(/^_+/, '');
    if (kind === 'block' && (sections.has(slug) || help[slug])) slug += '-block';
    if (help[slug]) throw new Error(`Two features want /help/${slug}`);
    help[slug] = { page, url: goal(page) };
  }
  return Object.fromEntries(Object.entries(help).sort(([a], [b]) => a.localeCompare(b)));
}

function main() {
  if (!fs.existsSync(THEME_ROOT)) {
    console.error(`Theme not found at: ${THEME_ROOT}`);
    console.error('Set LUMINOS_THEME_PATH to the LuminOS New theme directory.');
    process.exit(1);
  }

  fs.mkdirSync(SECTIONS_OUT, { recursive: true });
  const translations = loadTranslations();
  const all = [
    ...listLiquidFiles(path.join(THEME_ROOT, 'sections')).map((f) => readFile(f, 'section')),
    ...listLiquidFiles(path.join(THEME_ROOT, 'blocks')).map((f) => readFile(f, 'block')),
  ].filter(Boolean);
  const names = new Map(all.map((i) => [i.page, resolveLabel(i.schema.name || i.handle, translations)]));
  const parents = new Map();
  for (const item of all) {
    for (const block of item.schema.blocks || []) {
      const key = `block-${block.type}`;
      if (!parents.has(key)) parents.set(key, []);
      if (!parents.get(key).includes(names.get(item.page))) parents.get(key).push(names.get(item.page));
    }
  }

  const items = all.filter((i) => hasPage(i.page));
  for (const item of items) {
    writePage(item, { translations, names, parents });
    if (!descriptions[item.page] && !item.handle.startsWith('_')) console.warn(`No description yet: ${item.page}`);
  }
  const generated = new Set(items.map((i) => i.page));

  const list = (kind) =>
    items
      .filter((i) => i.kind === kind)
      .map((i) => ({ label: names.get(i.page), slug: `sections/${i.page}` }))
      .sort((a, b) => a.label.localeCompare(b.label) || a.slug.localeCompare(b.slug));
  const redirects = Object.fromEntries(Object.entries(removedPages).map(([from, to]) => [`/sections/${from}`, `/sections/${to}/`]));
  fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
  fs.writeFileSync(
    DATA_OUT,
    `${JSON.stringify({ sections: list('section'), blocks: list('block'), redirects, help: helpAddresses(items) }, null, 2)}\n`
  );

  // Remove pages for sections/blocks that no longer exist in the theme.
  // Pages with hand-written MANUAL content are kept and reported instead.
  const removed = [];
  for (const file of fs.readdirSync(SECTIONS_OUT)) {
    if (!/\.mdx?$/.test(file)) continue;
    const name = file.replace(/\.mdx?$/, '');
    if (generated.has(name)) continue;
    const filePath = path.join(SECTIONS_OUT, file);
    if (isPlaceholderManual(extractManual(fs.readFileSync(filePath, 'utf8')))) {
      fs.unlinkSync(filePath);
      removed.push(file);
    } else {
      console.warn(`Stale page kept (has manual content): ${file}`);
    }
  }

  console.log(`Generated ${generated.size} pages into src/content/docs/sections/ from ${THEME_ROOT}`);
  if (removed.length) console.log(`Removed ${removed.length} stale pages: ${removed.join(', ')}`);
}

main();
