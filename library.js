'use strict';
// Loaded before app.js, initialized by language() after the offline catalog is ready.
const fontFaces=[
  ['Lab Score','labscore','LabScore-Bold'],
  ['Chakra Petch','chakrapetch','ChakraPetch-Bold'],
  ['Mali','mali','Mali-Bold']
];
function drawIcons(){
  const key=$('category-filter').value||'all';
  const filtered=catalog.icons.filter(i=>key==='all'||i.category===key);
  $('icon-list').innerHTML=filtered.map(i=>
    '<a class="icon" download href="'+i.path+'"><img src="'+i.path+'" alt="" width="32" height="32">'+
    '<span>'+L(i.th,i.name)+' ↓</span></a>').join('');
}
function drawCrest(){
  const i=Number($('symbol').value), f=Number($('frame').value);
  const m=Number($('ornament').value), rank=Number($('rank').value);
  const symbol=catalog.icons[i];
  const svg=badgeKit.renderBadge(symbol,f,m,rank);
  $('crest').innerHTML=svg;
  const filename=symbol.path.split('/').at(-1).slice(0,-4);
  $('one-badge').download=filename+'-f'+(f+1)+'-m'+(m+1)+'-r'+rank+'.svg';
  $('one-badge').href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
function fillOptions(id,options,start=0,initial=start){
  const el=$(id), before=el.value;
  el.innerHTML=options.map((name,i)=>'<option value="'+(i+start)+'">'+name+'</option>').join('');
  el.value=before||String(initial);
  el.onchange=drawCrest;
}
function refreshLibrary(){
  drawIcons();
  $('category-filter').onchange=drawIcons;
  fillOptions('symbol',catalog.icons.map(i=>L(i.th,i.name)),0,16);
  fillOptions('frame',badgeKit.frames.map(([en,th])=>L(th,en)));
  fillOptions('ornament',badgeKit.marks.map(([en,th])=>L(th,en)));
  fillOptions('rank',[1,2,3,4,5,6],1,3);
  drawCrest();
  $('font-grid').innerHTML=fontFaces.map(([name,folder,file],i)=>
    '<article><h3 lang="en">'+name+' Bold</h3><p id="font-'+i+'" style="font-family:&quot;'+name+'&quot;,sans-serif"></p>'+
    '<div class="row"><a download href="fonts/'+folder+'/'+file+'.ttf">TTF ↓</a>'+
    '<a download href="fonts/'+folder+'/OFL.txt">OFL 1.1 ↓</a></div></article>').join('');
  const sample=() => fontFaces.forEach((font,i)=>{
    const el=document.getElementById('font-'+i);
    if(el)el.textContent=$('try-text').value||'น้ำขึ้นที่ท่าเรือ · Save & Exit';
  });
  $('try-text').oninput=sample;
  sample();
  $('share').onclick=async()=>{
    const url='https://l3lackl3ook.github.io/open-game-ui-lab/';
    try{
      if(navigator.share)await navigator.share({title:'Open Game UI Lab',url});
      else{await navigator.clipboard.writeText(url);$('share-status').textContent=L('คัดลอกลิงก์แล้ว','Link copied');}
    }catch(e){if(e.name!=='AbortError')$('share-status').textContent=url}
  };
}
