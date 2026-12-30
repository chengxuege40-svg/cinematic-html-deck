// Each waypoint is a piece of the illustration. Page offsets are derived from the deck.
const trails=[
 ['金屏鹤影','cranes',[10,28,50,72,91],[58,47,43,46,28]],
 ['纸上行旅','paper',[13,28,52,75,89],[27,44,47,44,75]],
 ['拼贴声场','press',[10,29,50,71,91],[41,48,49,55,45]],
 ['光路图','light',[9,24,46,72,91],[48,48,48,48,48]],
 ['青绿长卷','hills',[10,24,49,73,92],[71,46,38,56,42]],
 ['机械控制台','bench',[9,26,50,72,91],[52,42,49,52,47]],
 ['海岸航线','sail',[10,30,53,71,92],[47,61,44,62,53]],
 ['朱雀五殿','palace',[9,28,50,73,92],[48,45,37,48,53]],
 ['蓝光手记','beam',[10,30,50,70,90],[50,48,50,52,48]]
]
const nonPoster=s=>!['cover','end'].includes(s.type)
function atlasButton(s){
 if(s.type==='index'||!parts().length)return ''
 return '<button class="mapKey" data-act="atlas" title="打开'+trails[theme][0]+' · V" aria-label="章节长卷 V"><svg viewBox="0 0 32 22"><path d="M2 5L11 2L21 5L30 2V17L21 20L11 17L2 20ZM11 2V17M21 5V20"/></svg><span>'+trails[theme][0]+'</span></button>'
}
function routeRange(n){
 let list=doc.slides.flatMap((s,i)=>s.sec===n?[i+1]:[])
 return list.length>1?num(list[0])+'–'+num(list.at(-1)):num(list[0])
}
function chapterPeek(n){
 const entry=doc.slides.find(s=>s.sec===n)
 if(!entry)return ''
 return '<span aria-hidden="true" class="chapterPeek" style="'+handlePan(n)+'"><i></i><span><small>'+num(n)+'　/　'+esc(doc.chapters[n].en)+'　·　'+routeRange(n)+'</small><b>'+esc(pageTitle(entry))+'</b></span></span>'
}
function ribbonCut(parent,sec){
 if(sec<1||sec>5)return
 const band=transient(parent,'cutRail',stops().map(p=>'<i class="'+(p.n===sec?'on':'')+'" style="'+handlePan(p.n)+'"></i>').join(''))
 all('i',band).forEach((piece,k)=>piece.animate([{opacity:0,translate:'0 25px'},{opacity:1,translate:'0 0',offset:.27},{opacity:1,offset:.86},{opacity:0}],{duration:1210,delay:220+k*44,fill:'both',easing:flightEase}))
}
function stops(){
 return parts().map(n=>({n,from:firstSec(n),name:doc.chapters[n].name,en:doc.chapters[n].en,
   x:trails[theme][2][n-1],y:trails[theme][3][n-1],range:routeRange(n)}))
}
function atlasLayout(s,dialogMode=false){
 const list=stops(),title=dialogMode?trails[theme][0]:s.title
 const path=list.map((p,i)=>(i?'L':'M')+p.x*12+' '+p.y*4).join(' ')
 const line=path?'<path d="'+path+'" stroke-dasharray="3 9"/>':''
 const fallback=dialogMode?'':s.body
 return '<section class="atlas" style="--places:'+Math.max(1,list.length)+'">'+
  '<div class="atlasHead"><div>'+emblem(theme,'routeSeal')+'<h2>'+esc(title)+'</h2></div><p class="routeLine" aria-live="polite">'+esc(fallback)+'</p>'+
  (dialogMode?btn('close','关闭长卷'):'')+'</div>'+
  '<div class="routeView"><div class="mapThread"><svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">'+line+'</svg></div>'+
  '<div class="routeGlint"></div>'+list.map((p,i)=>{
   const a=i?(p.x+list[i-1].x)/2:0,b=i+1<list.length?(p.x+list[i+1].x)/2:100
   return '<button class="hot" data-segment="'+p.n+'" data-go="'+p.from+'" style="left:'+a+'%;width:'+(b-a)+'%;--point:'+(p.x-a)*100/(b-a)+'%;--level:'+p.y+'%" tabindex="-1" aria-label="'+esc(p.name)+'"><span><i></i></span></button>'
  }).join('')+'</div>'+
  '<div class="routeKeys">'+list.map(p=>'<button class="waypoint" data-go="'+p.from+'" data-segment="'+p.n+'" title="'+esc(pageTitle(doc.slides[BEATS[p.from].i]))+'"><i>'+num(p.n)+'</i><div><strong>'+esc(p.name)+'</strong><small>'+esc(p.en)+'</small></div><b>'+p.range+'</b></button>').join('')+'</div></section>'
}
function wireAtlas(el,print,selected=0){
 if(print)return
 const row=$('.atlas',el),line=$('.routeLine',el),base=line.textContent
 const buttons=all('[data-segment]',el)
 function point(n){
  let p=stops().find(o=>o.n===n)
  for(let b of buttons)b.classList.toggle('lit',+b.dataset.segment===n)
  row.classList.toggle('focused',!!p)
  if(p){
   row.style.setProperty('--sx',p.x+'%');row.style.setProperty('--sy',p.y+'%')
   line.textContent='第 '+p.range+' 页　／　'+pageTitle(doc.slides[BEATS[p.from].i])
  }else line.textContent=base
 }
 for(const b of buttons){
  b.onpointerenter=b.onfocus=()=>point(+b.dataset.segment)
  b.onblur=()=>point(selected)
 }
 row.onpointerleave=()=>point(selected)
 if(selected)point(selected)
}
function openAtlas(){
 if(locked||!parts().length)return
 if(dialog.open){dialog.close();return}
 stopTour();stopFilm()
 const idx=doc.slides.findIndex(s=>s.type==='index')
 const current=BEATS[cur].sec
 dialog.classList.add('atlasDialog')
 dialog.innerHTML=atlasLayout(null,true)
 dialog.addEventListener('close',()=>{dialog.classList.remove('atlasDialog');dialog.replaceChildren()},{once:true})
 wireAtlas(dialog,false,current)
 dialog.showModal()
 dialog.setAttribute('aria-label',idx>=0?pageTitle(doc.slides[idx]):trails[theme][0])
}
// Original engraved corners and brasswork. Shapes remain vector in the printed copy.
function filigree(n){
 const line=(d,w=1)=>'<path d="'+d+'" stroke-width="'+w+'"/>'
 const ring=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>'
 const ornament=[
 ()=>repeatMark(12,k=>line('M3 4L'+(16+9*k)+' '+(75-5.6*k)))+line('M4 69Q41 25 103 4M4 60Q39 19 86 4',2),
 ()=>line('M3 76V4H118M9 58V10H73',1.6)+ring(20,21,11)+line('M4 39L37 28 45 30 57 23 64 27 91 12'),
 ()=>repeatMark(7,i=>line('M'+(7+i*13)+' 5l-6 20',7))+line('M4 35V74M0 51H24M102 5H139',2),
 ()=>line('M3 73L30 5 79 35 11 54 122 3M1 12L79 35M9 53L31 6 69 9 122 3')+ring(30,6,4),
 ()=>repeatMark(6,i=>line('M5 '+(69-i*6)+' Q30 '+(7+i)+' 42 '+(24+i*2)+'T76 '+(19-i*2)+'T130 5'))+ring(22,13,9),
 ()=>ring(17,17,12)+line('M10 24L24 10',3)+repeatMark(10,i=>line('M'+(38+i*9)+' 4v'+(i%3?8:18),2))+line('M4 35V71',3),
 ()=>repeatMark(4,i=>line('M2 '+(26+i*6)+'q12 -10 26 0t26 0t26 0t26 0'))+line('M7 18A14 14 0 0 1 35 18Z',2),
 ()=>line('M4 76V4H135M10 69V10H106M18 65V17H70M3 35H36V3M13 25H25V13')+
  repeatMark(4,i=>line('M19 '+(66-i*4)+'C50 '+(43-i*7)+' 40 '+(74-i*9)+' 68 '+(36-i*4)+'S108 44 127 20'))+ring(45,32,5),
 ()=>line('M4 66V6H126',1.8)+line('M12 52V14H86',1)+ring(22,22,7)+line('M29 22L108 6M28 27L92 44',1.2)
 ]
 return '<svg class="flourish" viewBox="0 0 140 78" fill="none" stroke="currentColor" aria-hidden="true">'+ornament[n]()+'</svg>'
}
function detailBorder(s,i){
 if(!nonPoster(s)||s.type==='index')return ''
 const edge=filigree(theme)
 return '<div class="garnish" aria-hidden="true">'+edge+edge+'<div class="folioNo"><i></i>'+num(i+1)+'　/　'+num(doc.slides.length)+'<i></i></div></div>'
}
function handlePan(n){
 // Full width is scaled to five times the visible crop. Account for CSS percentage positioning.
 const x=trails[theme][2][Math.min(4,Math.max(0,n-1))],y=trails[theme][3][Math.min(4,Math.max(0,n-1))]
 return '--u:'+sq((x-10)*1.25)+'%;--v:'+y+'%'
}
function pageToken(s,i){
 const prev=i>0?i-1:0,next=Math.min(doc.slides.length-1,i+1)
 return '<div class="bookMark"><button data-go="'+first(prev)+'" title="上一页" aria-label="上一页">'+icon('prev')+'</button><button class="backToMap" data-act="atlas">'+emblem(theme,'miniIcon')+'<span>'+esc(doc.chapters[s.sec].name)+'</span><em>'+num(i+1)+' / '+num(doc.slides.length)+'</em></button><button data-go="'+first(next)+'" aria-label="下一页" title="下一页">'+icon('next')+'</button></div>'
}
function viewfinder(s){
 const lens=s.type==='lens'
 return '<div class="findDetail"><div class="locator '+(lens?'targetView':'divideView')+'"><i></i>'+
 (lens?'<button type="button" class="track" aria-label="定位图，拖动或用方向键移动镜片"></button>':'<input class="track" aria-label="调整左右比例" type="range" min="0" max="100">')+
 '</div><div class="positionRead"><small>'+(lens?'镜片位置':'左右占比')+'</small><strong></strong><button data-center="true">'+icon('reset')+'居中</button></div></div>'
}
function locateDetail(el,x,y){
 const view=$('.findDetail',el)
 if(!view)return
 view.style.setProperty('--ax',x+'%');view.style.setProperty('--ay',y+'%')
 view.dataset.x=x;view.dataset.y=y
 const lens=doc.slides[+el.dataset.i]?.type==='lens'
 $('strong',view).textContent=lens?Math.round(x)+'% · '+Math.round(y)+'%':Math.round(x)+' : '+Math.round(100-x)
 if(!lens)$('.track',view).value=Math.round(x)
}
function bindFinder(el,s){
 const box=$('.locator',el),track=$('.track',box)
 const lens=s.type==='lens'
 const change=(x,y)=>{
  stopTour()
  if(lens){$('.inspection',el).classList.add('moving');moveLens(el,x,y)}
  else{$('.diff input',el).value=x;$('.diff',el).style.setProperty('--cut',x+'%');locateDetail(el,x,50)}
 }
 $('[data-center]',el).onclick=()=>change(50,50)
 if(!lens){track.oninput=()=>change(+track.value,50);return}
 const point=e=>{
  const r=box.getBoundingClientRect()
  change(sq(100*(e.clientX-r.left)/r.width),sq(100*(e.clientY-r.top)/r.height))
 }
 track.onpointerdown=e=>{track.setPointerCapture(e.pointerId);point(e)}
 track.onpointermove=e=>{if(track.hasPointerCapture(e.pointerId))point(e)}
 track.onkeydown=e=>{
  const move={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowDown:[0,3],ArrowUp:[0,-3]}[e.key]
  if(!move)return
  e.stopPropagation();e.preventDefault();let b=$('.findDetail',el)
  change(sq(+b.dataset.x+move[0]),sq(+b.dataset.y+move[1]))
 }
}
function difference(a,b,unit){
 const number=v=>v!=null&&String(v).trim()!==''&&Number.isFinite(+v)
 if(!number(a)||!number(b))return ''
 const d=Math.round((+b- +a)*1e6)/1e6
 return (d>0?'+':d<0?'−':'')+Math.abs(d)+(unit==='%'?' 个百分点':unit||'')
}
function comparisonCard(s){
 const bars=s.type==='bars'
 const labels=bars?[s.a,s.b]:s.items.map(x=>x[0])
 return '<div class="reading '+(bars?'rowReading':'pairReading')+'">'+
  (bars?'<div class="readingTop"><button aria-label="上一组" data-roll="-1">'+icon('prev')+'</button><span></span><button aria-label="下一组" data-roll="1">'+icon('next')+'</button></div>':'')+
  '<div class="readingBody">'+labels.slice(0,2).map((t,k)=>'<button data-step="'+k+'"><small>'+esc(t)+'</small><strong></strong></button>').join('')+'</div><div class="changeLine"><span>变化</span><b></b></div></div>'
}
function readPair(el,s,row,step,print){
 const box=$('.reading',el),bars=s.type==='bars'
 const r=bars?s.items[row]:null
 const values=bars?[[r[1],s.unit],[r[2],s.unit]]:s.items.slice(0,2).map(x=>x.slice(1,3))
 if(bars){
  el.dataset.row=row
  $('.readingTop span',box).textContent=r[0]+'　'+num(row+1)+' / '+num(s.items.length)
  all('.measure',el).forEach((e,k)=>e.classList.toggle('chosen',k===row&&!print))
 }
 const reveal=print||step>0
 all('.readingBody strong',box).forEach((e,k)=>e.textContent=k===0||reveal?values[k].join(''):'···')
 const delta=values.length===2&&values[0][1]===values[1][1]?difference(values[0][0],values[1][0],values[0][1]):''
 $('.changeLine span',box).textContent=reveal?delta?'变化':'':'下一拍'
 $('.changeLine b',box).textContent=reveal?delta:'显示对照值　→'
}
function miniatures(s){
 let steps=s.type==='steps',n=s.items.length
 return '<div class="collections '+(steps?'procession':'badges')+'">'+s.items.map((r,j)=>{
  let spot=1+Math.round(j*4/Math.max(1,n-1))
  return '<button data-step="'+j+'" title="'+esc(r[0])+'" aria-label="'+esc(r[0])+'" style="'+handlePan(spot)+'"><i></i><span>'+num(1+j)+'</span></button>'
 }).join('')+'</div>'
}
function seekRows(s){
 const focus=hits(s)
 return '<div class="seekRows"><div class="seekLabel"><b>'+num(focus.length)+'</b> 处标记 <span>'+num(s.items.length)+' 条记录</span></div><div class="seekStrip">'+s.items.map(([l],i)=>{
  const x=focus.indexOf(i+1)
  return '<button '+(x>=0?'data-step="'+(x+1)+'"':'disabled')+' title="'+esc(l)+'" style="'+handlePan(i%5+1)+'"><i></i><span>'+esc(l)+'</span></button>'
 }).join('')+'</div></div>'
}
function wireDetails(el,s,i,print){
 const t=s.type
 if(t==='cover'||t==='end'||t==='index'||(t==='steps'&&!print))return
 el.style.setProperty('--slot',trails[theme][2][Math.max(0,s.sec-1)]+'%')
 const copy=$('.copy',el)
 const add=(html,where=copy)=>where.insertAdjacentHTML('beforeend',html)
 if(t==='metric'||t==='bars'){
  add(comparisonCard(s))
  if(t==='bars'&&!print){
   const pick=k=>readPair(el,s,(k+s.items.length)%s.items.length,+el.dataset.step||0,false)
   all('[data-roll]',el).forEach(b=>b.onclick=()=>pick((+el.dataset.row||0)+ +b.dataset.roll))
   all('.measure',el).forEach((bar,k)=>{
    bar.setAttribute('role','button');bar.setAttribute('tabindex','0')
    bar.setAttribute('aria-label','查看 '+s.items[k][0])
    bar.onclick=()=>pick(k)
    bar.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.stopPropagation();e.preventDefault();pick(k)}}
   })
  }
 }else if(t==='lens'||t==='compare'){
  add(viewfinder(s));if(!print)bindFinder(el,s)
 }else if(t==='steps'||t==='summary')add(miniatures(s))
 else if(t==='scan')add(seekRows(s))
 else if(t==='switch'){
  add('<div class="condition">'+s.items.map(([label,value],k)=>'<button data-step="'+k+'" style="'+handlePan(2+k*2)+'"><i></i><span>'+esc(label)+'</span><b>'+esc(value)+'</b></button>').join('')+'</div>')
 }else if(t==='refs'){
  add('<button data-act="atlas" class="archiveStrip" aria-label="展开章节长卷"><span>'+emblem(theme,'miniIcon')+esc(trails[theme][0])+' ↗</span></button>')
 }else if(t==='quote'||t==='statement')add(pageToken(s,i))
 if(['metric','bars','switch','scan'].includes(t)){
  const node=$(t==='scan'?'.table':'.figure',el)
  node.insertAdjacentHTML('afterbegin','<div aria-hidden="true" class="engraving">'+engrave(theme)+'</div>')
 }
 if(t==='metric'||t==='bars'||t==='scan'||t==='switch')$('.tabs',copy)?.classList.add('secondaryControl')
}
function updateDetails(el,s,j,print){
 if(s.type==='bars'||s.type==='metric')readPair(el,s,Number(el.dataset.row)||0,j,print)
 if(s.type==='compare')locateDetail(el,print?50:j?22:78,50)
 if(s.type==='summary'||s.type==='steps')all('.collections button',el).forEach((item,i)=>item.classList.toggle('visited',i<=j))
 if(s.type==='scan'){
  const b=$('.seekLabel b',el)
  if(b)b.textContent=j&&!print?num(j)+' / '+num(hits(s).length):num(hits(s).length)
 }
}
function fitDetails(el){
 const copy=$('.copy',el)
 if(!copy)return
 el.classList.remove('condensed','brief')
 // Use real available height. Long user copy always has priority over illustration.
 if(!copy.offsetHeight||!el.clientHeight)return
 const room=el.clientHeight-233
 if(copy.offsetHeight>room)el.classList.add('condensed')
 if(copy.offsetHeight>room)el.classList.add('brief')
}

