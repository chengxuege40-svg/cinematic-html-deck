const backdropNames=['移动光束','挥墨点金','磁针冲击','拖动太阳']
const alternateNames=[['冰晶白室','折射暗室'],['黑漆金山','青绿宣纸'],['深色金属','骨白机械'],['落日','晴昼']]

const hasAlt=n=>Boolean(doc.variants?.[n])
function sceneControls(){
 if(theme===7)return birdControls()
 if(theme===8)return beamControls()
 return `<div class="sceneTools"><span>${backdropNames[theme-3]}</span><button data-act="variant" title="切换明暗场景 T">◐　${alternateNames[theme-3][Number(hasAlt(theme))]}</button><button data-act="pauseScene" title="暂停或继续背景"></button></div>`
}
function sceneArtwork(el,print){
 if(theme===7)return birdLight(el,print)
 if(theme===8)return beamLight(el,print)
 const cv=$('.optics',el),poster=$('.poster',el),n=theme
 const handlers={}
 let draw
 if(hasAlt(n)&&n!==6)draw=renderers[n-3](cv,(name,fn)=>handlers[name]=fn,true,el.classList.contains('end')?5:0)
 else{
  cv.width=1440;cv.height=810
  const tool=instrument(n),ctx=cv.getContext('2d')
  let sx=.63,sy=hasAlt(n)?.537:.32,drag=false
  function track(e,down){
   const x=e.clientX,y=e.clientY
   if(n===6&&drag&&y<490){sx=Math.max(.48,Math.min(.77,x/1440));sy=Math.max(.18,Math.min(.59,y/810))}
   tool.move(x,y,down)
  }
  handlers.pointerdown=e=>{drag=true;track(e,true)}
  handlers.pointermove=e=>track(e,false)
  handlers.pointerup=()=>drag=false
  draw=()=>{ctx.clearRect(0,0,1440,810);tool.draw(ctx,sx,sy)}
 }
 cv.style.width=cv.style.height='100%'
 draw()
 if(print)return
 let stopped=reduced(),handle=0
 const pause=$('[data-act=pauseScene]',el)
 function frame(){
  handle=0
  if(!el.isConnected||stopped||!stage.contains(el))return
  draw()
  handle=requestAnimationFrame(frame)
 }
 function sync(){
  pause.textContent=stopped?'继续':'暂停'
  if(!stopped&&!handle)handle=requestAnimationFrame(frame)
 }
 pause.onclick=()=>{stopped=!stopped;sync()}
 sync()
 for(let key of ['pointerdown','pointermove','pointerup','pointercancel']){
  poster.addEventListener(key,e=>{
   if(e.target.closest('button,.sceneTools'))return
   if(key==='pointerdown')poster.setPointerCapture(e.pointerId)
   let box=poster.getBoundingClientRect()
   handlers[key==='pointercancel'?'pointerup':key]?.({target:poster,clientX:(e.clientX-box.left)*1440/box.width,clientY:(e.clientY-box.top)*810/box.height})
   if(stopped)draw()
  })
 }
}
function variant(){
 if(theme<3)return
 doc.variants??={}
 doc.variants[theme]=!hasAlt(theme)
 style(theme);refresh(BEATS[cur].i,BEATS[cur].j)
}
