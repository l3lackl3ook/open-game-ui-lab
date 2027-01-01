// Run with node tests/fonts.cjs. Checks the static TTFs in this pack only.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');

function sum(data) {
  let n = 0;
  for (let i=0; i<data.length; i++) n = (n+(data[i] << (24-8*(i%4)))) >>> 0;
  return n;
}
function tables(data) {
  assert.equal(data.readUInt32BE(0),65536);
  assert.equal(sum(data),0xb1b0afba);
  const result = {};
  for(let i=0; i<data.readUInt16BE(4); i++) {
    const pos=12+i*16, tag=data.toString('ascii',pos,pos+4);
    const off=data.readUInt32BE(pos+8), length=data.readUInt32BE(pos+12);
    assert.ok(!result[tag] && off+length<=data.length && off%4===0,tag);
    result[tag]=Buffer.from(data.subarray(off,off+length));
    if(tag==='head') result[tag].writeUInt32BE(0,8);
    assert.equal(sum(result[tag]),data.readUInt32BE(pos+4),tag);
  }
  return result;
}
function glyph(t,cp) {
  const c=t.cmap, b=c.readUInt32BE(8);
  assert.equal(c.readUInt16BE(b),4);
  const count=c.readUInt16BE(b+6)/2;
  for(let i=0; i<count; i++) {
    const p=b+14+2*i;
    if(cp>c.readUInt16BE(p)) continue;
    const start=c.readUInt16BE(p+2*count+2);
    if(cp<start) return 0;
    const delta=c.readInt16BE(p+4*count+2);
    const q=p+6*count+2, distance=c.readUInt16BE(q);
    const id=distance?c.readUInt16BE(q+distance+2*(cp-start)):cp;
    return id?(id+delta)&65535:0;
  }
  return 0;
}
function checkLayout(table,required) {
  const script=table.readUInt16BE(4), features=table.readUInt16BE(6);
  const tags=new Set();
  for(let i=0;i<table.readUInt16BE(script);i++){
    const p=script+2+i*6, name=table.toString('ascii',p,p+4);
    if(name==='thai'||name==='latn') {
      tags.add(name);
      const start=script+table.readUInt16BE(p+4);
      const lang=start+table.readUInt16BE(start);
      assert.ok(lang!==start);
      const active=[];
      for(let j=0;j<table.readUInt16BE(lang+4);j++){
        const offset=features+2+6*table.readUInt16BE(lang+6+2*j);
        active.push(table.toString('ascii',offset,offset+4));
      }
      for(const feature of required)assert.ok(active.includes(feature),name+' '+feature);
    }
  }
  assert.equal(tags.size,2);
}
function check(t) {
  const codepoints=[];
  for(const [first,last] of [[32,126],[0xe01,0xe3a],[0xe3f,0xe5b]]) {
    for(let cp=first;cp<=last;cp++) codepoints.push(cp);
  }
  for(const cp of codepoints) {
    const id=glyph(t,cp);
    assert.ok(id>0 && id<t.maxp.readUInt16BE(4),'U+'+cp.toString(16));
  }
  assert.equal(t['OS/2'].readUInt16BE(4),700);
  checkLayout(t.GPOS,['mark','mkmk']);
  checkLayout(t.GSUB,['ccmp']);
  return codepoints.length;
}
module.exports={sum,tables,glyph,check};
if(require.main===module) {
  const ledger=require('../fonts/provenance.json');
  for(const face of ledger.fonts){
    const file=fs.readFileSync('fonts/'+face.file);
    const license=Buffer.from(fs.readFileSync('fonts/'+face.licenseFile,'utf8').replaceAll('\r\n','\n'));
    for(const [data,hash] of [[file,face.sha256],[license,face.licenseSha256]]) {
      assert.equal(createHash('sha256').update(data).digest('hex'),hash,face.file);
    }
    assert.ok(license.includes('SIL OPEN FONT LICENSE Version 1.1'));
    const t=tables(file);
    const name=t.name;
    const strings=new Map();
    for(let i=0;i<name.readUInt16BE(2);i++){
      const p=6+12*i;
      if(name.readUInt16BE(p)!==3) continue;
      const off=name.readUInt16BE(4)+name.readUInt16BE(p+10);
      const bytes=name.subarray(off,off+name.readUInt16BE(p+8));
      strings.set(name.readUInt16BE(p+6),Buffer.from(bytes).swap16().toString('utf16le'));
    }
    assert.equal(strings.get(1),face.family);
    assert.equal(strings.get(2),'Bold');
    assert.equal(strings.get(4),face.family+' Bold');
    assert.equal(strings.get(6),face.file.split('/').pop().replace('.ttf',''));
    assert.ok(strings.get(13).includes('SIL Open Font License'));
    assert.ok(license.includes(strings.get(0)));
    if(face.family==='Lab Score'){
      const source=fs.readFileSync('fonts/'+face.source);
      const base=tables(source);
      assert.ok(require('../fonts/labscore/build.cjs').build(source).equals(file),'Build differs');
      for(const tag of ['GSUB','GDEF','cmap'])assert.ok(t[tag].equals(base[tag]),tag);
      const changed=new Set();
      for(const [start,advance] of [[48,640],[0xe50,880]]){
        for(let cp=start;cp<start+10;cp++){
          const id=glyph(t,cp);
          changed.add(id);
          assert.equal(t.hmtx.readUInt16BE(4*id),advance);
        }
      }
      const block=(f,i)=>f.glyf.subarray(2*f.loca.readUInt16BE(i*2),2*f.loca.readUInt16BE(i*2+2));
      for(let id=0;id<t.maxp.readUInt16BE(4);id++){
        if(!changed.has(id))assert.ok(block(base,id).equals(block(t,id)),'Altered glyph '+id);
      }
      assert.equal(changed.size,20);
    }
    console.log('PASS',face.file,check(t),'code points and Thai/Latin layout declarations');
  }
}
