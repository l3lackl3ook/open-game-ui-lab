// Run from the project root with Node 22.18+ and a destination .zip path.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { crc32, deflateRawSync } = require('node:zlib');
const { renderBadge, frames, marks } = require('../badges.js');
const icons = JSON.parse(fs.readFileSync('vectors/index.json', 'utf8'));
const dest = process.argv[2];
assert.ok(dest && /\.zip$/i.test(dest), 'Expected a destination .zip path');
assert.deepEqual([icons.length, frames.length, marks.length], [36, 12, 4]);

const sha = data => createHash('sha256').update(data).digest('hex');
const seen = new Set(), sums = [], directory = [];
const tmp = dest + '.partial';
assert.ok(!fs.existsSync(dest), 'Use an unused ZIP destination');
const fd = fs.openSync(tmp, 'wx');
let offset = 0;
function write(bytes) {
  for (let i = 0; i < bytes.length;) i += fs.writeSync(fd, bytes, i, bytes.length - i);
  offset += bytes.length;
}
function add(name, input) {
  const data = Buffer.from(input), file = Buffer.from(name);
  const packed = deflateRawSync(data);
  const local = Buffer.alloc(30), central = Buffer.alloc(46);
  local.writeUInt32LE(0x04034b50);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x800, 6); // UTF-8 names
  local.writeUInt16LE(8, 8); // raw DEFLATE
  local.writeUInt16LE(((2027 - 1980) << 9) | 33, 12); // fixed Jan 1 DOS date
  local.writeUInt32LE(crc32(data), 14);
  local.writeUInt32LE(packed.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(file.length, 26);
  central.writeUInt32LE(0x02014b50);
  central.writeUInt16LE(20, 4);
  local.copy(central, 6, 4, 30);
  central.writeUInt32LE(offset, 42);
  directory.push(Buffer.concat([central, file]));
  write(local); write(file); write(packed);
  if (name !== 'SHA256SUMS') sums.push(sha(data) + '  ' + name + '\n');
}
function build() {
  const paths = new Set();
  for (const icon of icons) {
    assert.match(icon.path, /^vectors\/[a-z0-9-]+\/[a-z0-9-]+\.svg$/);
    assert.ok(!paths.has(icon.path), icon.path);
    paths.add(icon.path);
    const source = fs.readFileSync(icon.path, 'utf8');
    assert.equal(sha(source), icon.sha256, icon.path);
    icon.body = source.split('</title>')[1].split('</svg>')[0].trim();
    const folder = icon.path.slice('vectors/'.length, -4);
    for (let f = 0; f < frames.length; f++) for (let m = 0; m < marks.length; m++) {
      for (let rank = 1; rank <= 6; rank++) {
        const name = folder + '/frame-' + String(f + 1).padStart(2, '0') +
          '-mark-' + (m + 1) + '-level-' + rank + '.svg';
        const svg = renderBadge(icon, f, m, rank);
        const digest = sha(svg.replace(/<(title|desc)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '').trim());
        assert.ok(!seen.has(digest), 'Duplicate badge geometry at ' + name);
        seen.add(digest);
        add(name, svg);
      }
    }
  }
  assert.equal(seen.size, 10368);
  for (const name of ['ASSETS-LICENSE.md', 'VECTORS.md']) add(name, fs.readFileSync(name));
  add('SHA256SUMS', sums.join(''));
  const start = offset;
  for (const entry of directory) write(entry);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(directory.length, 8);
  end.writeUInt16LE(directory.length, 10);
  end.writeUInt32LE(offset - start, 12);
  end.writeUInt32LE(start, 16);
  write(end);
}
try {
  try { build(); } finally { fs.closeSync(fd); }
  fs.renameSync(tmp, dest);
  console.log(seen.size, 'distinct badges,', directory.length, 'ZIP entries,', offset, 'bytes');
} catch (error) {
  fs.unlinkSync(tmp);
  throw error;
}
