const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {png} = require('./alpha.cjs');
const {sources} = require('../cookbook.json');
const {sliceCenters, label, palettes} = require('../docs/tokens.json');
const sprites = require('../sprites-manifest.json');
const hash=data=>createHash('sha256').update(data).digest('hex');
const expected=new Set([...sources.map(s=>s.file),...sprites.map(s=>s.path)]);
let bytes=0;
for(const dir of ['art','sprites'])for(const name of fs.readdirSync(dir)){
  if(name.endsWith('.json'))continue;
  const file=dir+'/'+name;
  assert.ok(expected.delete(file),'Unrecorded asset '+file);
  bytes+=fs.statSync(file).size;
}
assert.equal(expected.size,0);
assert.equal(sources.length,18);
assert.equal(sprites.length,89);
for(const s of sources){
  const buf=fs.readFileSync(s.file);
  assert.equal(hash(buf),s.sha256);
  assert.equal(s.bytes,buf.length);
  assert.ok(s.prompt.length>120 && s.license==='CC-BY-4.0' && s.references.length===0);
  assert.equal(buf.readUInt32BE(16),s.width);
  assert.equal(buf.readUInt32BE(20),s.height);
  assert.equal(s.transparent_background,buf[25]===6);
  assert.ok(buf.length<5*1024*1024,s.file);
}
for(const sprite of sprites){
  const src=sources.find(s=>s.file==='art/'+sprite.source);
  assert.ok(src?.outputs.includes(sprite.path),sprite.path);
  assert.equal(hash(fs.readFileSync(sprite.path)),sprite.sha256);
}
for(const [file,[left,top,right,bottom]] of Object.entries(sliceCenters)){
  const img=png(fs.readFileSync(file));
  assert.ok(0<left&&left<right&&right<img.w&&0<top&&top<bottom&&bottom<img.h);
  for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
    assert.ok(img.bytes[img.offset(x,y)+3]>=250,file);
  }
}
function luminance(hex){
  const [r,g,b]=hex.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255)
    .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
}
function contrast(a,b){
  const pair=[luminance(a),luminance(b)].sort((a,b)=>a-b);
  return (pair[1]+.05)/(pair[0]+.05);
}
const ratios=[contrast(label.text,label.surface),...Object.values(palettes).map(p=>contrast(p[1],label.surface))];
assert.ok(Math.min(...ratios)>=4.5);
let links=0;
const external=new Set();
for(const dir of ['.','docs','fonts']){
  for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.md'))){
    const text=fs.readFileSync(path.join(dir,file),'utf8');
    for(const [,href] of text.matchAll(/\]\(([^)\s]+)\)/g)){
      if(href.startsWith('https://')){external.add(new URL(href).href);continue}
      const target=path.normalize(path.join(dir,href.split('#')[0]));
      assert.ok(!target.startsWith('..') && fs.existsSync(target),file+' → '+href);
      links++;
    }
  }
}
console.log('PASS',bytes,'image bytes, 3 slice centers, min sampled contrast',Math.min(...ratios).toFixed(2),
  'to 1,',links,'local Markdown links,',external.size,'external URLs parsed offline');
