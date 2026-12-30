// Cut, hold the chapter title for 1200 ms, then release. All motion is local.
function transition(which,sec,dir,swap){
 if(locked)return
 if(reduced()||prints){swap();return}
 if(which===8)return chapterCut(sec,dir,swap)
 locked=true;stopTour()
 let swapped=false,done=false
 function commit(){if(!swapped){swapped=true;swap()}}
 function finish(){if(done)return;done=true;clearTimeout(guardTimer);try{commit()}finally{locked=false;fx.replaceChildren();fx.hidden=true}}
 const guardTimer=setTimeout(finish,2600)
 fx.hidden=false
 if(which>=9&&which<18)return signatureCut(which-9,sec,dir,commit,finish)
 const chapter=doc.chapters[sec]
 const part=doc.slides.find(s=>s.sec===sec)
 fx.innerHTML=`<div class="tiles"></div><div class="seal"><div class="stamp"><span class="mono">${num(sec)}　 /　${esc(chapter.en)}</span><strong>${esc(chapter.name)}</strong><span>${esc(part?pageTitle(part):doc.title)}</span></div></div>`
 let grid=$('.tiles',fx)
 function tile(cls,css=''){let a=document.createElement('div');a.className=cls;a.style.cssText=css;grid.append(a);return a}
 function motion(a,enter,mid,out,d=0,t=360){
  a.animate([{transform:enter,offset:0,easing:'cubic-bezier(.2,.74,.22,1)'},{transform:mid,offset:t/2040},{transform:mid,offset:1-t/2040,easing:'cubic-bezier(.6,0,.8,.3)'},{transform:out,offset:1}],{duration:2040,delay:d,fill:'both'})
 }
 if(which===6){
  // Radial curtain. Every sector rotates around the same hinge below the stage.
  for(let k=0;k<20;k++){
   const side=dir>0?k:19-k
   let pane=tile('fanLeaf',`transform-origin:50% 100%;width:342px;height:1750px;left:calc(50% - 171px);bottom:-54px;clip-path:polygon(0 0,100% 0,50% 100%);background:linear-gradient(90deg,#81521c,#ffd889 49%,#c69044 51%,#714313)`)
   motion(pane,'rotate('+(-104*dir)+'deg)','rotate('+(-85.5+k*9)+'deg)','rotate('+(104*dir)+'deg)',side*10,396)
  }
 }else if(which===7){
  for(let k=0;k<10;k++){
   let d=(k%2?1:-1)*dir
   let stripe=tile('offsetBand',`top:${k*10}%;width:100%;height:10.25%;background:${['#081aaa','#090909','#f1ff00','#0b20cf'][k%4]}`)
   motion(stripe,'translateX('+d*105+'%)','translateX(0)','translateX('+(-d*105)+'%)',((k*3)%10)*18,345)
  }
 }else if(which===0||which===4){

  let radial=which===4,w=radial?10:9,h=radial?6:5
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let cell=tile('cube',`left:${100*x/w}%;top:${100*y/h}%;width:calc(${100/w}% + 2px);height:calc(${100/h}% + 2px);--z:${720/w}px`)
   cell.innerHTML='<i></i><i></i><i></i><i></i>'
   let d=radial?Math.hypot(x-(w-1)/2,y-(h-1)/2)*32:(x+y)*14
   let side=radial?(x<w/2?-1:1)*dir:dir
   motion(cell,`scale(0) rotateX(-72deg) rotateY(${-65*side}deg)`,'scale(1) rotateX(0deg) rotateY(0deg)',`scale(0) rotateX(75deg) rotateY(${65*side}deg)`,dir>0?d:180-d)
  }
 }else if(which===1){
  let m=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
  for(let j=0;j<2;j++)motion(tile('plate','background:var('+(j?'--accent':'--alt')+')'),`translateX(${-dir*105}%)`,'translateX(0)',`translateX(${dir*105}%)`,j*65)
  for(let y=0;y<7;y++)for(let x=0;x<12;x++){
   let point=tile('dot',`left:${(x+.5)*100/12}%;top:${(y+.5)*100/7}%`)
   motion(point,'scale(0)','scale(1)','scale(0)',m[y%4*4+(dir>0?x:11-x)%4]*14,280)
  }
 }else if(which===2){
  for(let i=0;i<2;i++)motion(tile('curtain','background:var('+(i?'--accent':'--alt')+')'),`translateX(${-dir*115}%) skewX(-10deg)`,'translateX(0) skewX(-10deg)',`translateX(${dir*115}%) skewX(-10deg)`,i*55,420)
 }else if(which===3){
  for(let k=0;k<5;k++)motion(tile('blind','top:'+k*20+'%'),`rotateX(${-94*dir}deg)`,'rotateX(0deg)',`rotateX(${94*dir}deg)`,(dir>0?k:4-k)*42)
 }else{
  let stub=tile('stub')
  stub.innerHTML='<i></i>'
  const drop='translateY(119%) rotateZ(7deg) rotateX(-18deg)',flat='translateY(0) rotateZ(0) rotateX(0)',before='translateY(-110%) rotateZ(-3deg) rotateX(8deg)'
  motion(stub,dir>0?before:drop,flat,dir>0?drop:before,0,415)
 }
 let a=$('.seal',fx).animate([{opacity:0},{opacity:1,offset:.09},{opacity:1,offset:.91},{opacity:0}],{delay:430,duration:1480,fill:'both'})
 setTimeout(commit,660);setTimeout(finish,2280)
}
function fit(){
 if(!$("#desk"))return
 let w=$('#desk').clientWidth,h=$('#desk').clientHeight
 let high=Math.max(760,Math.min(960,1440*h/Math.max(w,1)))
 $('#board').style.setProperty('--high',high+'px')
 $('#board').style.setProperty('--fit',Math.min(w/1440,h/high))
}
function style(n){
 document.body.style.setProperty('--panorama','url("'+picture(n===8?20:11+n)+'")')
 theme=n;document.body.dataset.theme=n;document.body.dataset.live=n>=3&&n<7;document.body.dataset.alt=hasAlt(n)
 document.body.style.setProperty('--art','url("'+picture(n===8?19:n)+'")')
 for(const [j,key] of ['plume','eye','dusk'].entries())document.body.style.setProperty('--'+key,n===7?'url("'+picture(j+8)+'")':'none')
 all('[data-theme-btn]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.themeBtn===n))
}
function fitText(el){
 fitDetails(el)
 for(let node of all('h1,h2,.value,.verdict,.detail h3',el)){
  node.style.fontSize=''
  let size=parseFloat(getComputedStyle(node).fontSize)
  let parent=node.closest('.coverText,.copy,.metricBox,.machine,.detail')
  while(size>34&&(node.scrollWidth>node.clientWidth+1||parent&&parent.offsetHeight>el.clientHeight-235||node.tagName==='H1'&&node.offsetHeight>size*2.78)){
   size-=2;node.style.fontSize=size+'px'
  }
 }
}
function stopTour(){
 clearInterval(tour);tour=0
 let b=$('[data-act="tour"]',stage);if(b)b.textContent='自动巡览'
}
function show(k,force=false,auto=false){
 let prev=BEATS[cur],b=BEATS[k];cur=k
 if(!auto)stopTour()
 let el=stage.firstElementChild
 if(force||!el||+el.dataset.i!==b.i){
  el=render(b.i);stage.replaceChildren(el);syncFilm()
  if(!reduced()&&!force){
   unfoldPlate(el,prev&&prev.i>b.i?-1:1)
   entrance(el,b.i,prev&&prev.i>b.i?-1:1)
   if(!locked)pageTurn(el,b.i,prev&&prev.i>b.i?-1:1)
   let main=$('section',el)
   main.animate([{opacity:0,translate:(prev&&prev.i>b.i?'-':'')+'34px 0'},{opacity:1,translate:'0 0'}],{duration:280,easing:'ease-out'})
   $('h1,h2',el)?.animate([{clipPath:'inset(0 0 100% 0)',translate:'0 16px'},{clipPath:'inset(0 0 0 0)',translate:'0 0'}],{duration:425,easing:'ease-out'})
  }
  if(!panel.hidden&&!force)editor()
 }
 apply(el,b.i,b.j);fitText(el);clock()
}
function go(k,direct=false,auto=false){
 if(locked||!BEATS[k])return
 let prev=BEATS[cur],to=BEATS[k]
 if(!direct&&prev.sec!==to.sec){
  const selected=effectOf(doc.chapters[Math.max(prev.sec,to.sec)])
  const which=selected===8&&to.sec%2===1?9+theme:selected
  return transition(which,to.sec,k>cur?1:-1,()=>show(k))
 }
 show(k,false,auto)
}
function refresh(i=BEATS[cur]?.i||0,j=0){
 map();document.title=doc.title;book.replaceChildren();show(first(i)+Math.min(j,count(doc.slides[i])-1),true)
}
function clock(){
 if(interval)time=Math.ceil((deadline-Date.now())/1000)
 let t=$('.timer',stage);if(!t)return
 $('span',t).textContent=(time<0?'−':'')+num(Math.floor(Math.abs(time)/60))+':'+num(Math.abs(time)%60)
 t.className='timer mono'+(interval?' on':'')+(time<0?' late':time<60?' warn':'')
}
function resetTime(){clearInterval(interval);interval=0;time=doc.minutes*60;clock()}
function timing(){if(interval){clock();clearInterval(interval);interval=0}else{deadline=Date.now()+time*1000;interval=setInterval(clock,240)}clock()}
function jump(isFX=false){
 dialog.classList.remove('atlasDialog')
 stopTour();if(dialog.open){dialog.close();return}
 dialog.innerHTML=`<div class="row"><h3>${isFX?'转场试映':'画面目录'}</h3>${btn('close','关闭')}</div><div class="jumps">${isFX?effects.map((x,j)=>`<button data-fx="${j}"><small>${num(j+1)}</small>${x}${icon('play')}</button>`).join(''):doc.slides.map((s,i)=>`<button data-go="${first(i)}" class="${i===BEATS[cur].i?'here':''}"><small>${num(i+1)}　/　${names[s.type]}　·　${count(s)} 拍</small>${esc(pageTitle(s))}</button>`).join('')}</div>
 <p>${isFX?'播放后回到当前页。编辑本页时可指定章节转场。':'A 自动放映　 ← → 逐拍　 G 分镜　 V 长卷　 N 计时　 R 重置　 F 全屏　 P 打印　 Esc 关闭'}</p>`
 dialog.showModal()
 if(!isFX)storyboard()
}
function printBook(){
 if(book.children.length)return
 doc.slides.forEach((s,i)=>{
  let el=render(i,true);book.append(el);apply(el,i,s.type==='lens'?0:count(s)-1,true)
 })
}
function paintPrint(){printBook();all('.screen-layer',book).forEach(fitText)}
addEventListener('beforeprint',paintPrint)
const actions={variant,atlas:openAtlas,runFilm:toggleFilm,reprise:premiere,
 next:()=>go(cur+1),prev:()=>go(cur-1),reset:()=>go(0,true),menu:()=>jump(),close:()=>dialog.close(),fx:()=>jump(true),
 edit:()=>togglePanel(),timer:timing,save:()=>save(false),copy:()=>save(true),print:()=>{printBook();window.print()},
 full:async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{alert('请在独立窗口中按 F11 全屏。')}},
 tour:()=>{
  if(tour){stopTour();return}
  $('[data-act="tour"]',stage).textContent='停止巡览'
  tour=setInterval(()=>{let {i,j}=BEATS[cur];go(first(i)+(j+1)%count(doc.slides[i]),true,true)},2450)
 },
 zoom:()=>{let a=$('.loupe',stage);let z=a.style.getPropertyValue('--zoom')==='3.3'?2.1:3.3;a.style.setProperty('--zoom',z);$('[data-act="zoom"]',stage).textContent=z+' ×'}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||locked||b.disabled)return
 let d=b.dataset
 if(d.take!=null){const k=+d.take,sec=BEATS[k].sec,fxn=effectOf(doc.chapters[sec]);transition(fxn===8?9+theme:fxn,sec,1,()=>show(k));return}
 if(d.go!=null){if(dialog.open)dialog.close();go(+d.go,true)}
 if(d.step!=null){go(first(BEATS[cur].i)+ +d.step,true);spark(b)}
 if(d.fx!=null){dialog.close();transition(+d.fx,Math.max(1,BEATS[cur].sec),1,()=>{})}
 
 if(d.act)actions[d.act]?.()
 if(e.detail)b.blur()
})
document.addEventListener('keydown',e=>{
 if(locked&&playing&&['Escape','a','A'].includes(e.key)){stopFilm();return}
 if(e.metaKey||e.ctrlKey||e.altKey||locked)return
 let k=e.key.toLowerCase()
 if(k==='a'&&e.repeat)return
 if($('.exploring',stage)){if(k==='escape'){$('[data-light=cancel]',stage).click();e.preventDefault()}return}
 if(dialog.open){if(k==='g'||k==='v')dialog.close();return}
 if(k==='escape'&&!panel.hidden){togglePanel();return}
 if(e.target.matches?.('input:not([type=range]),textarea,select,[contenteditable]'))return
 if(e.target.type==='range'&&['arrowleft','arrowright','home','end'].includes(k))return
 if(e.target.tagName==='BUTTON'&&[' ','enter'].includes(k))return
 const keys={v:openAtlas,a:toggleFilm,t:variant,g:actions.menu,n:timing,r:resetTime,f:actions.full,p:actions.print,e:()=>{if(studio)togglePanel()},home:actions.reset,end:()=>go(BEATS.length-1,true)}
 if(Object.hasOwn(keys,k)){if(!e.repeat)keys[k]();return}
 if(['arrowright','arrowleft','pagedown','pageup','enter','backspace',' '].includes(k)){
  e.preventDefault();if(!e.repeat)go(cur+(['arrowleft','pageup','backspace'].includes(k)?-1:1))
 }
})
let touch
stage.addEventListener('touchstart',e=>{touch=$('.exploring',stage)?null:e.target.closest('input,button,.inspection,.poster:has(.sceneTools)')?null:e.touches[0]},{passive:true})
stage.addEventListener('touchend',e=>{if(!touch)return;let t=e.changedTouches[0],x=t.clientX-touch.clientX;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(t.clientY-touch.clientY)*1.5)go(cur+(x<0?1:-1));touch=null},{passive:true})
stage.addEventListener('pointermove',e=>{let b=e.target.closest('.entry,.item');if(b){let r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%');b.style.setProperty('--my',(e.clientY-r.top)/r.height*100+'%')}})


let fadeControls
function wakeControls(){
 document.body.classList.remove('quiet')
 clearTimeout(fadeControls)
 if(document.fullscreenElement&&!reduced())fadeControls=setTimeout(()=>{
  if(document.fullscreenElement&&!dialog.open&&!$('.exploring',stage)&&panel.hidden)document.body.classList.add('quiet')
 },2800)
}
document.addEventListener('fullscreenchange',wakeControls)
for(let evt of ['pointermove','pointerdown','focusin','keydown'])document.addEventListener(evt,wakeControls,{passive:true})
