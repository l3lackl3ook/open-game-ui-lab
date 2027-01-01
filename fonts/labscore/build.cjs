// Lab Score Bold. Font modifications and this generator are under SIL OFL 1.1.
// Run from the project root with node fonts/labscore/build.cjs
// Only the pinned static Chakra Petch Bold file is supported.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {tables,glyph,sum} = require('../../tests/fonts.cjs');

// Original numeral outlines. These coordinates run down from the cap line.
// The first contour is solid. Counters are wound in the opposite direction.
const outline=(...xy)=>Array.from({length:xy.length/2},(_,i)=>[xy[2*i],xy[2*i+1]]);
const box=(x,y,w,h,c)=>outline(x+c,y,x+w-c,y,x+w,y+c,x+w,y+h-c,x+w-c,y+h,x+c,y+h,x,y+h-c,x,y+c);
const curves=[
  [box(60,0,520,700,92),
    outline(206,112,409,112,178,436,178,140),
    outline(462,264,462,560,434,588,231,588)],
  [outline(98,149,264,0,388,0,388,584,536,584,536,700,98,700,98,584,
    252,584,252,170,164,247,98,247)],
  [outline(60,92,152,0,488,0,580,92,580,294,498,373,199,464,180,484,
    180,578,580,578,580,700,60,700,60,419,138,346,435,255,458,232,458,149,
    427,118,213,118,182,149,182,201,60,201)],
  [outline(60,87,147,0,488,0,580,92,580,275,509,346,580,417,580,608,
    488,700,147,700,60,613,60,503,184,503,184,552,214,582,424,582,454,552,
    454,437,423,406,263,406,263,289,423,289,454,258,454,148,424,118,
    214,118,184,148,184,197,60,197)],
  [outline(24,407,327,0,512,0,512,413,609,413,609,528,512,528,512,700,
    382,700,382,528,24,528),outline(161,413,382,119,382,413)],
  [outline(72,0,566,0,566,118,196,118,196,267,488,267,580,359,580,608,
    488,700,152,700,60,608,60,513,184,513,184,549,217,582,422,582,455,549,
    455,416,422,383,72,383)],
  [outline(60,92,152,0,484,0,576,92,576,177,452,177,452,146,423,117,
    213,117,184,146,184,270,488,270,580,362,580,608,488,700,152,700,60,608),
    outline(184,384,425,384,456,415,456,551,425,582,215,582,184,551)],
  [outline(44,0,596,0,596,118,313,700,168,700,451,122,167,122,167,211,44,211)],
  [outline(60,92,152,0,488,0,580,92,580,273,507,346,580,419,580,608,488,700,
    152,700,60,608,60,419,133,346,60,273),box(184,116,272,175,30),box(184,403,272,181,30)]
];
curves.push(curves[6].map(ring=>ring.map(([x,y])=>[640-x,700-y])));

function point(x,y,on=true){return {x,y,on}}
function number(index) {
  return curves[index].map((ring,c)=>{
    const area=ring.reduce((a,[x,y],i)=>{
      const [nx,ny]=ring[(i+1)%ring.length];
      return a+x*ny-nx*y;
    },0);
    assert.ok(area);
    const order=(area>0)===(c===0)?ring:ring.slice().reverse();
    return order.map(([x,y])=>point(x,700-y));
  });
}

