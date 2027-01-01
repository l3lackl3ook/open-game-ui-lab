// From the repository root: node tests/alpha.cjs
// Pass --strict to reject every edge contact at alpha >= 18/255.
// Limited to the non-interlaced 8-bit RGB/RGBA sheets in this pack.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { inflateSync } = require('node:zlib');
const { createHash } = require('node:crypto');

function paeth(a, b, c) {
  const da = Math.abs(b - c), db = Math.abs(a - c), dc = Math.abs(a + b - 2 * c);
  return da <= db && da <= dc ? a : db <= dc ? b : c;
}

function png(data) {
  assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  const w = data.readUInt32BE(16), h = data.readUInt32BE(20);
  assert.ok(w && h && w * h <= 4096 * 4096);
  assert.ok([2, 6].includes(data[25]));
  assert.equal(data[24], 8);
  assert.equal(data.readUIntBE(26, 3), 0);
  const channels = data[25] === 6 ? 4 : 3;
  const stride = w * channels + 1;
  const chunks = [];
  for (let pos = 8; pos < data.length;) {
    const end = pos + 12 + data.readUInt32BE(pos);
    assert.ok(end <= data.length);
    if (data.toString('ascii', pos + 4, pos + 8) === 'IDAT') {
      chunks.push(data.subarray(pos + 8, end - 4));
    }
    pos = end;
  }
  // Reverse each scanline filter in place. The previous row is already decoded.
  const bytes = inflateSync(Buffer.concat(chunks), { maxOutputLength: stride * h });
  assert.equal(bytes.length, stride * h);
  for (let pos = 0; pos < bytes.length; pos += stride) {
    const filter = bytes[pos];
    assert.ok(filter <= 4);
    if (!filter) continue;
    for (let i = pos + 1; i < pos + stride; i++) {
      const left = i > pos + channels ? bytes[i - channels] : 0;
      const up = pos ? bytes[i - stride] : 0;
      const corner = pos && i > pos + channels ? bytes[i - stride - channels] : 0;
      bytes[i] += filter === 1 ? left : filter === 2 ? up :
        filter === 3 ? (left + up) >>> 1 : paeth(left, up, corner);
    }
  }
  return { w, h, channels, bytes, offset: (x, y) => stride * y + 1 + channels * x };
}

function jpegSize(data) {
  assert.equal(data.readUInt16BE(0), 0xffd8);
  for (let pos = 2; pos < data.length;) {
    const marker = data.readUInt16BE(pos);
    if ([0xffc0, 0xffc1, 0xffc2].includes(marker)) {
      return [data.readUInt16BE(pos + 7), data.readUInt16BE(pos + 5)];
    }
    assert.ok(marker !== 0xffda && marker !== 0xffd9);
    pos += 2 + data.readUInt16BE(pos + 2);
  }
  assert.fail('Missing JPEG frame header');
}

function checkCrop(sheet, tile, entry) {
  const { path, rect: [x, y], width: w, height: h } = entry;
  assert.deepEqual([tile.w, tile.h, tile.channels, sheet.channels], [w, h, 4, 4], path);
  let left = w, top = h, right = 0, bottom = 0, peak = 0, edge = 0, joins = 0;
  const sides = new Set();
  for (let j = 0; j < h; j++) {
    const row = tile.offset(0, j), original = sheet.offset(x, y + j);
    assert.ok(tile.bytes.subarray(row, row + w * 4)
      .equals(sheet.bytes.subarray(original, original + w * 4)), path + ' row ' + j);
    for (let i = 0; i < w; i++) {
      const a = tile.bytes[row + 4 * i + 3];
      // The manifest bounds begin at alpha 18/255. Fainter pixels
      // are still covered by the full-row comparison above.
      if (a < 18) continue;
      left = Math.min(left, i);
      top = Math.min(top, j);
      right = Math.max(right, i + 1);
      bottom = Math.max(bottom, j + 1);
      if (i && j && i < w - 1 && j < h - 1) continue;
      edge++;
      peak = Math.max(peak, a);
      function neighbor(side, X, Y) {
        sides.add(side);
        if (X >= 0 && Y >= 0 && X < sheet.w && Y < sheet.h &&
            a >= 128 && sheet.bytes[sheet.offset(X, Y) + 3] >= 128) joins++;
      }
      if (!i) neighbor('L', x - 1, y + j);
      if (!j) neighbor('T', x + i, y - 1);
      if (i === w - 1) neighbor('R', x + w, y + j);
      if (j === h - 1) neighbor('B', x + i, y + h);
    }
  }
  assert.ok(right > left && bottom > top && entry.has_alpha, path);
  assert.deepEqual([left, top, right, bottom], entry.alpha_bbox, path);
  // A join is an adjacent pixel pair across a cut, both >= 128/255.
  // Edge contact suggests visual review. Joins suggest a clipped shape.
  if (edge) console.warn(path, [...sides].join(''), { edge, peak, joins });
  return { edge, joins };
}

function verify() {
  const entries = JSON.parse(readFileSync('sprites-manifest.json'));
  assert.equal(new Set(entries.map(e => e.path)).size, entries.length);
  let pngCount = 0, jpegCount = 0, touches = 0, flagged = 0;
  for (const source of new Set(entries.map(e => e.source))) {
    assert.match(source, /^[a-z0-9-]+\.png$/);
    const sheet = png(readFileSync('art/' + source));
    for (const entry of entries.filter(e => e.source === source)) {
      const { path, width, height, rect: [x, y, r, b] } = entry;
      assert.match(path, /^sprites\/[a-z0-9-]+\.(png|jpg)$/);
      assert.ok([x, y, r, b].every(Number.isInteger) && x >= 0 && y >= 0 &&
        r <= sheet.w && b <= sheet.h && r > x && b > y, path);
      assert.deepEqual([r - x, b - y], [width, height], path);
      const data = readFileSync(path);
      assert.equal(createHash('sha256').update(data).digest('hex'), entry.sha256, path);
      if (path.endsWith('.jpg')) {
        assert.deepEqual(jpegSize(data), [width, height], path);
        jpegCount++;
      } else {
        const { edge, joins } = checkCrop(sheet, png(data), entry);
        if (edge) touches++;
        if (joins) flagged++;
        pngCount++;
      }
    }
  }
  console.log({ pngCount, jpegCount, touches, flagged });
  assert.ok(pngCount && jpegCount, 'Missing sprite or storyboard files');
  if (process.argv.includes('--strict')) {
    assert.equal(touches, 0, 'Inspect sprite boundaries before release');
  }
}

module.exports = { png, checkCrop };
if (require.main === module) verify();
