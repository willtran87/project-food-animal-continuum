import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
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

/**
 * Pure static parser for JavaScript data literals (arrays, plain objects,
 * single/double-quoted strings, numbers, booleans, null). Never executes code:
 * any executable syntax (calls, expressions, identifiers, template literals)
 * is rejected with a SyntaxError.
 */
function parseStaticLiteral(src, startIndex = 0) {
  let i = startIndex;
  const len = src.length;

  function skipWsAndComments() {
    while (i < len) {
      const ch = src[i];
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        i += 1;
      } else if (ch === '/' && src[i + 1] === '/') {
        i += 2;
        while (i < len && src[i] !== '\n') i += 1;
      } else if (ch === '/' && src[i + 1] === '*') {
        i += 2;
        const end = src.indexOf('*/', i);
        if (end < 0) throw new SyntaxError('Unterminated block comment');
        i = end + 2;
      } else {
        break;
      }
    }
  }

  function parseString() {
    const quote = src[i];
    i += 1;
    let out = '';
    while (i < len) {
      const ch = src[i];
      if (ch === quote) {
        i += 1;
        return out;
      }
      if (ch === '\n' || ch === '\r') {
        throw new SyntaxError('Unterminated string literal');
      }
      if (ch === '\\') {
        i += 1;
        if (i >= len) throw new SyntaxError('Unterminated escape sequence');
        const esc = src[i];
        i += 1;
        switch (esc) {
          case '"': case "'": case '\\': case '/': out += esc; break;
          case 'n': out += '\n'; break;
          case 'r': out += '\r'; break;
          case 't': out += '\t'; break;
          case 'b': out += '\b'; break;
          case 'f': out += '\f'; break;
          case 'v': out += '\v'; break;
          case '0': out += '\0'; break;
          case '\n': break;
          case '\r': if (src[i] === '\n') i += 1; break;
          case 'x': {
            const hex = src.slice(i, i + 2);
            if (!/^[0-9a-fA-F]{2}$/.test(hex)) throw new SyntaxError(`Invalid \\x escape: ${hex}`);
            out += String.fromCharCode(parseInt(hex, 16));
            i += 2;
            break;
          }
          case 'u': {
            if (src[i] === '{') {
              const close = src.indexOf('}', i + 1);
              if (close < 0) throw new SyntaxError('Unterminated \\u{} escape');
              const hex = src.slice(i + 1, close);
              if (!/^[0-9a-fA-F]{1,6}$/.test(hex)) throw new SyntaxError(`Invalid \\u{} escape: ${hex}`);
              out += String.fromCodePoint(parseInt(hex, 16));
              i = close + 1;
            } else {
              const hex = src.slice(i, i + 4);
              if (!/^[0-9a-fA-F]{4}$/.test(hex)) throw new SyntaxError(`Invalid \\u escape: ${hex}`);
              out += String.fromCharCode(parseInt(hex, 16));
              i += 4;
            }
            break;
          }
          default:
            out += esc;
            break;
        }
      } else {
        out += ch;
        i += 1;
      }
    }
    throw new SyntaxError('Unterminated string literal');
  }

  function parseNumber() {
    const slice = src.slice(i);
    const m = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(slice);
    if (!m) throw new SyntaxError(`Invalid number at offset ${i}`);
    const after = src[i + m[0].length];
    if (after && /[A-Za-z0-9_$]/.test(after)) {
      throw new SyntaxError(`Unexpected token after number at offset ${i}`);
    }
    i += m[0].length;
    const val = Number(m[0]);
    if (!Number.isFinite(val)) throw new SyntaxError(`Non-finite number: ${m[0]}`);
    return val;
  }

  function parseArray() {
    i += 1; // '['
    const arr = [];
    skipWsAndComments();
    if (src[i] === ']') {
      i += 1;
      return arr;
    }
    while (i < len) {
      arr.push(parseValue());
      skipWsAndComments();
      if (src[i] === ',') {
        i += 1;
        skipWsAndComments();
        if (src[i] === ']') {
          i += 1;
          return arr;
        }
      } else if (src[i] === ']') {
        i += 1;
        return arr;
      } else {
        throw new SyntaxError(`Expected "," or "]" at offset ${i}`);
      }
    }
    throw new SyntaxError('Unterminated array literal');
  }

  function parseObject() {
    i += 1; // '{'
    const obj = Object.create(null);
    skipWsAndComments();
    if (src[i] === '}') {
      i += 1;
      return obj;
    }
    while (i < len) {
      skipWsAndComments();
      let key;
      if (src[i] === '"' || src[i] === "'") {
        key = parseString();
      } else {
        const m = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(src.slice(i));
        if (!m) throw new SyntaxError(`Expected object key at offset ${i}`);
        key = m[0];
        i += m[0].length;
      }
      skipWsAndComments();
      if (src[i] !== ':') throw new SyntaxError(`Expected ":" after key "${key}" at offset ${i}`);
      i += 1;
      obj[key] = parseValue();
      skipWsAndComments();
      if (src[i] === ',') {
        i += 1;
        skipWsAndComments();
        if (src[i] === '}') {
          i += 1;
          return obj;
        }
      } else if (src[i] === '}') {
        i += 1;
        return obj;
      } else {
        throw new SyntaxError(`Expected "," or "}" at offset ${i}`);
      }
    }
    throw new SyntaxError('Unterminated object literal');
  }

  function parseKeyword(word, value) {
    if (src.startsWith(word, i)) {
      const next = src[i + word.length];
      if (!next || !/[A-Za-z0-9_$]/.test(next)) {
        i += word.length;
        return value;
      }
    }
    return undefined;
  }

  function parseValue() {
    skipWsAndComments();
    if (i >= len) throw new SyntaxError('Unexpected end of data literal');
    const ch = src[i];
    if (ch === '[') return parseArray();
    if (ch === '{') return parseObject();
    if (ch === '"' || ch === "'") return parseString();
    if (ch === '-' || (ch >= '0' && ch <= '9')) return parseNumber();
    const kTrue = parseKeyword('true', true);
    if (kTrue !== undefined) return kTrue;
    const kFalse = parseKeyword('false', false);
    if (kFalse !== undefined) return kFalse;
    const kNull = parseKeyword('null', null);
    if (kNull !== undefined) return kNull;
    throw new SyntaxError(`Disallowed non-literal syntax at offset ${i}: "${src.slice(i, i + 24)}"`);
  }

  const value = parseValue();
  skipWsAndComments();
  return { value, end: i };
}

