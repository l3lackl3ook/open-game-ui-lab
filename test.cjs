// Run with node test.cjs. The fast suite never starts a browser or makes a request.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = f=>fs.readFileSync(f,'utf8');
const html=read('index.html');
const elements=new Map();
const local = target => {
  assert.ok(!target.includes('..') && !path.isAbsolute(target) && fs.existsSync(target),target);
};
const names=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(names.length,new Set(names).size);
let focused, selected, job, copied, checks=0;
function element(id){
  return {id,dataset:{},value:['genre','kind','platform'].includes(id)?'all':'',
    textContent:'',innerHTML:'',hidden:false,style:{setProperty(k,v){this[k]=v}},
    setAttribute(k,v){this[k]=v},classList:{toggle(k,v){this[k]=v}},
    focus(){focused=id},select(){selected=id},contains(){return false},querySelectorAll(){return []},
    querySelector(selector){return this.innerHTML.includes(selector.slice(1,-1))?element(selector):null}};
}
names.forEach(id=>elements.set(id,element(id)));
function get(id){
  if(id==='loading-meter'){
    assert.match(elements.get('scene').innerHTML,/id="loading-meter"/);
    if(!elements.has(id))elements.set(id,element(id));
  }
  assert.ok(elements.has(id),'Missing control '+id);
  return elements.get(id);
}
const document={documentElement:element('root'),body:element('body'),getElementById:get,querySelectorAll(){return []}};
const context=vm.createContext({document,navigator:{clipboard:{writeText:t=>{copied=t}}},
  setInterval(fn){job=fn;return 1},clearInterval(){job=null}});
const js=code=>vm.runInContext(code,context);
const scripts=[...html.matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(scripts,['catalog.js','app.js']);
scripts.forEach(f=>js(read(f)));
assert.match(get('scene').innerHTML,/เริ่มเกม/);
function fire(id,property,value){
  assert.ok(get(id).innerHTML.includes('data-'+property+'="'+value+'"'),id+' '+value);
  const dataset={[property==='theme-id'?'themeId':property]:value};
  get(id).onclick({target:{closest:()=>({dataset})}});
}
function select(id,value){get(id).value=value;get(id).onchange()}
const click=action=>fire('scene','action',action);
const page=id=>fire('screens','page',id);
const theme=id=>fire('themes','theme-id',id);
const at=p=>assert.equal(js('page'),p);
function refs(s){
  for(const [,file] of s.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(file.startsWith('#'))get(file.slice(1));else local(file);
  }
  for(const image of s.matchAll(/<img\b[^>]*>/g))assert.match(image[0],/\balt="/);
}
refs(html);
assert.ok(!/<(?:link|script|img)\b[^>]*https?:/.test(html));
const seen=new Set();
for(const locale of ['th','en']){
  if(document.documentElement.lang!==locale)get('lang').onclick();
  for(const id of js('ids')){
    theme(id);
    for(const screen of js('Object.keys(pages)')){
      if(screen==='cutscene'&&id!=='cozy')continue;
      page(screen);at(screen);
      const markup=get('scene').innerHTML;
      assert.ok(markup.length>50&&!/undefined|NaN/.test(markup),screen);
      refs(markup);refs(get('assets').innerHTML);
      assert.equal(js('theme'),id);
      for(const val of Object.values(get('demo').style).filter(v=>typeof v==='string')){
        for(const m of val.matchAll(/url\("([^"]+)"\)/g))local(m[1]);
      }
      checks++;
    }
    for(const source of js('sources()')){
      select('source',source.kind);
      assert.equal(get('verbatim').value,source.prompt);
      assert.equal(get('download').href,source.file);
      assert.equal(get('sample').src,source.file);
      seen.add(source.file);
    }
    for(const filter of ['buttons','panels','story','items','all']){
      select('kind',filter);refs(get('assets').innerHTML);
    }
    page('home');assert.match(get('scene').innerHTML,/ disabled/);
    click('start');
    if(id==='cozy'){at('cutscene');click('skip')}
    at('loading');click('error');at('error');click('retry');
    get('copy').focus();
    assert.ok(job);for(let n=0;n<10;n++)job();
    at('hud');assert.equal(job,null);assert.equal(focused,'copy');
    assert.match(get('updates').textContent,/64%/);click('inventory');
    for(let n=0;n<6;n++){
      click('item-'+n);assert.equal(js('selected'),n);
      assert.equal(focused,'[data-action="item-'+n+'"]');
      assert.ok(!get('scene').innerHTML.includes('undefined'));
    }
    click('use');at('hud');assert.equal(js('energy'),84);
    for(let n=0;n<5;n++)click('energy');
    at('lose');click('restart');assert.equal(js('energy'),100);
    click('quest');click('finish');at('win');click('home');
    page('cutscene');assert.equal(js('theme'),'cozy');
    for(let n=1;n<=4;n++){assert.match(get('scene').innerHTML,new RegExp('story-'+n+'\\.jpg'));click('next')}
    at('loading');click('simulate');page('home');assert.equal(job,null);
  }
}
assert.equal(seen.size,14);
select('platform','mobile');assert.equal(js('matches().join()'),'pixel,pastel');
page('cutscene');assert.notEqual(js('page'),'cutscene');assert.equal(get('platform').value,'mobile');
select('genre','dark');assert.equal(get('empty').hidden,false);assert.equal(get('result').hidden,true);
get('reset').onclick();assert.equal(js('matches().length'),6);
get('scale').onclick();assert.equal(document.body.classList.big,true);
get('scale').onclick();assert.equal(document.body.classList.big,false);
get('lang').onclick();assert.equal(document.documentElement.lang,'th');
process.argv.push('--check');
require('./tools/build.cjs');
require('./tests/verify.cjs');
async function copyChecks(){
  await get('copy').onclick();assert.equal(copied,get('verbatim').value);
  context.navigator.clipboard=undefined;
  await get('copy').onclick();assert.equal(selected,'verbatim');assert.equal(get('prompt').open,true);
  console.log('PASS',checks,'distinct mocked views, 12 interaction flows, 14 prompts, copy and fallback');
}
copyChecks().catch(e=>{console.error(e);process.exitCode=1});
