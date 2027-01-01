// Run from the repository root with Node 22.18+.
// Re-extract 12 corrected crops and three large button plates. The sheets remain untouched.
const assert = require('node:assert/strict');
const { readFileSync, writeFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const { crc32, deflateSync } = require('node:zlib');
const { png, checkCrop } = require('./alpha.cjs');

// Source pixels, with exclusive right and bottom edges.
const crops = {
  'cozy-wide': [0,0,1536,369],
  'scifi-wide': [0,369,1536,683],
  'pixel-wide': [0,683,1536,1024],
  'cozy-hover':           [272, 24, 521, 193],
  'cozy-secondary':       [765, 24, 1015, 193],
  'cozy-secondary-hover': [1015, 24, 1266, 193],
  'cozy-disabled':        [1266, 24, 1525, 193],
  'cozy-settings':        [1180, 216, 1354, 435],
  'cozy-heart':           [520, 843, 650, 968],
  'cozy-letter':          [982, 811, 1183, 997],
  'cozy-lantern':         [1210, 805, 1415, 1003],
  'scifi-back':           [1320, 607, 1478, 754],
  'scifi-loading':        [1009, 757, 1269, 1016],
  'pixel-disabled':       [1326, 48, 1531, 159],
  'pixel-quest':          [733, 367, 1003, 630]
};

function chunk(name, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length);
  out.write(name, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, -4)), out.length - 4);
  return out;
}

function extract(sheet, entry, rect) {
  const [x, y, r, b] = rect;
  assert.ok(sheet.channels === 4 && x >= 0 && y >= 0 && r <= sheet.w && b <= sheet.h);
  const width = r - x, height = b - y, stride = 1 + 4 * width;
  const rows = Buffer.alloc(stride * height);
  let left = width, top = height, right = 0, bottom = 0;
  for (let j = 0; j < height; j++) {
    const start = sheet.offset(x, y + j);
    const row = rows.subarray(j * stride, (j + 1) * stride);
    sheet.bytes.copy(row, 1, start, start + 4 * width);
    for (let i = 0; i < width; i++) {
      if (row[4 + i * 4] < 18) continue;
      left = Math.min(left, i);
      top = Math.min(top, j);
      right = Math.max(right, i + 1);
      bottom = Math.max(bottom, j + 1);
    }
    // PNG Sub filter, applied right to left to retain the original predictor.
    row[0] = 1;
    for (let k = stride - 1; k >= 5; k--) row[k] -= row[k - 4];
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  const data = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows)), chunk('IEND', Buffer.alloc(0))
  ]);
  Object.assign(entry, { rect, width, height, alpha_bbox: [left, top, right, bottom] });
  assert.equal(checkCrop(sheet, png(data), entry).edge, 0, entry.path);
  return data;
}

const sha = data => createHash('sha256').update(data).digest('hex');
const path = 'sprites-manifest.json';
const before = readFileSync(path, 'utf8');
const entries = JSON.parse(before);
const eol = before.includes('\r\n') ? '\r\n' : '\n';
const format = () => JSON.stringify(entries, null, 2).replaceAll('\n', eol)
  + before.slice(before.trimEnd().length);
assert.ok(format() === before, 'Check manifest formatting before updating');
const pending = new Map();
let sheet, source;
for (const [id, rect] of Object.entries(crops)) {
  const matches = entries.filter(entry => entry.path === 'sprites/' + id + '.png');
  if (!matches.length && id.endsWith('-wide')) {
    const entry = {theme:id.split('-')[0], name:'wide', source:'wide-buttons.png',
      path:'sprites/' + id + '.png', has_alpha:true};
    entries.push(entry);
    matches.push(entry);
  }
  assert.equal(matches.length, 1, id);
  const [entry] = matches;
  if (id.endsWith('-wide')) assert.equal(entry.source, 'wide-buttons.png');
  else assert.match(entry.source, /^(cozy|sci-fi|pixel)-ui-kit\.png$/);
  if (entry.sha256) assert.equal(sha(readFileSync(entry.path)), entry.sha256, 'Modified file ' + entry.path);
  if (source !== entry.source) {
    source = entry.source;
    sheet = png(readFileSync('art/' + source));
  }
  const data = extract(sheet, entry, rect);
  const hash = sha(data);
  if (hash !== entry.sha256) pending.set(entry.path, data);
  entry.sha256 = hash;
}

// Finish decoding and comparing every row before writing any files.
const after = format();
for (const [file, data] of pending) writeFileSync(file, data);
if (after !== before) writeFileSync(path, after);
console.log('Updated', pending.size, 'sprites');
