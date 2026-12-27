import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const htmlFiles = ['timeline.html', 'compare.html'];
const markdownFiles = ['README.md', 'TIMELINE.md', 'STAYING_FRESH.md'];
const textFiles = [
  ...markdownFiles,
  ...htmlFiles,
  'LICENSE',
  '.gitignore',
  '.gitattributes',
  '.editorconfig',
  'tools/check.mjs',
  '.github/workflows/ci.yml',
  '.github/workflows/pages.yml',
  '.github/dependabot.yml',
];

const pathLeakPattern = /file:\/\/\/|[A-Za-z]:\\Users\\|\/Users\/|\/home\//;
const urlPattern = /https?:\/\/[^\s"'<>)]+/g;
const allowedSvgNs = 'http://www.w3.org/2000/svg';
const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;

const failures = [];
let scriptCount = 0;
let linkCount = 0;
let screenshotCount = 0;
let tlSummary = '';
let cmpSummary = '';

function fullPath(rel) {
  return path.join(root, rel);
}

function readText(rel) {
  const target = fullPath(rel);
  if (!fs.existsSync(target)) {
    failures.push(`missing file: ${rel}`);
    return null;
  }
  return fs.readFileSync(target, 'utf8');
}

function stripFencedCodeBlocks(markdown) {
  const lines = markdown.split('\n');
  const out = [];
  let fence = null;

  for (const line of lines) {
    const match = line.match(/^\s*(`{3,}|~{3,})/);
    if (match) {
      const marker = match[1][0];
      if (!fence) {
        fence = marker;
      } else if (marker === fence) {
        fence = null;
      }
      continue;
    }
    if (!fence) {
      out.push(line);
    }
  }
  return out.join('\n');
}

function parseLinkTarget(raw) {
  let target = raw.trim();
  if (target.startsWith('<') && target.endsWith('>')) {
    target = target.slice(1, -1).trim();
  } else {
    target = target.split(/\s+/)[0];
  }
  return target;
}

function extractInlineScripts(html) {
  const scripts = [];
  const scriptRegex = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = scriptRegex.exec(html)) !== null) {
    const openTag = match[0].slice(0, match[0].indexOf('>') + 1);
    if (/\bsrc\s*=/i.test(openTag)) continue;
    scripts.push(match[1]);
  }
  return scripts;
}

// 1. HTML viewers: existence, inline script syntax, offline URLs, path leaks, data integrity
for (const rel of htmlFiles) {
  const html = readText(rel);
  if (html === null) continue;

  const scripts = extractInlineScripts(html);
  scripts.forEach((code, idx) => {
    scriptCount += 1;
    try {
      new Function(code);
    } catch (err) {
      failures.push(`${rel}: inline script #${idx + 1} syntax error: ${err.message}`);
    }
  });

  const leak = html.match(pathLeakPattern);
  if (leak) {
    failures.push(`${rel}: local path leak matched "${leak[0]}"`);
  }

  const urls = html.match(urlPattern) || [];
  for (const url of urls) {
    if (url !== allowedSvgNs) {
      failures.push(`${rel}: unexpected external URL "${url}"`);
    }
  }

  if (rel === 'timeline.html') {
    const mainScript = scripts.find(s => s.includes('const ERAS = '));
    if (!mainScript) {
      failures.push('timeline.html: could not locate data script containing "const ERAS ="');
    } else {
      const start = mainScript.indexOf('const ERAS = ');
      const end = mainScript.indexOf('const CH_NUM = ', start);
      if (start < 0 || end < 0) {
        failures.push('timeline.html: could not isolate data declarations (ERAS..CH_NUM)');
      } else {
        try {
          const data = new Function(
            mainScript.slice(start, end) + '; return { ERAS, THREADS, EVENTS, ART, CHAPTERS };'
          )();
          const { ERAS, THREADS, EVENTS, ART, CHAPTERS } = data;
          if (ERAS.length !== CHAPTERS.length) {
            failures.push(`timeline.html: ERAS (${ERAS.length}) != CHAPTERS (${CHAPTERS.length})`);
          }
          for (const [name, cells] of Object.entries(THREADS)) {
            if (!Array.isArray(cells) || cells.length !== ERAS.length) {
              failures.push(
                `timeline.html: THREADS["${name}"] length ${Array.isArray(cells) ? cells.length : 'non-array'} != ERAS (${ERAS.length})`
              );
            }
          }
          EVENTS.forEach((ev, i) => {
            const [col, , title, , tags] = ev;
            if (!Number.isInteger(col) || col < 0 || col >= ERAS.length) {
              failures.push(`timeline.html: EVENTS[${i}] ("${title}") invalid era index ${col}`);
            }
            for (const tag of tags) {
              if (!Object.prototype.hasOwnProperty.call(THREADS, tag)) {
                failures.push(`timeline.html: EVENTS[${i}] ("${title}") unknown thread tag "${tag}"`);
              }
            }
          });
          CHAPTERS.forEach(([pic], col) => {
            if (pic !== null && !Object.prototype.hasOwnProperty.call(ART, pic)) {
              failures.push(`timeline.html: CHAPTERS[${col}] references missing ART["${pic}"]`);
            }
          });
          tlSummary = `${ERAS.length} eras/${EVENTS.length} beats/${Object.keys(THREADS).length} threads`;
        } catch (err) {
          failures.push(`timeline.html: failed to evaluate data declarations: ${err.message}`);
        }
      }
    }
  }

  if (rel === 'compare.html') {
    const mainScript = scripts.find(s => s.includes('const G = ['));
    if (!mainScript) {
      failures.push('compare.html: could not locate data script containing "const G = ["');
    } else {
      const start = mainScript.indexOf('const ART = ');
      const end = mainScript.indexOf('const el = ', start);
      if (start < 0 || end < 0) {
        failures.push('compare.html: could not isolate data declarations (ART..G)');
      } else {
        try {
          const { ART, G } = new Function(mainScript.slice(start, end) + '; return { ART, G };')();
          G.forEach((entry, i) => {
            const [name, , , artKey] = entry;
            if (!artKey || !Object.prototype.hasOwnProperty.call(ART, artKey)) {
              failures.push(`compare.html: G[${i}] ("${name}") missing ART key "${artKey}"`);
            }
          });
          cmpSummary = `${G.length} compare entries`;
        } catch (err) {
          failures.push(`compare.html: failed to evaluate data declarations: ${err.message}`);
        }
      }
    }
  }
}

// 2. Markdown files: existence, no local path leaks, relative links resolve
let readmeText = '';
for (const rel of markdownFiles) {
  const md = readText(rel);
  if (md === null) continue;
  if (rel === 'README.md') readmeText = md;

  const leak = md.match(pathLeakPattern);
  if (leak) {
    failures.push(`${rel}: local path leak matched "${leak[0]}"`);
  }

  const scannable = stripFencedCodeBlocks(md);
  const baseDir = path.dirname(fullPath(rel));
  let match;
  linkPattern.lastIndex = 0;
  while ((match = linkPattern.exec(scannable)) !== null) {
    const target = parseLinkTarget(match[1]);
    if (
      !target ||
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:') ||
      target.startsWith('#')
    ) {
      continue;
    }

    const filePart = target.split('#')[0];
    if (!filePart) continue;

    linkCount += 1;
    const resolved = path.resolve(baseDir, decodeURIComponent(filePart));
    if (!fs.existsSync(resolved)) {
      failures.push(`${rel}: broken relative link "${target}"`);
    }
  }
}

// 3. Orphaned screenshots check
const shotsDir = fullPath('docs/screenshots');
if (fs.existsSync(shotsDir)) {
  const files = fs.readdirSync(shotsDir).filter(f => !fs.statSync(path.join(shotsDir, f)).isDirectory());
  screenshotCount = files.length;
  for (const file of files) {
    const relShot = `docs/screenshots/${file}`;
    if (!readmeText.includes(relShot)) {
      failures.push(`orphaned screenshot not referenced in README.md: ${relShot}`);
    }
  }
}

// 4. Encoding (no UTF-8 BOM), line endings (LF only), and trailing newline
for (const rel of textFiles) {
  const content = readText(rel);
  if (content === null) continue;

  if (content.charCodeAt(0) === 0xFEFF) {
    failures.push(`${rel}: contains UTF-8 BOM`);
  }
  if (content.includes('\r')) {
    failures.push(`${rel}: contains CR (\\r); expected LF line endings`);
  }
  if (!content.endsWith('\n')) {
    failures.push(`${rel}: missing trailing newline`);
  }
}

if (failures.length > 0) {
  console.error(`FAIL (${failures.length} issue${failures.length === 1 ? '' : 's'}):`);
  for (const failure of failures) {
    console.error(`  - ${failure}`);
  }
  process.exit(1);
}

console.log(
  `OK: ${htmlFiles.length} HTML viewers (${scriptCount} inline scripts, ${tlSummary}, ${cmpSummary}), ` +
    `${screenshotCount} screenshots referenced, ` +
    `${markdownFiles.length} markdown files (${linkCount} relative links), ` +
    `${textFiles.length} text files (UTF-8 no BOM, LF + trailing newline).`
);
