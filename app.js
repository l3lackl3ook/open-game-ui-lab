'use strict';
// All HTML below is built from reviewed local constants. No network inputs.
const $ = id => document.getElementById(id);
const themes = {
  cozy: ['Lantern Courier','เรือส่งโคม','Storybook','นิทานไทย','home','Follow the lanterns to the eastern pier.','ตามแสงโคมไปที่ท่าเรือตะวันออก','home book star letter lantern heart'],
  scifi: ['Orbital Rescue','กู้ภัยวงโคจร','Sci-fi','ไซไฟ','hud','Lock on to the stranded tug.','ระบุตำแหน่งยานที่ขาดการติดต่อ','radio nav beacon oxygen wrench inventory'],
  pixel: ['Moss Garden','สวนมอส','Pixel RPG','พิกเซล RPG','inventory','Find a seedling for the forest nursery.','หาต้นกล้าให้เรือนเพาะชำในป่า','acorn mushroom potion sprout key crystal'],
  dark: ['Night Gate','ประตูรัตติกาล','Gothic','กอทิก','quest','Open the spellbook and awaken the moth.','เปิดตำราเวทเพื่อปลุกผีเสื้อกลางคืน','Relic Seal Rune Key Map Candle'],
  pastel: ['Candy Cloud','เมฆลูกกวาด','Arcade','อาร์เคด','win','Collect three stars above the clouds.','เก็บดาวสามดวงเหนือก้อนเมฆ','Star Gem Gift Coin Heart Ticket'],
  minimal: ['Sprint Lab','เส้นทางปริศนา','Puzzle','ปริศนา','loading','Connect a path through the sliding tiles.','ต่อเส้นทางบนกระเบื้องเลื่อนให้ครบ','Pass Badge Timer Boost Map Medal'],
  rally: ['Copper Ridge','โค้งตะวันลับ','Racing','แข่งรถ','hud','Cross the summit before sunset.','ขับข้ามยอดเขาก่อนอาทิตย์ตก','Tire Fuel Map Clock Turbo Brake'],
  farm: ['Pumpkin Yard','ไร่ฟักทอง','Farming','ทำฟาร์ม','home','Bring the hens home before sunset.','พาแม่ไก่กลับเล้าก่อนค่ำ','Corn Eggs Water Seed Hoe Apple'],
  frost: ['Aurora Camp','ค่ายแสงเหนือ','Survival','เอาตัวรอด','quest','Keep the fire burning through the night.','รักษากองไฟให้ติดตลอดคืน','Flint Rope Lantern Fuel Axe Boots'],
  port: ['Sunlit Harbor','นครริมทะเล','Strategy','วางแผน','inventory','Supply the port before the fleet sails.','ส่งเสบียงให้ทันก่อนกองเรือออก','Gold Wheat Wood Sail Stone Clay']
};
const itemsTH = 'บ้าน หนังสือ ดาว จดหมาย โคมไฟ หัวใจ วิทยุ นำทาง สัญญาณ ออกซิเจน ประแจ กระเป๋า ลูกโอ๊ก เห็ด ยา ต้นกล้า กุญแจ ผลึก วัตถุโบราณ ตรา อักขระ กุญแจ แผนที่ เทียน ดาว อัญมณี ของขวัญ เหรียญ หัวใจ ตั๋ว บัตร ตรารับรอง นาฬิกา เร่งเวลา แผนที่ เหรียญรางวัล'.split(' ');
const ids = Object.keys(themes);
itemsTH.push(...'ยาง น้ำมัน แผนที่ เวลา เทอร์โบ เบรก ข้าวโพด ไข่ น้ำ เมล็ด จอบ แอปเปิล หินไฟ เชือก ตะเกียง เชื้อเพลิง ขวาน รองเท้า ทอง ข้าว ไม้ ใบเรือ หิน ดิน'.split(' '));
const pages = {
  home:['เมนู','Menu'], loading:['โหลด','Loading'], hud:['สถานะ','HUD'],
  inventory:['คลังของ','Inventory'], quest:['ภารกิจ','Quest'], win:['ชนะ','Win'],
  lose:['แพ้','Lose'], cutscene:['คัทซีน','Story'], error:['ข้อผิดพลาด','Error']
};
const kinds = {scene:['ฉาก','Scene'], kit:['ชุดชิ้นภาพ','UI sheet'], wide:['ปุ่มขนาดใหญ่','Wide buttons'], story:['คัทซีน','Storyboard']};
const captions = [
  ['เรือน้อยลอยผ่านหมู่บ้านยามค่ำ','A little boat glides through the village at dusk.'],
  ['ที่ท่าเรือมีโคมดวงหนึ่งกะพริบ','One lantern flickers by the pier.'],
  ['จดหมายตราดอกบัวลอยมาตามน้ำ','A lotus-sealed letter drifts towards the boat.'],
  ['ถึงเวลานำจดหมายไปส่งแล้ว','Time to deliver the letter.']
];
let theme='cozy', page='home', lang='th', energy=64, selected=0, story=0, progress=0, timer, enlarged=false;
const L=(th,en)=>lang==='th'?th:en;
const tr=pair=>L(...pair);
const current=()=>themes[theme];
const sources=()=>catalog.sources.filter(s=>s.themes.includes(theme));
const sceneFor=id=>catalog.sources.find(s=>s.kind==='scene'&&s.themes.includes(id));
const kitId=()=>catalog.reuse[theme]||theme;
const byTheme=()=>catalog.sprites.filter(s=>s.theme===kitId() && (theme===kitId()||!s.path.endsWith('.jpg')));
const sprite=name=>'sprites/'+kitId()+'-'+name+'.png';
const format=id=>sceneFor(id).width>sceneFor(id).height?'desktop':'mobile';
const button=(action,text,alt=false,disabled=false)=>
  '<button class="art-btn'+(alt?' alt':'')+'" data-action="'+action+'"'+(disabled?' disabled':'')+'><span>'+text+'</span></button>';
