// Each family has a small engraved mark, a large outline, a graduated scale and a cut.
const repeatMark=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const familyNames=['开扇','套印','抽版','折光','展卷','校准','潮汐','展翎','聚光']
const plumeline='M4 91C31 80 27 27 96 7C74 20 89 42 54 54L66 52C52 70 36 62 21 79C42 50 52 36 78 20C38 39 37 73 4 91Z'
function emblem(n,cls='crest'){
 const marks=[
  ()=>'<path d="M9 30Q50 -9 91 30L50 88Z"/>'+repeatMark(9,j=>'<path d="M50 88V21" transform="rotate('+(j*8-32)+' 50 88)"/>'),
  ()=>'<circle cx="51" cy="45" r="32" fill="currentColor" stroke="none"/><path d="M7 72L31 57 42 60 58 44 92 73M10 82L34 67 45 71 59 55 85 80" stroke="var(--bg)" stroke-width="6"/><path d="M9 85L34 70 45 74 59 58 85 83"/>',
  ()=>'<path fill="currentColor" stroke="none" d="M14 11H93L82 32H4ZM22 39H80L65 61H7ZM33 68H92L80 91H20Z"/>',
  ()=>'<path d="M6 83L50 9 94 83ZM50 9L62 61 6 83M94 83L62 61M3 57L62 61 99 39M62 61L99 54M62 61L97 70"/>',
  ()=>'<circle cx="69" cy="27" r="12" fill="currentColor"/><path d="M4 74L26 35 37 51 47 21 68 62 77 50 96 75M8 80Q35 75 43 61L52 43 66 80M25 88Q52 87 83 87"/>',
  ()=>'<circle cx="50" cy="50" r="39"/><circle cx="50" cy="50" r="9" fill="currentColor"/><path d="M22 76L43 43 82 18 57 57Z" fill="currentColor"/>'+repeatMark(12,i=>'<path d="M50 12v8" transform="rotate('+i*30+' 50 50)"/>'),
  ()=>'<path d="M18 55A32 32 0 0 1 82 55Z" fill="currentColor"/>'+repeatMark(3,j=>'<path d="M7 '+(65+j*10)+'q12 -7 22 0t22 0t22 0t21 0"/>'),
  ()=>'<path fill="currentColor" stroke="none" d="'+plumeline+'"/><path d="M10 90C32 73 36 80 55 74S83 47 86 39M15 72C28 33 15 27 48 16Q27 34 26 46"/>',
  ()=>'<path d="M44 38L84 22L92 40L52 56Z"/><path d="M32 34L44 38L52 56L40 60Z" fill="currentColor"/><path d="M32 36L8 16M30 47L4 48M36 58L12 78" stroke-dasharray="6 4"/>'
 ]
 return '<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5">'+marks[n]()+'</svg>'
}
function tracing(n){
 let d=[
 'M-30 240Q510 -350 1040 230L550 640Z',
 'M-10 460L146 345 305 401 499 161 560 192 671 95 988 326',
 'M-90 385L940 25H1090L60 385Z',
 'M-10 362L398 271 531 14 879 562 432 275 980 127',
 'M-10 414Q195 407 281 304T443 168Q525 201 596 261T995 81',
 'M28 352A421 421 0 1 1 853 465',
 'M-65 282Q90 189 249 276T591 259T991 253',
 'M-25 436C222 244 535 559 750 158S1065 316 973 354C918 389 896 323 931 313',
 'M980 120L40 24M980 120L-20 265M980 120L140 505'
 ][n]
 return '<svg class="tracing" viewBox="0 0 960 520" aria-hidden="true" fill="none" stroke="currentColor">'+repeatMark(15,i=>{
  let tf=n===0?'rotate('+(i-7)*5+' 550 640)':n===5?'translate('+i*8+' '+i*4+')':n===3?'rotate('+i*1.5+' 398 271)':'translate('+i*(n===7?-8:4)+' '+i*10+')'
  return '<path transform="'+tf+'" d="'+d+'" opacity="'+(i%4===0?1:.45)+'" stroke-width="'+(i%7===0?2.3:1)+'" pathLength="1"/>'
 })+'</svg>'
}
function scenery(s,i){
 if(s.type==='cover'||s.type==='end')return ''
 const corner=({index:2,statement:3,metric:0,steps:1,lens:2,bars:0,scan:1,switch:3,compare:2,quote:1,summary:0,refs:2})[s.type]
 return '<div class="scenery vista'+corner+'" aria-hidden="true"><div class="fragment"></div>'+tracing(theme)+'</div>'
}
function dial(){
 let tick=repeatMark(60,i=>{
  const length=theme===7?12+18*Math.pow(Math.sin(i*Math.PI/10),2):theme===0?32:i%5?8:18
  return '<path transform="rotate('+(i*6)+' 250 250)" d="M250 8l'+(theme===7?-8:0)+' '+length+'"/>'
 })
 return '<svg class="dial" aria-hidden="true" viewBox="0 0 500 500" fill="none" stroke="currentColor"><g class="pivot">'+tick+'</g><circle cx="250" cy="250" r="210" opacity=".46"/><circle class="ratio" cx="250" cy="250" r="216" stroke-width="4" pathLength="100" stroke-dasharray="100" transform="rotate(-90 250 250)"/></svg>'
}
function decorate(el,s,print){
 const put=(sel,html)=>{let a=$(sel,el);if(a)a.insertAdjacentHTML('afterbegin',html)}
 put('.caption',emblem(theme))
 if(s.type==='metric')put('.metricBox',dial())
 if(s.type==='switch')put('.machine',emblem(theme,'machineMark'))
 if(s.type==='steps')put('.detail',emblem(theme,'detailMark'))
 if(s.type==='quote')put('.qm',emblem(theme))
 for(let b of all('.entry,.item,.rail button',el))b.insertAdjacentHTML('beforeend',emblem(theme,'trailing'))
 if(s.type==='index'&&!print)all('.entry',el).forEach((b,j)=>{
  const focus=()=>{el.style.setProperty('--tilt',(j-2)*7+'deg');el.style.setProperty('--spot',(38+j*13)+'%')}
  b.addEventListener('pointerenter',focus);b.addEventListener('focus',focus)
 })
 if(theme===7&&s.type==='lens'&&!s.image)el.classList.add('birdLens')
 if(theme===7&&s.type==='compare'&&!s.image&&!s.after)el.classList.add('birdPair')
 if(theme===7&&s.type==='scan')for(const path of all('.record b path',el))path.setAttribute('d','M4 51 Q82 35 167 48 Q105 44 41 54 M134 48 Q154 22 179 20 Q166 41 134 48')
}
function cue(el,s,j,print){
 const changed=el.dataset.step!=null&&Number(el.dataset.step)!==j
 const turns=[-12,4,-8,24,-6,50,9,-20,16]
 el.style.setProperty('--tilt',j*turns[theme]+'deg')
 if(s.type==='metric'){
  const max=Math.max(1,...s.items.map(r=>Math.abs(+r[1]||0)))
  const span=s.items.every(r=>r[2]==='%')?Math.max(100,max):max
  $('.ratio',el).style.strokeDashoffset=100-100*Math.abs(+s.items[j][1]||0)/span
 }
 if(!changed||print||reduced())return
 let item=({steps:'.detailMark',metric:'.pivot',bars:'.measure b',scan:'.beam',lens:'.caption svg',compare:'.caption svg',summary:'.caption svg',switch:'.machineMark'})[s.type]
 if(item)all(item,el).forEach((node,i)=>node.animate([{opacity:.35,translate:'0 9px',rotate:s.type==='bars'?'0deg':'-15deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:460,delay:i*45,easing:'cubic-bezier(.2,.8,.3,1)'}))
}
const iris=(open,x=60,y=48)=>'circle('+(open?'145%':'0%')+' at '+x+'% '+y+'%)'
function aperture(shape,open,reverse=false){
 let u=open?160:-60
 if(reverse)u=100-u
 let a=reverse?100:0
 switch(shape){
  case 0:return iris(open,50,102)
  case 1:return 'polygon('+a+'% 0,'+(u-8)+'% 0,'+u+'% 36%,'+(u-13)+'% 62%,'+(u+2)+'% 100%,'+a+'% 100%)'
  case 2:return 'polygon('+a+'% 0,'+(u+30)+'% 0,'+(u-30)+'% 100%,'+a+'% 100%)'
  case 3:return 'polygon(50% '+(open?-97:50)+'%, '+(open?210:50)+'% 50%,50% '+(open?198:50)+'%, '+(open?-110:50)+'% 50%)'
  case 4:return 'inset(0 '+(reverse?0:open?0:100)+'% 0 '+(!reverse?0:open?0:100)+'%)'
  case 5:return iris(open,reverse?30:70,46)
  case 6:return 'ellipse(125% '+(open?'165':'0')+'% at 50% '+(reverse?'0':'100')+'%)'
  case 8:return 'polygon('+(reverse?'0 0,':'100% 0,')+(open?(reverse?'160% 0,160% 100%,0 100%':'-60% 0,-60% 100%,100% 100%'):(reverse?'0 0,0 100%,0 100%':'100% 0,100% 100%,100% 100%'))+')'
  default:return 'ellipse('+(open?162:0)+'% '+(open?151:0)+'% at '+(reverse?'0 100':'100% 0')+'%)'
 }
}
function entrance(el,i,dir){
 const t=doc.slides[i].type
 const local={index:'[data-place]',steps:'.sequence button',metric:'.xNumber',lens:'.inspection',compare:'.diff',bars:'.meterPair u',scan:'.xRow',switch:'.xChoice button',summary:'.item',refs:'.xRow',quote:'.slice',statement:'.slice',end:'.wash',cover:'.wash'}
 const shape=theme===7?([5,7,6,5,2,3,4,7,1,2,6,0,4,5][Object.keys(names).indexOf(t)]??7):theme
 const ease='cubic-bezier(.17,.76,.22,1)'
 const tr=$('.tracing',el)
 if(tr)tr.animate([{strokeDasharray:'1',strokeDashoffset:dir},{strokeDasharray:'1',strokeDashoffset:0}],{duration:1150,easing:ease})
 all(local[t],el).forEach((node,j)=>{
  let bar=t==='bars',row=['index','scan','summary','refs','steps'].includes(t)
  let from=bar?{scale:'0 1',transformOrigin:'left'}:row?{opacity:0,translate:((theme===2?80:29)*dir)+'px 9px'}:{clipPath:aperture(shape,false,dir<0)}
  let to=bar?{scale:'1 1',transformOrigin:'left'}:row?{opacity:1,translate:'0 0'}:{clipPath:aperture(shape,true,dir<0)}
  node.animate([from,to],{duration:row?450:790,delay:Math.min(340,j*55),fill:'backwards',easing:ease})
 })
 let frag=$('.fragment',el)
 if(frag)frag.animate([{opacity:0,translate:theme===6?'0 80px':(48*dir)+'px 0'},{opacity:1,translate:'0 0'}],{duration:700,easing:ease})
}
function chapterCut(sec,dir,swap){
 if(theme===7)return vermilionCut(sec,dir,swap)
 locked=true;stopTour()
 const chapter=doc.chapters[sec],slot=(sec+5)%6,rev=dir<0
 const shape=theme===7?[7,5,2,0,6,3][slot]:theme
 const mask=(on,exit)=>aperture(shape,on,exit?!rev:rev)
 const other=theme===7&&[1,4].includes(slot)
 const title=esc(chapter.name),line=esc(chapter.en)
 fx.hidden=false
 fx.innerHTML='<div class="cutBase"></div><div class="cut cut'+slot+(other?' lightCut':'')+'"><div class="cutPicture"></div>'+tracing(theme)+'<div class="intertitle">'+emblem(theme,'sealMark')+'<span class="mono">'+num(sec)+'　/　'+line+'</span><strong>'+title+'</strong><i></i></div></div>'
 let complete=false
 const finish=()=>{if(complete)return;complete=true;clearTimeout(guard);try{swap()}finally{fx.replaceChildren();fx.hidden=true;locked=false}}
 const guard=setTimeout(finish,2350)
 const card=$('.cut',fx),paper=$('.cutBase',fx)
 interlude(card,dir,slot)
 ribbonCut(card,sec)
 const ease='cubic-bezier(.22,.75,.2,1)'
 function curtain(node,delay,span){
  node.animate([{clipPath:mask(false,false),easing:ease},{clipPath:mask(true,false),offset:.23,easing:'steps(1,end)'},{clipPath:mask(true,true),offset:.76,easing:'cubic-bezier(.6,.06,.64,.38)'},{clipPath:mask(false,true)}],{duration:span,delay,fill:'both'})
 }
 // Swap beneath the fully opaque interval, then stage the new page as the iris retreats.
 let committed=false
 const once=swap;swap=()=>{if(!committed){committed=true;once()}}
 curtain(paper,0,1970);curtain(card,86,1800)
 $('.cutPicture',fx).animate([{scale:'1.09',translate:'0 1%'},{scale:'1',translate:'0 0'}],{duration:1970,easing:ease,fill:'both'})
 $('.intertitle',fx).animate([{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0',offset:.23},{opacity:1,offset:.87},{opacity:0}],{duration:1320,delay:220,fill:'both'})
 $('.sealMark',fx).animate([{rotate:(-45*dir)+'deg',scale:'.62'},{rotate:'0deg',scale:'1'}],{duration:790,delay:180,easing:ease,fill:'both'})
 $('.tracing',fx).animate([{strokeDasharray:'1',strokeDashoffset:dir},{strokeDasharray:'1',strokeDashoffset:0}],{duration:1440,easing:ease})
 setTimeout(swap,1430);setTimeout(finish,1980)
}
function birdControls(){
 return '<div class="sceneTools"><button data-act="reprise">重播片头</button><button data-act="illuminate">点亮金羽</button><button data-act="variant" title="切换底画 T">'+(hasAlt(7)?'玄漆':'素绢')+'</button></div>'
}
function birdLight(el,print){
 let paper=hasAlt(7)
 el.classList.toggle('silk',paper)
 if(print)return
 const poster=$('.poster',el),cv=$('.optics',el),ctx=cv.getContext('2d')
 cv.width=1440;cv.height=810
 let running=0,points=[]
 function draw(now){
  running=0
  if(!el.isConnected)return
  ctx.clearRect(0,0,1440,810)
  points=points.filter(p=>now-p.at<1200)
  for(const p of points){
   let t=(now-p.at)/1200
   ctx.globalAlpha=Math.pow(1-t,2)
   ctx.fillStyle=paper?'#bd510c':'#ffe095'
   for(let j=0;j<p.n;j++){
    let r=(j%14+3)*t*(p.n>15?14:4),a=j*2.4
    let x=p.x+r*Math.cos(a)+t*40,y=p.y+r*Math.sin(a)-t*75
    ctx.save();ctx.translate(x,y);ctx.rotate(a+t*6);ctx.fillRect(-1,-1,1+j%4,2+j%5);ctx.restore()
   }
  }
  if(points.length)running=requestAnimationFrame(draw)
 }
 function light(x,y,n){
  poster.style.setProperty('--shineX',x/14.4+'%');poster.style.setProperty('--shineY',y/8.1+'%')
  if(reduced()){poster.classList.toggle('lit');return}
  points.push({x,y,n,at:performance.now()});if(points.length>26)points.shift()
  if(!running)running=requestAnimationFrame(draw)
 }
 poster.onpointermove=e=>{
  if(reduced()||e.target.closest('button'))return
  const box=poster.getBoundingClientRect()
  light(1440*(e.clientX-box.left)/box.width,810*(e.clientY-box.top)/box.height,5)
 }
 poster.onpointerleave=()=>poster.classList.remove('lit')
 $('[data-act=illuminate]',el).onclick=()=>{
  light(1108,paper?530:350,120)
  if(!reduced())wingTrace(poster,1,1)
  if(!reduced())$('.wash',el).animate([{filter:'brightness(1)'},{filter:'brightness(1.48) saturate(1.2)'},{filter:'brightness(1)'}],{duration:940})
 }
}
