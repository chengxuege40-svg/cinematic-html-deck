// Paired observations. All marks share a zero point and a common magnitude scale.
function observation(s){
 const data=s.items, max=Math.max(1,...data.flatMap(a=>a.slice(1).map(x=>Math.abs(Number(x)||0))))
 const signed=data.some(r=>r.slice(1).some(x=>+x<0))
 const scale=x=>signed? .5+.5*x/max:x/max
 const dot=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`
 const stroke=(d,w=2)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}"/>`
 const point=(f,r)=>[100-r*Math.cos(f*Math.PI),100-r*Math.sin(f*Math.PI)]
 function mark(v,j){
  const f=scale(v),z=scale(0),x=16+168*f,x0=16+168*z,y=104-90*f,y0=104-90*z,a=42+37*j,b=62+j*76
  const [u,w]=point(f,86-17*j),[g,h]=point(z,86-17*j)
  return `<g class="ink${j}">${[
   ()=>stroke('M'+g+' '+h+' A'+(86-17*j)+' '+(86-17*j)+' 0 0 '+(f>z?1:0)+' '+u+' '+w,9)+dot(u,w,6),
   ()=>dot(26+j*148,y,6)+stroke(`M${26+j*148} ${y}h${j?18:-18}`),
   ()=>`<path d="M${x0} ${a-15}H${x}v30H${x0}Z"/>`,
   ()=>`<path opacity=".55" d="M${b-38} ${y0}L${b} ${y}L${b+38} ${y0}Z"/>`+stroke(`M${b} ${y0}V${y}l38 ${y0-y}`)+dot(b,y,3),
   ()=>`<path opacity=".77" d="M${b-62} ${y0}Q${b-19} ${y0} ${b-9} ${y+3}Q${b} ${y-3} ${b+9} ${y+3}T${b+66} ${y0}Z"/>`+dot(b,y,4),
   ()=>stroke(`M${b} 10V104`,6)+`<rect x="${b-23}" y="${y-7}" width="46" height="14" rx="2"/>`+stroke(`M${b+29} ${y}h10`),
   ()=>stroke(`M${b} ${y0}V${y}`,2)+dot(b,y,14)+stroke(`M${b-24} ${y0}h48`),
   ()=>`<path d="M${x0} ${a}Q${(x+x0)/2} ${a-32} ${x} ${a}Q${(x+x0)/2} ${a+10} ${x0} ${a}"/>`+stroke(`M${x0} ${a+4}L${x} ${a}`),
   ()=>dot(x,62,j?7:10)+stroke(`M${x} 62v${j?26:-26}`)
  ][theme]()}</g>`
 }
 function chart(r,i){
  const values=r.slice(1,3).map(x=>String(x).trim()===''?NaN:Number(x))
  const [a,b]=values.map(scale)
  const base=theme===1?stroke(`M26 ${104-90*a}L174 ${104-90*b}`,2):theme===8?stroke(`M${16+168*a} 62H${16+168*b}`,3):''
  const grid=theme===0?Array.from({length:31},(_,k)=>stroke('M'+point(k/30,91)+'L'+point(k/30,96),1)).join(''):Array.from({length:5},(_,k)=>stroke([2,7,8].includes(theme)?`M${16+k*42} 12v95`:`M10 ${14+k*22.5}h180`,1)).join('')
  const x=16+168*a,X=16+168*b,y=104-90*a,Y=104-90*b
  const guide=[
   ()=>stroke('M'+point(a,89)+'L100 100L'+point(b,74),2)+dot(100,100,5),
   ()=>stroke('M26 '+y+'H174V'+Y)+dot(174,y,3),
   ()=>stroke('M'+x+' 10V106M'+X+' 10V106')+stroke('M'+x+' 61H'+X,5),
   ()=>stroke('M12 '+y+'H188M12 '+Y+'H188'),
   ()=>Array.from({length:4},(_,k)=>stroke('M10 '+(14+k*22.5)+'h180')).join(''),
   ()=>Array.from({length:21},(_,k)=>stroke('M94 '+(14+k*4.5)+'h'+(k%5?9:18))).join(''),
   ()=>stroke('M8 '+((y+Y)/2)+'H192',3),
   ()=>stroke('M'+x+' 42L'+X+' 79',2)+dot(x,42,4)+dot(X,79,4),
   ()=>'<ellipse cx="'+(x+X)/2+'" cy="62" rx="'+(Math.abs(x-X)/2+15)+'" ry="20" fill="none" stroke="var(--spot)" stroke-width="3"/>'
  ][theme]()
  const svg=values.every(Number.isFinite)?`<svg viewBox="0 0 200 120" aria-hidden="true"><g opacity=".2">${grid}</g>${base}${values.map(mark).join('')}<g class="obGuide">${guide}</g></svg>`:''
  return `<button data-measure="${i}" aria-label="${esc(r[0])} ${esc(s.a)} ${esc(r[1])} ${esc(s.b)} ${esc(r[2])}"><span>${esc(r[0])}</span>${svg}<em><b class="ink0">${esc(r[1])}</b> / <b class="ink1">${esc(r[2])}</b> ${esc(s.unit)}</em><small class="obDelta">${esc(difference(r[1],r[2],s.unit))}</small></button>`
 }
 const lead=`<div class="obHead"><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></div>`
 const key=`<div class="obKey"><button data-step="0">● ${esc(s.a)}</button><button data-step="1">● ${esc(s.b)}</button><button data-gap title="按差值绝对值从大到小排列" aria-pressed="false">按差值排序</button><button data-guide aria-pressed="false">${['扇骨指针','对齐首值','套印线','投射线','等高线','刻度尺','组内均线','连羽尖','圈出差异'][theme]}</button></div>`
 const chartArea=`<div class="obGraph" style="--cols:${data.length}">${data.map(chart).join('')}</div>`
 const mode=['折屏聚焦','朱批','原表','明室','剥色','对齐尺','钉住此帧','聚光','显影'][theme]
 const read=`<div class="obRead"><button class="obMode" aria-pressed="false">${mode}</button><button data-ob="-1" aria-label="上一组">‹</button><output aria-live="polite"></output><button data-ob="1" aria-label="下一组">›</button></div>`
 const image='<div class="obImage"></div>'
 return `<section class="observatory design${theme}">${[
 lead+image+key+chartArea+read,
 '<div class="flyleaf">'+lead+image+key+read+'</div>'+chartArea,
 image+lead+chartArea+read+key,
 lead+key+image+chartArea+read,
 image+lead+chartArea+key+read,
 '<div class="obPanel">'+lead+read+key+'</div>'+chartArea+image,
 image+chartArea+lead+key+read,
 image+lead+key+read+chartArea,
 lead+image+chartArea+key+read
 ][theme]}</section>`
}
function findings(s){
 const cards=s.items.map(([label,detail],n)=> {
  const art=`<i style="--pos:${n%5*25}%"></i>`,id=`<b>${num(n+1)}</b>`,name=`<strong>${esc(label)}</strong>`,body=`<span>${esc(detail)}</span>`
  return `<button data-step="${n}" style="--n:${n};--angle:${(n-(s.items.length-1)/2)*4}deg">${[art+id+name+body,id+name+body,id+art+name+body,art+name+id+body,name+body+id,id+name+body,art+id+name+body,id+name+body,art+name+body+id][theme]}</button>`
 }).join('')
 return `<section class="findings design${theme}"><div class="obImage"></div><div class="obHead"><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p><button class="obAll" aria-pressed="false">展开全部</button></div><div class="obNotes" style="--cols:${s.items.length}">${cards}</div></section>`
}
function mountObservation(el,s,print){
 if(print)return
 if(s.type==='summary'){
  const btn=$('.obAll',el)
  btn.onclick=()=>{const on=el.classList.toggle('allNotes');btn.setAttribute('aria-pressed',!!on);btn.textContent=on?'逐条讲解':'展开全部'}
  return
 }
 const cells=all('[data-measure]',el),gap=$('[data-gap]',el)
 const guide=$('[data-guide]',el)
 guide.onclick=()=>guide.setAttribute('aria-pressed',!!el.classList.toggle('guiding'))
 let current=0,sorted=false,pin=-1
 const mode=$('.obMode',el),modeName=mode.textContent
 const modeOff=['平展','收批','看图','暗室','复色','收尺','解锁','散光','收起'][theme]
 mode.onclick=()=>{
  const on=el.classList.toggle('obInspect')
  mode.setAttribute('aria-pressed',!!on)
  mode.textContent=on?modeOff:modeName
  if(theme===6){
   pin=on?current:-1
   cells.forEach((c,i)=>c.classList.toggle('pinned',i===pin))
   if(on&&cells.length>1)select((pin+1)%cells.length)
  }
  if(theme===2){guide.disabled=!!on;if(on){el.classList.remove('guiding');guide.setAttribute('aria-pressed',false)}}
 }
 const delta=i=>Number(s.items[i][2])-Number(s.items[i][1])
 function select(n){
  if(theme===6&&pin>=0&&n===pin&&cells.length>1){
   const o=order(),direction=(o.indexOf(n)+1)%o.length===o.indexOf(current)?-1:1
   n=o[(o.indexOf(n)+direction+o.length)%o.length]
  }
  current=n
  cells.forEach((cell,i)=>cell.setAttribute('aria-pressed',i===n))
  const r=s.items[n]
  $('.obRead output',el).textContent=r[0]+'　'+r[1]+' → '+r[2]+s.unit+'　'+(difference(r[1],r[2],s.unit)?'差值 '+difference(r[1],r[2],s.unit):'')
 }
 cells.forEach((cell,i)=>cell.onclick=()=>select(i))
 const order=()=>cells.map((_,i)=>i).sort((a,b)=>sorted?Math.abs(delta(b))-Math.abs(delta(a)):a-b)
 gap.onclick=()=>{sorted=!sorted;gap.setAttribute('aria-pressed',sorted);gap.textContent=sorted?'恢复原序':'按差值排序';order().forEach((i,k)=>cells[i].style.order=k);if(cells.length)select(order()[0])}
 all('[data-ob]',el).forEach(btn=>btn.onclick=()=>{const o=order();select(o[(o.indexOf(current)+Number(btn.dataset.ob)+o.length)%o.length])})
 if(cells.length)select(0)
}