const meter=(title,n)=>'<div class="meter"><label>'+title+' · '+n+'%<progress max="100" value="'+n+'">'+n+'%</progress></label></div>';
const panel=body=>'<div class="panel">'+body+'</div>';
const heading=text=>'<h3>'+text+'</h3>';
const announce=text=>{$('status').textContent=text};
function stop(){clearInterval(timer);timer=null}
function runLoading(){
  stop();
  if(progress>=100)return;
  timer=setInterval(()=>{
    progress=Math.min(100,progress+10);
    if(progress===100){
      const inside=$('scene').contains(document.activeElement);
      go('hud',inside?'screen':'');
      return;
    }
    $('loading-meter').innerHTML=meter(L('กำลังโหลด','Loading'),progress);
  },280);
}
function view(){
  const name=L(current()[1],current()[0]);
  const mission=L(current()[6],current()[5]);
  const back=button('hud',L('กลับ','Back'),true);
  switch(page){
    case 'home':
      return '<div class="menu">'+heading(name)+button('start',L('เริ่มเกม','Start game'))+
        button('quest',L('ดูภารกิจ','View quest'),true)+button('locked',L('ยังไม่ปลดล็อก','Locked'),true,true)+'</div>';
    case 'loading':
      return panel(heading(L('เตรียมฉาก','Prepare scene'))+'<div id="loading-meter">'+meter(L('กำลังโหลด','Loading'),progress)+'</div>'+
        button('simulate',L('จำลองการโหลด','Run demo'))+button('error',L('จำลองข้อผิดพลาด','Simulate error'),true)+button('hud',L('ข้าม','Skip'),true));
    case 'error':
      return panel(heading(L('โหลดฉากไม่สำเร็จ','Scene unavailable'))+'<p>'+L('ตัวอย่างข้อผิดพลาด ลองโหลดใหม่ได้','Simulated error. The scene can be retried.')+'</p>'+
        button('retry',L('ลองโหลดใหม่','Retry load'))+button('home',L('กลับเมนู','Main menu'),true));
    case 'hud':
      return '<div class="hud">'+panel('<strong>'+L('ภารกิจ 3/10','Quest 3/10')+'</strong><p>'+mission+'</p>'+meter(L('พลังงาน','Energy'),energy))+
        '<div class="stack">'+button('energy',L('ใช้พลัง −20','Use energy −20'))+button('inventory',tr(pages.inventory),true)+button('quest',tr(pages.quest),true)+'</div></div>';
    case 'inventory': {
      const names=current()[7].split(' ');
      const label=i=>L(itemsTH[ids.indexOf(theme)*6+i],names[i][0].toUpperCase()+names[i].slice(1));
      const slots=names.map((name,i)=>{
        const icon=byTheme().find(s=>s.name===name);
        return '<button class="slot" aria-pressed="'+(i===selected)+'" data-action="item-'+i+'" aria-label="'+label(i)+'">'+
          (icon?'<img src="'+icon.path+'" alt="">':label(i))+'</button>';
      }).join('');
      return panel(heading(tr(pages.inventory))+'<div class="slots">'+slots+'</div><p>'+L('เลือกแล้ว · ','Selected · ')+label(selected)+'</p>'+
        button('use',L('ใช้ไอเทม +20','Use item +20'))+back);
    }
    case 'quest':
      return panel(heading(theme==='dark'?L('ตำราเวท','Spellbook'):L('ภารกิจใหม่','New quest'))+'<p>'+mission+'</p>'+
        button('finish',L('ส่งภารกิจ','Complete quest'))+back);
    case 'win':
    case 'lose': {
      const won=page==='win';
      return panel(heading(won?L('ผ่านด่านแล้ว','Level clear'):L('พลังงานหมด','Out of energy'))+
        '<p>'+ (won?L('รางวัล · ดาว 3 ดวง','Reward · 3 stars'):L('พักแล้วลองอีกครั้ง','Rest and try again.'))+'</p>'+
        button('restart',won?L('เล่นต่อ','Continue'):L('ลองอีกครั้ง','Try again'))+button('home',L('กลับเมนู','Main menu'),true));
    }
    case 'cutscene':
      return '<div class="story"><img src="sprites/story-'+(story+1)+'.jpg" alt=""><div class="caption"><strong lang="en">Lantern Courier · '+(story+1)+' / 4</strong><p>'+
        tr(captions[story])+'</p><div class="row">'+button('next',story===3?L('จบฉาก','Finish'):L('ถัดไป','Next'))+button('skip',L('ข้าม','Skip'),true)+'</div></div></div>';
  }
}
function drawScene(focus=''){
  const scene=$('scene');
  scene.className=page+' '+format(theme);
  scene.innerHTML=view();
  $('screenTitle').textContent=tr(pages[page])+' · '+(page==='cutscene'?'Lantern Courier':current()[0]);
  $('updates').textContent=page==='cutscene'?(story+1)+' / 4 · '+tr(captions[story]):
    page==='hud'?L('พลังงาน ','Energy ')+energy+'%':$('screenTitle').textContent;
  $('screens').querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.page===page?'page':'false'));
  if(focus){
    const next=scene.querySelector('[data-action="'+focus+'"]');
    (next||$('demo')).focus();
  }
}
function go(next,focus='screen'){
  stop(); page=next;
  if(page==='cutscene')story=0;
  if(page==='loading')progress=0;
  if(page==='home')energy=64;
  drawScene(focus);
  if(page==='cutscene'&&theme==='cozy')$('source').value='story';
  else if($('source').value==='story')$('source').value='scene';
  drawSource();
}
function action(key){
  if(key.startsWith('item-')){
    selected=Number(key.slice(5));drawScene(key);return;
  }
  switch(key){
    case 'start': go(theme==='cozy'?'cutscene':'loading');return;
    case 'next':
      if(story<3){story++;drawScene('next');return}
      go('loading');return;
    case 'skip':go('loading');return;
    case 'simulate':case 'retry': go('loading','simulate');runLoading();return;
    case 'energy':
      energy=Math.max(0,energy-20);
      if(!energy)go('lose');else drawScene('energy');
      return;
    case 'use':energy=Math.min(100,energy+20);go('hud');return;
    case 'finish':go('win');return;
    case 'restart':energy=100;go('hud');return;
    default:if(Object.hasOwn(pages,key))go(key);
  }
}
function drawSource(){
  const source=sources().find(s=>s.kind===$('source').value)||sources()[0];
  $('size').textContent=source.width+' × '+source.height+' · '+source.aspect+' · '+(source.bytes/1048576).toFixed(2)+' MiB';
  $('verbatim').value=source.prompt;
  $('sample').src=source.file;
  $('sample').alt=tr(kinds[source.kind])+' · '+L(current()[1],current()[0]);
  $('limit').textContent=source.limitation+' '+source.tool+' · '+source.date+' · Model undisclosed.';
  $('download').href=source.file;
  $('download').textContent=L('ดาวน์โหลด ','Download ')+tr(kinds[source.kind])+' PNG ↓';
  announce('');
}
function assetKind(name){
  if(name.startsWith('story-'))return 'story';
  if(/^(wide|primary|hover|pressed|disabled|secondary)/.test(name))return 'buttons';
  return /panel|progress|slot|quest|victory|fill|radar/.test(name)?'panels':'items';
}
function drawAssets(){
  const matches=byTheme().filter(s=>$('kind').value==='all'||assetKind(s.name)===$('kind').value);
  $('assets').innerHTML=matches.map(s=>'<a href="'+s.path+'" download class="tile" lang="en"><img loading="lazy" width="'+s.width+'" height="'+s.height+'" src="'+s.path+'" alt=""><b>'+s.name+' ↓</b><small>'+s.width+' × '+s.height+'</small></a>').join('')||
    '<p>'+L('ไม่มีชิ้นภาพประเภทนี้ในชุดที่เลือก','No assets of this kind in this kit.')+'</p>';
}
function matches(){
  return ids.filter(id=>($('genre').value==='all'||$('genre').value===id)&&
    ($('platform').value==='all'||$('platform').value===format(id)));
}
function drawThemes(){
  const storyButton=$('screens').querySelector('[data-page="cutscene"]');
  if(storyButton)storyButton.hidden=!matches().includes('cozy');
  $('themes').innerHTML=matches().map(id=>'<button data-theme-id="'+id+'" aria-pressed="'+(theme===id)+'"><img alt="" src="'+sceneFor(id).file+'"><span>'+L(themes[id][3],themes[id][2])+'</span></button>').join('');
}
function paint(){
  drawThemes();
  const colors=catalog.tokens.palettes[theme];
  document.body.dataset.theme=theme;
  const style=$('demo').style;
  style.setProperty('--picture','url("'+sceneFor(theme).file+'")');
  style.setProperty('--accent',colors[1]);
  for(const state of ['primary','hover','pressed','disabled']){
    style.setProperty('--'+state,'url("'+sprite(state)+'")');
  }
  style.setProperty('--large',byTheme().some(i=>i.name==='wide')?'url("'+sprite('wide')+'")':'var(--primary)');
  $('counter').textContent=String(ids.indexOf(theme)+1).padStart(2,'0')+' / '+ids.length;
  $('title').textContent=L(current()[1],current()[0]);
  $('category').textContent=L(current()[3],current()[2])+' · '+(format(theme)==='mobile'?L('มือถือ','Mobile'):L('เดสก์ท็อป','Desktop'));
  $('lead').textContent=L(current()[6],current()[5]);
  $('swatches').innerHTML=colors.map(hex=>'<span><i style="background:'+hex+'"></i>'+hex+'</span>').join('');
  const prev=$('source').value;
  $('source').innerHTML=sources().map(s=>'<option value="'+s.kind+'">'+tr(kinds[s.kind])+'</option>').join('');
  $('source').value=sources().some(s=>s.kind===prev)?prev:'scene';
  drawScene();drawAssets();drawSource();
}
function choose(id){
  stop();theme=id;page=current()[4];energy=64;progress=0;story=0;selected=0;
  $('kind').value='all';$('source').value='scene';$('prompt').open=false;
  paint();
}
function filter(){
  const list=matches();
  $('reset').hidden=$('platform').value==='all'&&$('genre').value==='all';
  $('result').hidden=!list.length;
  $('empty').hidden=!!list.length;
  if(!list.length){stop(); drawThemes();return}
  if(list.includes(theme))drawThemes();else choose(list[0]);
}
function language(){
  document.documentElement.lang=lang;
  if(typeof refreshLibrary==='function')refreshLibrary();
  document.title='Open Game UI Lab · '+L('ตัวอย่างหน้าจอเกมและชุดภาพ','Game screens and assets');
  $('lang').textContent=L('English','ไทย');$('lang').lang=L('en','th');
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.dataset.th??=el.textContent;el.textContent=L(el.dataset.th,el.dataset.en);
  });
  const prev=$('genre').value||'all';
  $('genre').innerHTML='<option value="all">'+L('ทุกแนว','All genres')+'</option>'+ids.map(id=>'<option value="'+id+'">'+L(themes[id][3],themes[id][2])+'</option>').join('');
  $('genre').value=prev;
  $('screens').innerHTML=Object.keys(pages).map(k=>'<button data-page="'+k+'">'+tr(pages[k])+(k==='cutscene'?L(' · นิทานไทย',' · Storybook'):'')+'</button>').join('');
  paint();
}
$('themes').onclick=e=>{
  const b=e.target.closest('[data-theme-id]');
  if(!b)return;
  choose(b.dataset.themeId);
  $('themes').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
};
$('screens').onclick=e=>{
  const b=e.target.closest('[data-page]');
  if(b){if(b.dataset.page==='cutscene'&&theme!=='cozy'){
    if(!matches().includes('cozy'))return;
    choose('cozy');
  }go(b.dataset.page,'')}
};
$('scene').onclick=e=>{
  const b=e.target.closest('[data-action]');
  if(b&&!b.disabled)action(b.dataset.action);
};
$('copy').onclick=async()=>{
  const text=$('verbatim').value;
  try{
    await navigator.clipboard.writeText(text);
    announce(L('คัดลอกแล้ว','Copied'));
  }catch{
    $('prompt').open=true;$('verbatim').focus();$('verbatim').select();
    announce(L('เลือกข้อความแล้ว กด Ctrl+C หรือ ⌘C','Text selected. Press Ctrl+C or ⌘C.'));
  }
};
$('scale').onclick=()=>{
  enlarged=!enlarged;document.body.classList.toggle('big',enlarged);
  $('scale').setAttribute('aria-pressed',String(enlarged));
};
$('lang').onclick=()=>{lang=L('en','th');language()};
$('source').onchange=drawSource;
$('kind').onchange=drawAssets;
$('platform').onchange=$('genre').onchange=filter;
$('reset').onclick=()=>{$('genre').value=$('platform').value='all';filter()};
language();
