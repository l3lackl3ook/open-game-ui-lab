// Build the offline catalog from the checked-in sources with Node only.
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');
const tokens = require('../docs/tokens.json');
const sprites = require('../sprites-manifest.json');
const kits = require('../art/provenance.json').prompts;
const more = require('../art/provenance-more.json').prompts;
const scenes = require('../art/windows-prompts.json');
const extra = require('../art/extended-prompts.json');
const expansion = require('../art/scene-pack.json');
const reuse = {rally:'minimal',farm:'cozy',frost:'scifi',port:'dark'};
const themes = Object.keys(tokens.palettes);
const kitNames = ['cozy','sci-fi','pixel','dark-fantasy','pastel-arcade','minimal-competitive'];
const hero = ['Menu','Rescue HUD','Inventory','Spellbook','Victory','Loading'];
const focal = ['Left 43%','Upper left 38%','Lower third','Left 44%','Lower 35%','Left 42%'];
const limits = [
  'Keep the boat on the right. A centered square crop hides the cat.',
  'The radar, reticle and gauge are painted. Use a separate live energy value.',
  'The gold center slot is baked in. Replace the grid for selectable inventory.',
  'The moth and book occupy the right edge. Keep spell names on a solid left rail.',
  'Keep the face visible. Confetti and bright highlights need an opaque text surface.',
  'The path is illustrative. Implement the actual puzzle and its solution separately.'
];
const sources = [];
function record(file, prompt, themes, kind, use, reserve, limit) {
  const data = fs.readFileSync('art/'+file);
  const width=data.readUInt32BE(16), height=data.readUInt32BE(20);
  const gcd=(a,b)=>b?gcd(b,a%b):a, d=gcd(width,height);
  const alpha=data[25]===6;
  assert.ok(prompt && data.toString('ascii',1,4)==='PNG', file);
  assert.equal(alpha, kind==='kit'||kind==='wide',file);
  const origin = Object.hasOwn(kits,file)||more.some(x=>file===x.key+'-ui-kit.png');
  sources.push({
    file:'art/'+file, themes, kind, use, reserve, prompt,
    date:'2027-01-01', tool:origin?'ChatGPT ImageGen':'Codex ImageGen',
    model:null, seed:null, references:[], transparent_background:alpha,
    width,height,aspect:width/d+':'+height/d,bytes:data.length,
    sha256:createHash('sha256').update(data).digest('hex'),
    limitation:limit, license:'CC-BY-4.0',
    outputs:sprites.filter(s=>s.source===file).map(s=>s.path)
  });
}
themes.forEach((id,i)=>{
  const bg=id+'-background.png', kit=kitNames[i]+'-ui-kit.png';
  if(reuse[id]){
    record(bg,expansion.prompt,[id],'scene',['Race','Harvest','Survival','Port'][i-6],
      'Left third','One quadrant of a four-scene sheet. At 768 × 512 avoid scaling up for print. Uses the '+reuse[id]+' component kit.');
    Object.assign(sources.at(-1),{sourceSheet:expansion.sheet,rect:expansion.crops[bg]});
    sources.find(s=>s.kind==='kit' && s.themes.includes(reuse[id])).themes.push(id);
    return;
  }
  record(bg,scenes[bg]||extra[bg],[id],'scene',hero[i],focal[i],limits[i]);
  record(kit,kits[kit]||more.find(x=>x.key===kitNames[i]).prompt,[id],'kit',
    'Control states and trim','Leave centers empty. Preserve alpha gutters.',
    i<3?'The sheet layout differs from the brief. Use the measured crop rectangles.':
      'Six large plates. No item icon set. The demo uses live item names.');
});
record('lantern-courier-storyboard.png',kits['lantern-courier-storyboard.png'],['cozy'],
  'story','Cutscene','Captions below frames','Four static JPEG crops. Composition and character details vary between panels.');
record('wide-buttons.png',extra['wide-buttons.png'],[...themes.slice(0,3),'farm','frost'],'wide','Large action buttons',
  'Center labels, protect both end caps','One normal state per style. Use effects for feedback or the state kit for separate variants.');
const cookbook = {
  version:1,
  instructions:'Use prompt verbatim for the original brief. Other fields are descriptive or proposed checks. Null means undisclosed. New renders can differ.',
  constraints:['One decision per screen','Keep labels, values and hit targets live','User-owned references only'],
  negatives:['No branding or known IP','No words or numbers','No device mockup'],
  qa:['Check alpha and dimensions','Test at 360, 768 and 1280 px','Check Thai marks and keyboard at 200%'],
  fallback:'Pick a reviewed file by SHA-256. Load it locally with live controls. Keep a solid surface if art fails.',
  sources
};
function output(file, value) {
  if (process.argv.includes('--check')) {
    assert.ok(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')===value, 'Rebuild '+file+' with node tools/build.cjs');
  } else fs.writeFileSync(file,value);
}
output('cookbook.json',JSON.stringify(cookbook,null,2)+'\n');
// file:// pages cannot reliably fetch JSON. Include a generated classic script.
const icons=require('../vectors/index.json').map(icon=>{
  const svg=fs.readFileSync(icon.path,'utf8');
  assert.equal(createHash('sha256').update(svg).digest('hex'),icon.sha256,icon.path);
  const body=svg.split('</title>')[1].split('</svg>')[0].trim();
  assert.ok(!body.replace(/<(path|circle|rect) [a-z0-9. =,"-]+\/>/gi,'').trim(),icon.path);
  assert.doesNotMatch(body,/on\w+\s*=|href|url\s*\(/i);
  return {...icon, body};
});
const catalog={sources,tokens,icons,reuse,sprites:sprites.map(({theme,name,path,width,height,source})=>({theme,name,path,width,height,source}))};
output('catalog.js','// Generated by tools/build.cjs\nconst catalog = '+JSON.stringify(catalog,null,2)+';\n');
console.log(sources.length+' source PNGs, '+sprites.length+' extractions');
