// Alternate forms for the same step records. No sample text or hardcoded step count.
function sequence(s){
 const n=s.items.length
 const header=`<div class="seqHead">${caption(s)}${h(s)}${p(s)}</div>`
 const frame='<div class="seqArt"></div>'
 const memo='<div class="seqMemo" aria-live="polite"><em></em><h3></h3><p></p></div>'
 const list=fn=>s.items.map(([x,y],j)=>{
  const t=j/Math.max(1,n-1),attr=`data-step="${j}" style="--pos:${t*100}%;--angle:${(t-.5)*68}deg;--ix:${j};--wave:${Math.sin(t*Math.PI)*-85}px"`
  return fn(attr,esc(x),num(j+1),esc(y))
 }).join('')
 const key=(attr,x,k)=>`<button ${attr}><i>${k}</i><strong>${x}</strong></button>`
 const dial=`<input type="range" class="sSeek" min="0" max="${n-1}" value="0" aria-label="切换步骤">`
 const templates=[
  ()=>header+'<div class="sFan">'+list((a,x,k)=>`<button ${a}><i>${k}</i><strong>${x}</strong></button>`)+'</div>'+memo,
  ()=>'<div class="sBook">'+header+list(key)+'</div><div class="sLeaf">'+frame+memo+'</div>',
  ()=>header+'<div class="sTypes">'+list(key)+'</div>'+frame+memo,
  ()=>header+'<div class="sLens">'+frame+'<div class="sCircle"></div></div><div class="sSlide">'+memo+dial+'<div>'+list(key)+'</div></div>',
  ()=>frame+header+'<div class="sWalk">'+list(key)+'</div>'+memo,
  ()=>header+'<div class="sTrack">'+list((a,x,k)=>`<button ${a}><i>${k}</i><b></b><strong>${x}</strong></button>`)+'</div><div class="sReadout">'+memo+dial+'</div>',
  ()=>header+'<div class="sShots">'+list((a,x,k,y)=>`<button ${a}><i>TAKE　${k}</i><b></b><strong>${x}</strong><span>${y}</span></button>`)+'</div>'+dial,
  ()=>'<div class="sFire">'+frame+'<div class="sHalo"></div></div>'+header+'<div class="sFeathers">'+list(key)+'</div>'+memo,
  ()=>header+'<div class="sCheck">'+list((a,x,k)=>`<button ${a}><b></b><strong>${x}</strong><i>${k}</i></button>`)+'</div><div class="sProof">'+frame+memo+'</div>'
 ]
 return `<section class="sequence s${theme}" style="--total:${n}">${templates[theme]()}</section>`
}
function playStep(el,s,j){
 const v=$('.sequence',el),r=s.items[j],m=$('.seqMemo',v),d=$('.sSeek',v)
 const t=j/Math.max(1,s.items.length-1)
 v.style.setProperty('--focus',t*100+'%')
 v.style.setProperty('--turn',t*300+'deg')
 if(d){d.value=j;d.setAttribute('aria-valuetext',r[0]);d.oninput=e=>go(first(+el.dataset.i)+Number(e.target.value),true)}
 if(m){
  $('em',m).textContent=num(j+1)
  $('h3',m).textContent=r[0]
  $('p',m).textContent=r[1]
  if(!reduced())m.animate([{opacity:.3,translate:theme===1?'-19px 0':'0 13px'},{opacity:1,translate:'0 0'}],{duration:370,easing:'ease-out'})
 }
 all('.sCheck button',el).forEach((b,i)=>b.classList.toggle('checked',i<=j))
}
// The marks have a common quantitative baseline. The units and sign are always textual.
function instruments(s,max){
 const n=s.items.length
 const icons=['羽尺','页边刻度','网点','光环','水位','推子','潮位','尾羽','坐标']
 return `<div class="instruments chart${theme}" role="group" aria-label="${icons[theme]} · ${esc(s.title)}" style="--n:${n}">`+s.items.map(([x,a,b],i)=>{
  const pair=[a,b].map((v,j)=>{
   const q=Math.abs(+v||0)/max
   if(theme===3)return `<circle class="arc a${j}" cx="50" cy="50" r="${44-8*j}" pathLength="100" stroke-dasharray="${q*100} 100"/>`
   return `<u class="a${j}" style="--val:${q*100}%"></u>`
  }).join('')
  const art=theme===3?`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/>${pair}</svg>`:`<div class="meterPair">${pair}</div>`
  return `<div class="measure" data-measure="${i}"><span>${esc(x)}</span>${art}<b></b></div>`
 }).join('')+'</div>'
}
