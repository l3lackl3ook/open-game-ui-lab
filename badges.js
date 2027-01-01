// Original rank crests. One renderer is used for the browser and the ZIP.
const badgeKit = (() => {
  const frames = [
    ['Shield','โล่','M64 8Q86 18 110 20V62Q109 96 64 119Q19 96 18 62V20Q42 18 64 8Z'],
    ['Orbit','วงโคจร','M64 10a54 54 0 1 0 0 108a54 54 0 1 0 0-108Z'],
    ['Hexagon','หกเหลี่ยม','M64 7L113 35V91L64 120L15 91V35Z'],
    ['Ticket','ตั๋ว','M15 20H113V48Q93 64 113 80V108H15V80Q35 64 15 48Z'],
    ['Fort','ป้อม','M14 16H33V26H52V16H76V26H95V16H114V92L64 118L14 92Z'],
    ['Diamond','เพชร','M64 5L123 63L64 122L5 63Z'],
    ['Arch','ซุ้มประตู','M18 110V54A46 46 0 0 1 110 54V110Z'],
    ['Circuit','วงจร','M32 15H96L114 33V94L96 112H32L14 94V33Z'],
    ['Banner','ธง','M18 14H110V116L64 102L18 116Z'],
    ['Star','ดาว','M64 6L82 20L106 17L108 42L122 64L106 83L105 107L83 106L64 121L45 106L23 107L22 83L6 64L20 42L22 17L46 20Z'],
    ['Petal','กลีบ','M64 13C91 3 117 30 111 57C127 88 96 119 64 111C32 119 1 88 17 57C11 30 37 3 64 13Z'],
    ['Crown','มงกุฎ','M9 24L40 38L64 9L88 38L119 24L104 99Q64 115 24 99Z']
  ];
  const marks = [
    ['Wings','ปีก','M36 39L4 27L12 43L24 47L11 48L22 60L32 60Z'],
    ['Laurel','ช่อใบไม้','M30 90Q6 76 10 42M16 70Q2 65 4 53Q15 55 16 70M23 82Q8 81 6 71Q17 70 23 82M12 55Q5 39 14 32Q18 45 12 55'],
    ['Bolt','สายฟ้า','M19 33L2 69H15L9 94L33 56H21L29 33Z'],
    ['Gem','อัญมณี','M16 42L29 64L16 86L3 64ZM16 38V28M16 90V100']
  ];
  const palettes = [
    ['#431f21','#ffac79','#ffefe3'],['#162f48','#a1d5fb','#f0faff'],
    ['#452911','#ffcb42','#fff6d6'],['#153c35','#5cf4ba','#dcfff3'],
    ['#301649','#c8a5ff','#fff1ff'],['#16183a','#f78ac9','#fff4df']
  ];
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function renderBadge(icon,f,m,rank){
    if(!Number.isInteger(rank)||rank<1||rank>6||!frames[f]||!marks[m])throw Error('Invalid badge');
    const [dark,accent,ink]=palettes[rank-1],outline='#111525';
    const frame=frames[f][2], mark=marks[m][2];
    const dots=Array.from({length:rank},(_,i)=>{
      const x=64+8*(i-(rank-1)/2);
      return '<path d="M'+x+' 90l3 4-3 4-3-4Z"/>';
    }).join('');
    const title=[icon.name,frames[f][0],marks[m][0],'Level '+rank].join(' · ');
    return '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128" role="img">'+
      '<title>'+esc(title)+'</title><desc>Open Game UI Lab · CC BY 4.0 · https://github.com/l3lackl3ook/open-game-ui-lab</desc>'+
      '<g stroke-linejoin="round" stroke-linecap="round">'+
      '<path d="'+frame+'" fill="'+dark+'" stroke="'+outline+'" stroke-width="7"/>'+
      '<path d="'+frame+'" fill="none" stroke="'+accent+'" stroke-width="3"/>'+
      '<g fill="'+accent+'" stroke="'+outline+'" stroke-width="2.5"><path d="'+mark+'"/>'+
      '<path transform="translate(128 0) scale(-1 1)" d="'+mark+'"/></g>'+
      '<circle cx="64" cy="61" r="29" stroke="'+accent+'" stroke-width="1.5" fill="'+dark+'"/>'+
      '<g transform="translate(40 37) scale(2)" stroke="'+ink+'" stroke-width="1.8" fill="none">'+icon.body+'</g>'+
      '<rect x="36" y="88" width="56" height="12" rx="6" fill="'+outline+'" stroke="'+accent+'" stroke-width="1.4"/>'+
      '<g fill="'+accent+'">'+dots+'</g></g></svg>';
  }
  return {frames,marks,renderBadge};
})();
if(typeof module!=='undefined')module.exports=badgeKit;
