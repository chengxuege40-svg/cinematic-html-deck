// Chapter spaces. Every position is derived from the current content, including sparse decks.
function venue(s){
 const a=stops(),l=a.length
 if(!l)return atlasLayout(s)
 const row=(fn)=>a.map((p,j)=>{
  const attrs=`data-place="${j}" data-take="${p.from}" style="--j:${j};--x:${p.x}%;--crop:${(p.n-1)*25}%;--y:${p.y}%;--tilt:${[-5,3,-2,5,-4][j]}deg;--hue:${[16,52,164,211,276][j]}"`
  return fn(attrs,esc(p.name),num(p.n),esc(p.en),p.range,j)
 }).join('')
 const head=`<div class="vHead"><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></div>`
 const focus=`<button class="vOpen" data-take="${a[0].from}"><span></span> ↗</button>`
 const range=`<input aria-label="选择章节" class="vScrub" type="range" min="0" max="${l-1}" step="1" value="0">`
 const jog=`<button data-jog="-1" aria-label="前一章">←</button><button data-jog="1" aria-label="后一章">→</button>`
 const slot='<output class="vLabel" aria-live="polite"></output>'
 let inside
 switch(theme){
 case 0:
  inside=`${head}<div class="vScreens">${row((att,x,n,e,r,j)=>`<button ${att}><i>${['壹','贰','叁','肆','伍'][j]}</i><strong>${x}</strong><small>${e}　·　${r}</small></button>`)}</div>${slot}`;break
 case 1:
  inside=`<div class="vSpread">${head}${row((att,x,n,e,r)=>`<button ${att}><i>${n}</i><strong>${x}</strong><small>${e}</small><u></u><b>${r}</b></button>`)}</div><div class="vPlate"><div class="vCrop"></div><span>FIG. <b></b></span>${slot}${focus}</div>`;break
 case 2:
  inside=`${head}<div class="vStack">${row((att,x,n,e,r)=>`<button ${att}><strong>${x}</strong><i></i><small>${n} / ${e}</small><b>↗</b></button>`)}</div><div class="vPunch">${jog}${slot}</div>`;break
 case 3:
  inside=`<div>${head}<div class="vSpectrum">${range}</div>${slot}${focus}</div><div class="vOptic"><div class="vCrop"></div>${row((att,x,n,e,r,j)=>`<button ${att}><i>${n}</i>${x}</button>`)}</div>`;break
 case 4:
  inside=`<div class="vMount"></div>${head}<div class="vPins">${row((att,x,n,e,r)=>`<button ${att}><i>${n}</i><strong>${x}</strong></button>`)}<span class="vBoat">舟</span></div><div class="vRiver">${slot}${range}${focus}</div>`;break
 case 5:
  inside=`<div class="vConsole">${head}<div class="vLED">${slot}</div><div class="vMixer"></div><div class="vKeys">${row((att,x,n,e,r)=>`<button ${att}><i></i>${x}<small>${n}</small></button>`)}</div></div><div class="vGear"><div class="vWheel"><button aria-label="转到下一档，或拖动调档" data-jog="1"></button></div>${range}${focus}</div>`;break
 case 6:
  inside=`<div class="vReel"><div class="vCrop"></div><div class="vTime"></div><div class="vFrame"></div></div><div class="vStub">${head}${slot}<div>${jog}${focus}</div></div><div class="vFilm">${row((att,x,n,e,r)=>`<button ${att}><i>${n}</i>${x}</button>`)}${range}</div>`;break
 case 7:
  inside=`<div class="vCourt"></div><div class="vAura"></div>${head}<div class="vGates">${row((att,x,n,e,r)=>`<button ${att}><i></i><strong>${x}</strong><small>${e}</small></button>`)}</div><div class="vOracle">${slot}${focus}</div>`;break
 case 8:
  inside=`${head}<div class="vFiles">${row((att,x,n,e,r)=>`<button ${att}><b>FILE / ${n}</b><i></i><strong>${x}</strong><small>${e} ↗</small></button>`)}</div><div class="vTorch"></div><div class="vClue">${slot}<button class="vLamp" aria-pressed="false">打开蓝光</button></div>`;break
 }
 return `<section class="venue venueSkin${theme}" style="--count:${l}">${inside}</section>`
}
function mountVenue(el,s,print){
 const a=stops()
 if(!a.length){wireAtlas(el,print);return}
 const v=$('.venue',el),b=all('[data-place]',v),out=$('.vLabel',v),open=$('.vOpen',v),range=$('.vScrub',v)
 let sel=-1
 function tune(k){
  const j=(k+a.length)%a.length,p=a[j]
  if(sel===j)return
  sel=j
  const title=pageTitle(doc.slides[BEATS[p.from].i])
  out.textContent=(theme===5?'CH '+num(p.n)+'  /  ':'')+title
  v.style.setProperty('--pick',j)
  v.style.setProperty('--cx',p.x+'%');v.style.setProperty('--cy',p.y+'%')
  v.style.setProperty('--tune',(-125+250*j/Math.max(1,a.length-1))+'deg')
  v.style.setProperty('--tint',[16,52,164,211,276][j])
  b.forEach((button,i)=>{button.classList.toggle('aim',j===i);button.style.setProperty('--distance',i-j)})
  if(range){range.value=j;range.setAttribute('aria-valuetext',p.name)}
  if(open){open.dataset.take=p.from;$('span',open).textContent=num(p.n)+'　'+p.name}
  if(theme===1)$('.vPlate b',v).textContent=num(p.n)
  if(theme===6)$('.vTime',v).textContent='REC　●　'+num(p.n)+'　/　'+num(a.length)
 }
 tune(theme===7||theme===2?Math.floor(a.length/2):0)
 if(print)return
 b.forEach((node,j)=>{
  node.onfocus=()=>tune(j)
  if(theme!==2)node.onpointerenter=e=>{if(e.pointerType!=='touch')tune(j)}
 })
 if(range)range.oninput=()=>tune(+range.value)
 all('[data-jog]',v).forEach(node=>node.onclick=()=>tune(sel+Number(node.dataset.jog)))
 if(theme===2)b.forEach((node,j)=>node.onpointerdown=()=>{node.dataset.select=sel===j?'0':'1'})
 if(theme===2)b.forEach((node,j)=>node.onclick=e=>{if(e.detail&&node.dataset.select==='1'){e.stopPropagation();tune(j)}})
 if(theme===5){
  const knob=$('.vWheel button',v)
  let down=null,dragged=false
  knob.onpointerdown=e=>{knob.setPointerCapture(e.pointerId);down=[e.clientX-e.clientY,sel];dragged=false}
  knob.onpointermove=e=>{if(!down)return
   const delta=(e.clientX-e.clientY-down[0])/Math.max(12,knob.getBoundingClientRect().width/5)
   if(Math.abs(delta)>.5)dragged=true
   if(dragged)tune(Math.max(0,Math.min(a.length-1,down[1]+Math.round(delta))))
  }
  knob.onpointerup=knob.onpointercancel=()=>{down=null}
  knob.onclick=e=>{if(!dragged||!e.detail)tune(sel+1);dragged=false}
 }
 if(theme===8){
  const lamp=$('.vLamp',v)
  lamp.onclick=()=>{let on=v.classList.toggle('uv');lamp.setAttribute('aria-pressed',on);lamp.textContent=on?'切换白光':'打开蓝光'}
  v.onpointermove=e=>{let r=v.getBoundingClientRect();v.style.setProperty('--tx',(e.clientX-r.left)/r.width*100+'%');v.style.setProperty('--ty',(e.clientY-r.top)/r.height*100+'%')}
 }
}
