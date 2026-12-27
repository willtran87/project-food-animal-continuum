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
  '.github/dependabot.yml',
];

const pathLeakPattern = /file:\/\/\/|[A-Za-z]:\\Users\\|\/Users\/|\/home\//;
const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;

const failures = [];
let scriptCount = 0;
let linkCount = 0;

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

// 1. HTML viewers: existence, inline script syntax, no local path leaks
for (const rel of htmlFiles) {
  const html = readText(rel);
  if (html === null) continue;

  const scriptRegex = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let match;
  let index = 0;
  while ((match = scriptRegex.exec(html)) !== null) {
    const openTag = match[0].slice(0, match[0].indexOf('>') + 1);
    if (/\bsrc\s*=/i.test(openTag)) continue;
    index += 1;
    scriptCount += 1;
    try {
      new Function(match[1]);
    } catch (err) {
      failures.push(`${rel}: inline script #${index} syntax error: ${err.message}`);
    }
  }

  const leak = html.match(pathLeakPattern);
  if (leak) {
    failures.push(`${rel}: local path leak matched "${leak[0]}"`);
  }
}

// 2. Markdown files: existence, no local path leaks, relative links resolve
for (const rel of markdownFiles) {
  const md = readText(rel);
  if (md === null) continue;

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

// 3. Line endings (LF only) and trailing newline
for (const rel of textFiles) {
  const content = readText(rel);
  if (content === null) continue;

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
  `OK: ${htmlFiles.length} HTML viewers (${scriptCount} inline scripts), ` +
    `${markdownFiles.length} markdown files (${linkCount} relative links), ` +
    `${textFiles.length} text files (LF + trailing newline).`
);
