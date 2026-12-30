// The projector uses the same beat map as a presenter, with time to read each page.
let projection=0
function syncFilm(){
 const b=$('[data-act=runFilm]',stage)
 if(b){
  b.setAttribute('aria-pressed',String(playing))
  b.setAttribute('aria-label',playing?'暂停放映':'自动放映')
  b.title=playing?'暂停放映 A':'自动放映 A'
  b.textContent=playing?'暂停':'放映'
 }
 document.body.classList.toggle('projecting',playing)
}
function stopFilm(){if(!playing)return;clearTimeout(projection);playing=false;syncFilm()}
function spool(){
 if(!playing)return
 if(locked){projection=setTimeout(spool,120);return}
 if(cur===BEATS.length-1){stopFilm();return}
 const b=BEATS[cur],s=doc.slides[b.i]
 const reading=b.j?2450:s.type==='cover'?3700:Math.min(7200,3050+String(s.body||'').length*66)
 projection=setTimeout(()=>{
  if(!playing)return
  if(!locked)go(cur+1)
  spool()
 },reading)
}
function toggleFilm(){
 if(playing){stopFilm();return}
 if(locked||prints)return
 if(!panel.hidden&&studio)togglePanel()
 if(cur===BEATS.length-1)go(0,true)
 stopTour();playing=true;syncFilm();spool()
}
function manual(e){
 if(!playing||e.target.closest?.('[data-act=runFilm]'))return
 if(e.type==='keydown'&&['a','A','Shift','Control','Alt','Meta'].includes(e.key))return
 stopFilm()
}
for(const kind of ['pointerdown','keydown','input','change'])document.addEventListener(kind,manual,true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopFilm()})
const flightEase='cubic-bezier(.17,.78,.19,1)'
function transient(parent,cls,markup=''){
 const node=document.createElement('div')
 node.className=cls;node.setAttribute('aria-hidden','true')
 node.innerHTML=markup;parent.append(node)
 return node
}
function repriseReady(el){
 return theme===7&&!prints&&!reduced()&&el?.isConnected&&el.classList.contains('cover')
}
function premiere(){
 const el=stage.firstElementChild
 if(!repriseReady(el))return
 const play=()=>{
  if(!repriseReady(el)||locked||!panel.hidden)return
  all('.overture',el).forEach(a=>a.remove())
  const intro=transient(el,'overture','<div class="noon"></div><div class="gaze"></div><div class="orbit"></div><div class="flare"></div>')
  // The eye, the lens and the gold sun share a single visual axis.
  const gaze=$('.gaze',intro)
  gaze.animate([
   {clipPath:'circle(0% at 59.6% 44.7%)',easing:flightEase},
   {clipPath:'circle(17% at 59.6% 44.7%)',offset:.24},
   {clipPath:'circle(17% at 59.6% 44.7%)',offset:.32,easing:'cubic-bezier(.69,0,.2,1)'},
   {clipPath:'circle(95% at 59.6% 44.7%)',offset:.62},
   {clipPath:'circle(95% at 59.6% 44.7%)'}
  ],{duration:2220,fill:'both'})
  $('.orbit',intro).animate([{rotate:'-68deg',opacity:0},{opacity:1,offset:.31},{rotate:'12deg',opacity:0}],{duration:1450,fill:'both'})
  $('.flare',intro).animate([{scale:'0 0',opacity:0},{scale:'1 1',opacity:.96,offset:.35},{scale:'1.68 .35',opacity:0}],{duration:900,delay:780,fill:'both'})
  const cut=intro.animate([{clipPath:'ellipse(145% 175% at 60% 45%)'},{clipPath:'ellipse(58% 38% at 61% 38%)',offset:.55},{clipPath:'ellipse(0% 0% at 62% 31%)'}],{duration:720,delay:1810,easing:'cubic-bezier(.62,.05,.25,1)',fill:'both'})
  cut.onfinish=()=>intro.remove()
  const title=$('.coverText',el)
  title.animate([{opacity:0,translate:'-32px 0'},{opacity:1,translate:'0 0'}],{duration:930,delay:1960,fill:'backwards',easing:flightEase})
  setTimeout(()=>{if(intro.isConnected)intro.remove()},2900)
 }
 // Never wait on a network request. The plates are embedded.
 if(decoded[9]?.naturalWidth)play()
 else if(decoded[9])decoded[9].addEventListener('load',play,{once:true})
}
function composeBird(el,s,print){
 const put=(where,html)=>$(where,el)?.insertAdjacentHTML('beforeend',html)
 if(s.type==='cover'||s.type==='end'){
  let title=s.type==='cover'?doc.title:s.title
  if(/^[\u3400-\u9fff]{2,5}$/.test(title))el.classList.add('brushTitle')
  if(s.type==='end'||reduced())$('[data-act=reprise]',el).hidden=true
  if(!print&&!reduced()&&s.type==='end')put('.poster','<div class="embers" aria-hidden="true">'+repeatMark(29,i=>'<i style="left:'+(42+(i*31)%55)+'%;bottom:'+(7+(i*13)%40)+'%;animation-delay:-'+(i%11)*.54+'s;animation-duration:'+(4+i%6)+'s"></i>')+'</div>')
  return
 }

 if(s.type==='metric')put('.metricBox','<div class="quills" aria-hidden="true">'+repeatMark(32,i=>'<i style="--r:'+i*11.25+'deg"></i>')+'</div>')
 if(s.type==='summary')put('.scenery','<div class="lastLight"></div>')
 if(s.type==='switch')put('.machine','<div class="irisKey" aria-hidden="true"></div>')
 if(s.type==='statement'||s.type==='quote')put('.manifest','<span class="chapterSeal" aria-hidden="true">'+esc(doc.chapters[s.sec].name.slice(0,4))+'</span>')
}
// Each shaft follows its own Bezier path. The gilded ribs draw behind the leading vane.
function featherFan(){
 return '<svg viewBox="0 0 1440 810" preserveAspectRatio="none" fill="none"><defs><linearGradient id="flightRed" x1="0" x2="1" y1=".1" y2=".4"><stop stop-color="#450601"/><stop offset=".49" stop-color="#d22009"/><stop offset=".93" stop-color="#ff5521"/><stop offset="1" stop-color="#ffdd91"/></linearGradient></defs>'+
 repeatMark(14,j=>{
  const h=104+j*58,x=1470-j*13,y=h-336
  const vane='M-150 925 Q100 '+(h+184)+' 640 '+(h-5)+' T'+x+' '+y+' Q1200 '+(h+18)+' 680 '+(h+70)+' Q252 '+(h+108)+' -150 925Z'
  const shaft='M-140 911 Q216 '+(h+109)+' 662 '+(h+24)+' T'+x+' '+y
  return '<g><path d="'+vane+'" fill="url(#flightRed)" stroke="#ffb551" stroke-width="1.4"/><path d="'+shaft+'" stroke="#ffdd9c" stroke-width="2.1"/>'+repeatMark(4,k=>'<path d="'+shaft+'" stroke="#ffd895" opacity=".55" transform="translate(0 '+(k*5-12)+')"/>')+'</g>'
 })+'</svg>'
}
function wingTrace(parent,dir=1,scale=1){
 const wing=transient(parent,'wingTrace'+(dir<0?' backwards':''),featherFan())
 const span=690*scale
 all('g',wing).forEach((group,i)=>{
  group.animate([{transform:'rotate(47deg) translate(-78%,34%)',opacity:0},{opacity:1,offset:.22},{transform:'rotate(0) translate(0,0)',opacity:1,offset:.53},{transform:'rotate(-35deg) translate(80%,-42%)',opacity:0}],{duration:span,delay:i*13*scale,fill:'both',easing:'cubic-bezier(.43,0,.5,1)'})
 })
 setTimeout(()=>wing.remove(),Math.ceil(span+210*scale))
}
function pageTurn(el,i,dir){
 const s=doc.slides[i]
 if(prints||reduced()||s.type==='cover')return
 if(theme===7){
  const focus=({index:'.mapThread',metric:'.quills',summary:'.lastLight',switch:'.irisKey',statement:'.chapterSeal',quote:'.chapterSeal'})[s.type]
  if(focus)$(focus,el)?.animate([{opacity:0,scale:'.72',rotate:'-17deg'},{opacity:1,scale:'1',rotate:'0deg'}],{duration:950,easing:flightEase})
  if(['quote','summary'].includes(s.type))wingTrace(el,dir,.74)
  else if(s.type!=='end'){
   const stroke=transient(el,'giltSweep')
   stroke.animate([{translate:(-90*dir)+'% 0',opacity:0},{opacity:.84,offset:.3},{translate:(100*dir)+'% 0',opacity:0}],{duration:820,easing:flightEase}).onfinish=()=>stroke.remove()
  }
 }else{
  const accent=transient(el,'leafTurn')
  accent.animate([{clipPath:aperture(theme,false,dir<0),opacity:.93},{clipPath:aperture(theme,true,dir<0),opacity:0}],{duration:540,easing:flightEase}).onfinish=()=>accent.remove()
 }
}
function vermilionCut(sec,dir,swap){
 locked=true;stopTour()
 const slot=(sec+5)%6,c=doc.chapters[sec],chapter=esc(c.name),line=esc(c.en)
 const shrink=Math.max(40,Math.min(178,Math.floor(515/Math.max(1,[...c.name].length))))
 const frame=transient(fx,'vision v'+slot,'<div class="shot"></div><div class="vignette"></div><div class="cutLetter" style="--fs:'+shrink+'px"><span class="cutNumber">'+num(sec)+'</span><b>'+chapter+'</b><small>'+line+'</small></div>')
 let committed=false,ended=false
 ribbonCut(frame,sec)
 const commit=()=>{if(!committed){committed=true;swap()}}
 const finish=()=>{if(ended)return;ended=true;try{commit()}finally{fx.replaceChildren();fx.hidden=true;locked=false}}
 setTimeout(finish,2480)
 fx.hidden=false
 if(slot===0||slot===3||slot===5)wingTrace(fx,dir,.91)
 const type=[7,2,5,0,1,6][slot]
 const isReverse=dir<0
 const edge=(visible,exit)=>aperture(type,visible,exit?!isReverse:isReverse)
 frame.animate([{clipPath:edge(false,false),easing:flightEase},{clipPath:edge(true,false),offset:.24,easing:'steps(1,end)'},{clipPath:edge(true,true),offset:.76,easing:'cubic-bezier(.63,.06,.7,.4)'},{clipPath:edge(false,true)}],{duration:2010,fill:'both'})
 $('.cutLetter',frame).animate([{opacity:0,translate:'0 47px'},{opacity:1,translate:'0 0',offset:.23},{opacity:1,offset:.86},{opacity:0,translate:'0 -16px'}],{duration:1440,delay:225,fill:'both'})
 $('.shot',frame).animate([{clipPath:iris(false,slot===2?60:73,44)},{clipPath:iris(true,slot===2?60:73,44)}],{duration:870,delay:65,fill:'both',easing:flightEase})
 setTimeout(commit,1460);setTimeout(finish,2020)
}
