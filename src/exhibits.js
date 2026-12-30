// Evidence edition. No conversion of the supplied numbers, including units and qualifiers.
const isExhibit=s=>['metric','scan','switch','refs','compare'].includes(s.type)
function engravingPlate(t){
 const paths=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const drawing=[
  ()=>paths(28,i=>`<g transform="rotate(${(i-13.5)*5} 400 556)"><path d="M400 556L379 50L421 50Z" fill="${i%2?'#cb984a':'#ffe698'}" fill-opacity=".15"/><path d="M400 556V50M383 82H417" stroke="#f4c773" opacity=".7"/></g>`),
  ()=>paths(12,i=>`<path d="M${60+i*61} 50V550" opacity=".16"/>`)+'<path d="M36 38H764V562H36ZM44 46H756V554H44ZM390 40l10 20 10-20" stroke-width="3"/>',
  ()=>paths(4,i=>`<path stroke-width="4" d="M${i%2?732:12} ${i>1?560:40}h56m-28 -28v56"/>`)+paths(38,i=>`<path d="M${25+20*i} 512v${i%5?10:24}"/>`),
  ()=>paths(12,i=>`<path stroke="hsl(${178+i*10} 94% 78%)" d="M0 370L305 320L515 285L800 ${108+i*27}" opacity=".47"/>`)+'<path d="M170 510L410 70L655 510ZM410 70L468 153L710 471L655 510M710 471L193 471" stroke-width="2"/>',
  ()=>paths(16,i=>`<path d="M0 ${445+i*7}Q180 ${265+i*12} 317 ${417+i*7}T580 ${370+i*8}T800 ${408+i*10}" opacity=".36"/>`),
  ()=>paths(65,i=>`<path stroke-width="2" d="M${16+i*12} 460v${i%8?16:42}"/>`)+paths(4,i=>`<g transform="translate(${i%2?760:40} ${i>1?560:40})"><circle r="13"/><path d="M-9 7L9-7" stroke-width="4"/></g>`),
  ()=>paths(13,i=>`<path d="M${i*67-30} 12l-44 65h34l44-65Z" fill="currentColor"/>`)+'<path d="M0 100H800M0 468H800M32 486V566H768V486M400 470V566" stroke-width="2"/>',
  ()=>paths(24,i=>`<path d="M0 ${535+i*3}Q258 ${572-i*6} 434 ${464+i*3}T800 ${80+i*13}" opacity=".65" stroke-width="1.5"/>`),
  ()=>'<path stroke-width="4" d="M685 137C500 7 30 93 50 317S601 546 727 360S596 49 257 104M100 500Q300 473 663 485M103 510Q305 490 664 487"/>'
 ][t]()
 return `<svg class="xEtch" aria-hidden="true" viewBox="0 0 800 600" fill="none" stroke="currentColor">${drawing}</svg>`
}
function exhibit(s,i){
 const t=s.type,r=s.items
 const pick=arr=>`<div class="xPick">${arr.map((x,j)=>`<button data-step="${j}">${esc(x)}</button>`).join('')}</div>`
 const tools=t==='refs'?'':pick(t==='scan'?['全览',...hits(s).map(x=>r[x-1]?.[0]||num(x))]:labels(s))
 const title=`<div class="xTitle"><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>${tools}</div>`
 const scene=`<div style="--index:${({scan:25,refs:75,compare:100,switch:50,metric:0})[t]}%" class="xArt"  aria-hidden="true"></div>`
 const stamp=`<div class="xFolio" aria-hidden="true">${num(i+1)}</div>`
 const tag=(x,y)=>`<span>${esc(x)}</span><b>${esc(y)}</b>`
 let content=''
 if(t==='metric'){
  const value=`<div class="xValue" aria-live="polite"><strong></strong><small></small></div>`
  const label='<div class="xCaption"></div>'
  const etch=engravingPlate(theme)
  const both=`<div class="xPair">${r.map(([x,y,u],k)=>`<button data-step="${k}">${tag(x,y+u)}</button>`).join('')}</div>`
  content=`<div class="xNumber">${[
   etch+value+label,label+value+etch,value+etch+label,etch+label+value,
   label+etch+value,etch+'<div class="xLCD">'+value+'</div>'+label,
   etch+label+value,'<i class="xSun"></i>'+value+etch+label,
   '<div class="xPaper">'+value+label+etch+'</div>'
  ][theme]}</div>`+both
 }
 if(t==='scan'||t==='refs'){
  const audit=t==='scan',rows=hits(s)
  content=`<div class="xLedger" style="--lines:${r.length}">${r.map((a,n)=>{
   const [id,x,y]=audit?a:[num(n+1),...a],target=rows.indexOf(n+1)+1
   const attrs=audit?`data-proof="${n}"${target?' data-step="'+target+'"':''}`:`data-source="${n}"`
   return `<button ${attrs} class="xRow" aria-pressed="false"><i>${esc(id)}</i><strong>${esc(x)}</strong><span>${esc(y)}</span></button>`
  }).join('')}</div>`
  if(!audit)content+='<div class="xEndmark" aria-hidden="true">'+engravingPlate(theme)+'</div>'
  if(audit&&theme===8)content+='<button class="xReveal" aria-pressed="false">蓝光逐行显影</button>'
  if(audit&&theme===6)content+='<div class="xJog"><button data-frame="-1" aria-label="上一条记录">◀</button><output></output><button data-frame="1" aria-label="下一条记录">▶</button></div>'
 }
 if(t==='switch'){
  content=`<div class="xChoice">${r.map(([name,input,result,note],n)=>`<button data-step="${n}"><i>${esc(name)}</i><div>${tag(s.variable,input)}</div><strong>${esc(result)}</strong><p>${esc(note)}</p></button>`).join('')}</div>`
 }
 if(t==='compare')content=`<div class="xLight"><div class="diff"><div></div><b></b><input type="range" aria-label="图片对照" min="0" max="100"></div><button class="xCenter" aria-label="还原居中分界线"><output>50 / 50</output>　居中</button><div class="xLegend">${r.map(a=>`<span>${esc(a[1])}</span>`).join('')}</div></div>`
 return `<section class="exhibit design${theme} x-${t}">${scene+stamp+title+content}</section>`
}
function rowFocus(el,n){
 const rows=all('.xRow',el)
 rows.forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 el.dataset.proof=n
 const counter=$('.xJog output',el)
 if(counter)counter.textContent=n<0?'全片':num(n+1)+' / '+num(rows.length)
}
function wireExhibit(el,s,print){
 if(print)return
 if(s.type==='compare'){
  const input=$('.diff input',el)
  const read=()=>$('.xCenter output',el).textContent=input.value+' / '+(100-Number(input.value))
  input.addEventListener('input',read)
  $('.xCenter',el).onclick=()=>{input.value=50;input.dispatchEvent(new Event('input',{bubbles:true}));input.focus()}
 }
 const mark=n=>rowFocus(el,+el.dataset.proof===n?-1:n)
 all('.xRow:not([data-step])',el).forEach((b,i)=>b.onclick=()=>mark(+(b.dataset.proof??b.dataset.source)))
 const lamp=$('.xReveal',el)
 if(lamp)lamp.onclick=()=>{
  const on=el.classList.toggle('xUV')
  lamp.textContent=on?'全部显影':'蓝光逐行显影'
  lamp.setAttribute('aria-pressed',!!on)
  if(+el.dataset.proof<0)rowFocus(el,0)
 }
 all('[data-frame]',el).forEach(b=>b.onclick=()=>{
  const total=s.items.length,j=+el.dataset.proof
  rowFocus(el,(j<0?(+b.dataset.frame>0?0:total-1):(j+ +b.dataset.frame+total)%total))
 })
}
function applyExhibit(el,s,j,print){
 const dial=$('.rotaryKnob',el)
 if(theme===5&&dial&&!print){
  dial.setAttribute('aria-valuemin','0');dial.setAttribute('aria-valuemax','1')
  dial.setAttribute('aria-valuenow',j);dial.setAttribute('aria-valuetext',s.items[j]?.[0]||'')
  dial.style.transform='rotate('+(j?68:-68)+'deg)'
 }
 if(!print&&!reduced()&&el.isConnected){
  const focus=({metric:'.xEtch',scan:'.xRow[aria-pressed=true]',switch:'.xChoice button[aria-pressed=true]'})[s.type]
  const pose=['rotateY(38deg)','rotateY(-55deg)','translateX(-32px) skewX(-6deg)','skewX(8deg)','translateX(42px)','translateY(-13px)','translateY(21px)','rotate(-5deg)','rotate(2deg)'][theme]
  if(focus)$(focus,el)?.animate([{opacity:.4,transform:pose},{}],{duration:430,easing:'cubic-bezier(.2,.74,.3,1)'})
 }
 if(s.type==='metric'){
  const [label,v,u]=s.items[j]
  const number=$('.xValue strong',el)
  number.textContent=v
  $('.xValue small',el).textContent=u
  $('.xCaption',el).textContent=label
  number.style.setProperty('--chars',Math.max(2,String(v).length))
  if(!print&&!reduced())number.animate([{opacity:.25,translate:theme===5?'0 -22px':'0 18px'},{opacity:1,translate:'0 0'}],{duration:340,easing:'ease-out'})
 }
 if(s.type==='scan'){
  const marked=hits(s)
  rowFocus(el,j?marked[j-1]-1:-1)
  if(print)all('.xRow',el).forEach((r,n)=>r.setAttribute('aria-pressed',marked.includes(n+1)))
 }
 if(s.type==='compare'){
  const v=print?50:j?22:78
  $('.diff',el).style.setProperty('--cut',v+'%')
  $('.diff input',el).value=v
  $('.xCenter output',el).textContent=v+' / '+(100-v)
 }
}