function extractConstLiteral(script, name) {
  const declRe = new RegExp(`(?:^|[;\\n])\\s*const\\s+${name}\\s*=`, 'g');
  const match = declRe.exec(script);
  if (!match) {
    throw new Error(`could not locate static declaration "const ${name} ="`);
  }
  const valueStart = match.index + match[0].length;
  const { value, end } = parseStaticLiteral(script, valueStart);
  const tail = script[end];
  if (tail && tail !== ';' && tail !== '\n' && tail !== '\r') {
    throw new Error(`unexpected trailing tokens after "const ${name}" literal: "${script.slice(end, end + 24)}"`);
  }
  return value;
}

function extractCastMatchers(script) {
  const startMatch = /(?:^|[;\n])\s*const\s+CAST\s*=\s*\[/.exec(script);
  if (!startMatch) return null;
  const listStart = startMatch.index + startMatch[0].length;
  const listEnd = script.indexOf('\n];', listStart);
  if (listEnd < 0) return null;
  const block = script.slice(listStart, listEnd);
  const entries = [];
  for (const line of block.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('{')) continue;
    const nameMatch = /\bname\s*:\s*(['"])((?:\\.|[^\\])*?)\1/.exec(trimmed);
    const regexMatch = /match\s*:\s*e\s*=>[\s\S]*?\/((?:\\.|[^/\\])+)\/([dgimsuvy]*)\.test/.exec(trimmed);
    if (!nameMatch || !regexMatch) {
      throw new Error(`could not statically parse CAST entry: ${trimmed.slice(0, 60)}`);
    }
    const threadMatch = /e\[4\]\.includes\(\s*(['"])((?:\\.|[^\\])*?)\1\s*\)/.exec(trimmed);
    entries.push({
      name: nameMatch[2],
      regex: new RegExp(regexMatch[1], regexMatch[2]),
      thread: threadMatch ? threadMatch[2] : null,
    });
  }
  return entries;
}

// 1. HTML viewers: existence, inline script syntax, offline URLs, path leaks, data integrity
for (const rel of htmlFiles) {
  const html = readText(rel);
  if (html === null) continue;

  const scripts = extractInlineScripts(html);
  scripts.forEach((code, idx) => {
    scriptCount += 1;
    try {
      // Compile-only syntax check (never executes the script)
      new vm.Script(code, { filename: `${rel}#script-${idx + 1}` });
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
      try {
        const ERAS = extractConstLiteral(mainScript, 'ERAS');
        const THREADS = extractConstLiteral(mainScript, 'THREADS');
        const EVENTS = extractConstLiteral(mainScript, 'EVENTS');
        const ART = extractConstLiteral(mainScript, 'ART');
        const CHAPTERS = extractConstLiteral(mainScript, 'CHAPTERS');

        if (!Array.isArray(ERAS) || !Array.isArray(CHAPTERS) || !Array.isArray(EVENTS)) {
          throw new Error('ERAS, EVENTS, and CHAPTERS must be arrays');
        }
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
        const castMatchers = extractCastMatchers(mainScript);
        if (castMatchers) {
          for (const member of castMatchers) {
            const hits = EVENTS.filter(ev =>
              (member.thread && Array.isArray(ev[4]) && ev[4].includes(member.thread)) ||
              member.regex.test(`${ev[2]} ${ev[3]}`)
            );
            if (hits.length === 0) {
              failures.push(`timeline.html: CAST["${member.name}"] matched 0 events`);
            }
          }
        }
        tlSummary = `${ERAS.length} eras/${EVENTS.length} beats/${Object.keys(THREADS).length} threads`;
      } catch (err) {
        failures.push(`timeline.html: failed to statically parse data declarations: ${err.message}`);
      }
    }
  }

  if (rel === 'compare.html') {
    const mainScript = scripts.find(s => s.includes('const G = ['));
    if (!mainScript) {
      failures.push('compare.html: could not locate data script containing "const G = ["');
    } else {
      try {
        const ART = extractConstLiteral(mainScript, 'ART');
        const G = extractConstLiteral(mainScript, 'G');
        if (!Array.isArray(G)) {
          throw new Error('G must be an array');
        }
        G.forEach((entry, i) => {
          const [name, , , artKey] = entry;
          if (!artKey || !Object.prototype.hasOwnProperty.call(ART, artKey)) {
            failures.push(`compare.html: G[${i}] ("${name}") missing ART key "${artKey}"`);
          }
        });
        cmpSummary = `${G.length} compare entries`;
      } catch (err) {
        failures.push(`compare.html: failed to statically parse data declarations: ${err.message}`);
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