// Fine-line engravings surround the reading area. Their geometry is decorative, not a scale.
function engrave(n){
 const path=(d,w=1,attrs='')=>'<path d="'+d+'" stroke-width="'+w+'" '+attrs+'/>'
 const cycle=(count,shape)=>repeatMark(count,j=>'<g transform="rotate('+360*j/count+')">'+shape(j)+'</g>')
 const ring=(r,a='')=>'<circle r="'+r+'" '+a+'/>'
 const motifs=[
  ()=>cycle(32,()=>path('M0 -180L-16 -253Q0 -266 16 -253Z')+path('M0 -185V-256M-13 -241Q0 -246 13 -241')+path('M-5 -243L0 -252L5 -243L0 -236Z',.8,'fill="currentColor"'))+ring(211)+ring(215),
  ()=>repeatMark(6,i=>ring(221+i*7,'stroke-dasharray="'+(i+3)+' '+(i+1)+'"'))+cycle(8,()=>path('M-48 -228l23 -8 13 5 27 -10 35 8',3)),
  ()=>cycle(24,()=>path('M-5 -224L-1 -262H19L13 -224Z',0,'fill="currentColor"'))+ring(213,'stroke-width="4" stroke-dasharray="3 9"')+cycle(4,()=>path('M0 -179V-216M-15 -200H15',3)),
  ()=>cycle(12,()=>path('M0 -265L52 -191L-52 -191ZM0 -265L-69 -236L52 -191L0 -265M0 -265V-192'))+ring(259,'stroke-dasharray="2 5"'),
  ()=>repeatMark(10,k=>path('M-241 '+(-204+k*5)+'q30 -50 70 -14t66 -12t83 -2t89 6t68 -3t109 20'))+cycle(2,()=>path('M-246 -208Q-235 -132 -202 -112T-258 45T-204 203',3))+ring(212,'stroke-dasharray="1 4"'),
  ()=>cycle(120,k=>path('M0 -260v'+(k%10===0?43:k%5===0?23:11),k%10?1.5:5))+cycle(8,()=>path('M-9 -209h18v-6h-18Z')+path('M-7 -212h14',2))+ring(269)+ring(264)+ring(219),
  ()=>repeatMark(8,k=>path('M-242 '+(166+k*11)+'q30 -17 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0',1.4))+cycle(36,()=>path('M0 -218V-258',2))+ring(203),
  ()=>cycle(24,()=>path('M-2 -200C-44 -236 -7 -240 9 -270C4 -238 43 -223 -2 -200Z',1.4)+path('M-2 -200Q-15 -228 9 -270M-2 -216Q-15 -232 4 -249Q13 -230 -2 -216Z',.85)+path('M-3 -224Q-7 -229 1 -237Q6 -229 -3 -224Z',.8,'fill="currentColor"'))+ring(201)+ring(197)+ring(263,'stroke-dasharray="1 6" stroke-width="2"'),
  ()=>ring(214,'stroke-dasharray="6 5" stroke-width="1.6"')+ring(254,'stroke-width="1" opacity=".6"')+cycle(36,k=>path('M0 -216v'+(k%3===0?38:16),k%3===0?2.2:1))+path('M-260 0H-210M210 0H260M0 -260V-210M0 210V260',2.2)
 ]
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-274 -274 548 548" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+motifs[n]()+'</svg>'
}