// Decode static simple TrueType contours, preserving quadratic control points.
function decode(data) {
  const count=data.readInt16BE(0);
  assert.ok(count>0);
  const ends=Array.from({length:count},(_,i)=>data.readUInt16BE(10+i*2));
  let pos=10+2*count;
  assert.equal(data.readUInt16BE(pos),0,'Unexpected hint program');
  pos+=2;
  const flags=[];
  while(flags.length<=ends.at(-1)) {
    const flag=data[pos++],copies=(flag&8)?1+data[pos++]:1;
    for(let i=0;i<copies;i++)flags.push(flag);
  }
  function axis(short,same) {
    let value=0;
    return flags.map(flag=>{
      if(flag&short)value+=(flag&same?1:-1)*data[pos++];
      else if(!(flag&same)){value+=data.readInt16BE(pos);pos+=2}
      return value;
    });
  }
  const x=axis(2,16),y=axis(4,32);
  const pts=flags.map((flag,i)=>point(x[i],y[i],!!(flag&1)));
  return ends.map((end,i)=>pts.slice(i?ends[i-1]+1:0,end+1));
}
function centerThai(data) {
  const contours=decode(data);
  const shift=Math.round((880-data.readInt16BE(2)-data.readInt16BE(6))/2);
  return contours.map(ring=>ring.map(p=>point(p.x+shift,p.y,p.on)));
}
function encode(contours){
  // Explicit 16-bit deltas keep the output easy to verify. No instructions.
  const pts=contours.flat(), xs=pts.map(p=>p.x), ys=pts.map(p=>p.y);
  const len=12+contours.length*2+pts.length*5;
  const buf=Buffer.alloc(len+len%2);
  const header=[contours.length,Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  header.forEach((v,i)=>buf.writeInt16BE(v,i*2));
  let last=-1;
  contours.forEach((ring,i)=>buf.writeUInt16BE(last+=ring.length,10+2*i));
  let pos=12+2*contours.length;
  for(const p of pts)buf[pos++]=p.on?1:0;
  for(const values of [xs,ys])values.forEach((v,i)=>{buf.writeInt16BE(v-(i?values[i-1]:0),pos);pos+=2});
  assert.deepEqual(decode(buf),contours);
  return buf;
}
function names(old){
  const updated={
    1:'Lab Score',3:'1.001;NONE;LabScore-Bold',4:'Lab Score Bold',
    5:'Version 1.001',6:'LabScore-Bold',8:'Open Game UI Lab',
    9:'Katatrad Aksorn Co.,Ltd. / Open Game UI Lab',
    11:'https://github.com/l3lackl3ook/open-game-ui-lab',14:'https://openfontlicense.org'
  };
  const count=old.readUInt16BE(2),start=old.readUInt16BE(4);
  const head=Buffer.from(old.subarray(0,start)),strings=[];
  let offset=0;
  for(let i=0;i<count;i++){
    const p=6+i*12, platform=old.readUInt16BE(p),id=old.readUInt16BE(p+6);
    const off=start+old.readUInt16BE(p+10);
    let str=old.subarray(off,off+old.readUInt16BE(p+8));
    if(updated[id])str=platform===3?Buffer.from(updated[id],'utf16le').swap16():Buffer.from(updated[id],'ascii');
    head.writeUInt16BE(str.length,p+8);head.writeUInt16BE(offset,p+10);
    strings.push(str);offset+=str.length;
  }
  return Buffer.concat([head,...strings]);
}
function assemble(t) {
  const tags=Object.keys(t).sort(),n=tags.length, power=Math.floor(Math.log2(n));
  const dir=Buffer.alloc(12+16*n),parts=[dir];
  dir.writeUInt32BE(65536);
  [n,16*(2**power),power,16*(n-2**power)].forEach((x,i)=>dir.writeUInt16BE(x,4+2*i));
  let off=dir.length,head;
  tags.forEach((tag,i)=>{
    const data=t[tag], p=12+i*16;
    if(tag==='head')head=off;
    dir.write(tag,p,'ascii');
    [sum(data),off,data.length].forEach((v,j)=>dir.writeUInt32BE(v,p+4*(j+1)));
    const padding=Buffer.alloc((-data.length)&3);
    parts.push(data,padding);off+=data.length+padding.length;
  });
  const out=Buffer.concat(parts);
  out.writeUInt32BE((0xb1b0afba-sum(out))>>>0,head+8);
  return out;
}
// The pinned source has one numeric kerning lookup. Leaving it active would
// shift the end of a Thai score even after the digit advances are equal.
function adjustPairs(g) {
  const u=p=>g.readUInt16BE(p), list=u(8);
  const lookup=i=>list+u(list+2+2*i);
  const sub=(i,k)=>lookup(i)+u(lookup(i)+6+2*k);
  assert.equal(u(lookup(0)),2);
  assert.equal(u(lookup(0)+4),3);
  for(let k=0;k<3;k++){
    const b=sub(0,k);
    assert.equal(u(b+4),4); // XAdvance only
    assert.equal(u(b+6),0);
    if(u(b)===1){
      for(let j=0;j<u(b+8);j++){
        const pairSet=b+u(b+10+2*j);
        for(let v=0;v<u(pairSet);v++)g.writeInt16BE(0,pairSet+4+4*v);
      }
    }else{
      assert.equal(u(b),2);
      g.fill(0,b+16,b+16+2*u(b+12)*u(b+14));
    }
  }
  // Map single-digit classes after letters to the existing neutral class.
  const b=sub(1,1),def=b+u(b+10);
  assert.equal(u(b),2);
  assert.equal(u(def),2);
  for(let row=0;row<u(b+12);row++)assert.equal(u(b+16+2*u(b+14)*row),0);
  for(let i=0;i<u(def+2);i++){
    const p=def+4+i*6;
    if(u(p)>=495 && u(p)<=504) {
      assert.equal(u(p),u(p+2));
      g.writeUInt16BE(0,p+4);
    }
  }
}
function build(original) {
  assert.equal(createHash('sha256').update(original).digest('hex'),
    '65fbf76d95651697275e19db4d717c0e95a789ddd3476478b05292104db278a0');
  const t=tables(original),count=t.maxp.readUInt16BE(4);
  assert.equal(t.head.readInt16BE(50),0);
  const offsets=Array.from({length:count+1},(_,i)=>2*t.loca.readUInt16BE(2*i));
  const glyphs=offsets.slice(0,count).map((off,i)=>t.glyf.subarray(off,offsets[i+1]));
  for(const cp of [0x30,0xe50])for(let digit=0;digit<10;digit++){
    const id=glyph(t,cp+digit),english=cp===0x30;
    const contours=english?number(digit):centerThai(glyphs[id]);
    assert.ok(id<t.hhea.readUInt16BE(34));
    assert.ok(contours.flat().length<=t.maxp.readUInt16BE(6)&&contours.length<=t.maxp.readUInt16BE(8));
    glyphs[id]=encode(contours);
    t.hmtx.writeUInt16BE(english?640:880,id*4);
    t.hmtx.writeInt16BE(glyphs[id].readInt16BE(2),id*4+2);
  }
  let off=0;
  glyphs.forEach((g,i)=>{t.loca.writeUInt16BE(off/2,2*i);off+=g.length});
  t.loca.writeUInt16BE(off/2,2*count);
  t.glyf=Buffer.concat(glyphs);
  adjustPairs(t.GPOS);
  t.name=names(t.name);
  t.head.writeUInt32BE(Math.round(1.001*65536),4);
  t['OS/2'].write('NONE',58,'ascii');
  const widths=glyphs.map((_,i)=>t.hmtx.readUInt16BE(Math.min(i,t.hhea.readUInt16BE(34)-1)*4)).filter(w=>w);
  t['OS/2'].writeInt16BE(Math.round(widths.reduce((a,b)=>a+b,0)/widths.length),2);
  delete t.DSIG;
  return assemble(t);
}
module.exports={build};
if(require.main===module){
  const source=fs.readFileSync('fonts/chakrapetch/ChakraPetch-Bold.ttf');
  fs.writeFileSync('fonts/labscore/LabScore-Bold.ttf',build(source));
}
