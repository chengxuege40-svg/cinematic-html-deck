const $=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>Array.from(e.querySelectorAll(s))
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const num=n=>String(n).padStart(2,'0')
const names={cover:'封面',index:'互动目录',statement:'问题陈述',metric:'数字揭示',steps:'步骤轨道',lens:'光学放大镜',bars:'分组图表',scan:'光束巡检',switch:'变量开关',compare:'图片对照',quote:'引语',summary:'逐条结论',refs:'参考资料',end:'结束页'}
const styles=['金翎','朱墨','错版','紫晶光室','青绿山河','磁力构成','晴海放映','朱雀','蓝手电'],en=['GILT','FOLIO','OFFSET']
const effects=['方块翻浪','孔版网点','斜切叠印','百叶折页','放射涟漪','齿孔撕页','金扇开屏','胶片错版','随主题 · 分章变化','金翎 · 开屏','朱墨 · 翻卷','错版 · 斜版','紫晶 · 光圈','青绿 · 洇染','磁力 · 推闸','晴海 · 跳片','朱雀 · 翼门','蓝光 · 扫读']
const effectOf=c=>c.fixed?c.fx:8
const icons={next:'M4 12h16m-6-6 6 6-6 6',prev:'M20 12H4m6-6-6 6 6 6',menu:'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6h-6z M14 14h6v6h-6z',full:'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5',edit:'M4 16L16 4l4 4L8 20H4zM14 6l4 4',close:'M6 6l12 12M18 6 6 18',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',play:'M7 4v16l13-8z',reset:'M5 10a7.5 7.5 0 1 1 1 7M5 4v6h6',clock:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 7v5l3 2'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const btn=(k,label,action=k)=>`<button class="ico" data-act="${action}" aria-label="${label}" title="${label}">${icon(k)}</button>`
const initial=JSON.parse($('#model').textContent),examples=JSON.parse($('#examples').textContent)
let automatic=initial.auto===true
let doc=initial.doc,theme=initial.theme,studio=initial.studio,cur=0,locked=false,tour=0,playing=false,time=0,deadline,interval=0,activeSample=initial.sample||0
const stage=$('#stage'),fx=$('#fxStage'),dialog=$('#qaModal'),panel=$('#panel'),book=$('#printBook')
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const prints=new URLSearchParams(location.search).get('print')==='1'
const parts=()=>[...new Set(doc.slides.map(s=>s.sec))].filter(x=>x>0&&x<6)
function count(s){return ({steps:s.items.length,summary:s.items.length,lens:s.items.length,bars:2,metric:2,switch:2,compare:2,scan:1+hits(s).length})[s.type]||1}
function hits(s){return [...new Set((s.hits||'').split(/[,， ]+/).map(Number).filter(x=>x>0&&Number.isInteger(x)&&x<=s.items.length))]}
let BEATS=[]
function map(){BEATS=doc.slides.flatMap((s,i)=>Array.from({length:count(s)},(_,j)=>({i,j,sec:s.sec})))}
const first=i=>BEATS.findIndex(b=>b.i===i),firstSec=n=>BEATS.findIndex(b=>b.sec===n)
const pageTitle=s=>s.type==='cover'?doc.title:s.title
function logo(){return emblem(theme,'mark')}
function stageBar(s){
 return `<header><button data-go="0" title="返回封面" aria-label="返回封面" class="brand">${logo()}<span>${esc(doc.title)}</span></button>
 <nav>${parts().map(n=>`<button data-go="${firstSec(n)}" class="chapter ${s.sec===n?'selected':''}">${esc(doc.chapters[n].name)}${chapterPeek(n)}</button>`).join('')}</nav>
 <div class="row">${atlasButton(s)}${studio?btn('edit','编辑本页 E'):''}${btn('menu','跳转 G')}${btn('full','全屏 F')}</div></header>`
}
function foot(i){
 return `<footer><div class="row"><span class="counter mono"></span><div class="ticks">${BEATS.map((b,k)=>`<button title="${esc(pageTitle(doc.slides[b.i]))} · ${b.j+1}" data-go="${k}"><i></i></button>`).join('')}</div></div><span class="pageNo mono">${num(i+1)}　/　${num(doc.slides.length)}</span>
 <div class="row">${studio?'<button data-act="fx" class="fxBtn">试播转场</button>':''}<button data-act="runFilm" class="runFilm" title="自动放映 A" aria-label="自动放映" aria-pressed="false"></button><button data-act="timer" class="timer mono" title="计时 N，重置 R">${icon('clock')}<span></span></button>${btn('prev','上一拍')}${btn('next','下一拍')}</div></footer>`
}
const pill=(text,a='next')=>`<button class="pill" data-act="${a}">${text} ${icon(a==='next'?'next':'reset')}</button>`
const tabs=labels=>`<div class="tabs" style="--n:${labels.length}"><i></i>${labels.map((x,k)=>`<button data-step="${k}">${esc(x)}</button>`).join('')}</div>`
const labels=s=>s.items.map(a=>a[0])
function caption(s){return `<div class="caption mono"><i></i><b>${num(s.sec)}</b> /　${esc(doc.chapters[s.sec].en)}</div>`}
const h=s=>`<h2>${esc(s.title)}</h2>`,p=s=>`<p>${esc(s.body)}</p>`
const sq=n=>Math.min(100,Math.max(0,Number(n)||0))
function layout(s,i,printsOnly=false){
 const txt=esc(s.title),rows=s.items,t=s.type
 const aside=(tools='')=>`<div class="copy">${caption(s)}${h(s)}${p(s)}${tools}</div>`
 const split=(content,tools='')=>`<section class="split">${aside(tools)}<div class="figure">${content}</div></section>`
 if(t==='cover'||t==='end'){
  let cover=t==='cover',title=cover?doc.title:s.title
  return `<section class="poster"><div class="wash"></div><canvas class="optics" aria-hidden="true"></canvas><div class="coverText ${/[\u3400-\u9fff]/.test(title)&&title.length<=20&&(cover?doc.by:doc.chapters[6].en).length<18&&(cover?doc.sub:s.body).length<34?"portrait":"wide"}">
  <div class="signature mono">${logo()}<span>${esc(cover?doc.by:doc.chapters[6].en)}</span></div>
  <h1 style="--len:${Math.max(5,[...title].length)}">${esc(title)}</h1>
  <p>${esc(cover?doc.sub:s.body)}</p>${cover?pill('开始演示'):pill('从头播放','reset')}</div>
  ${theme<3?lightControls():sceneControls()}</section>`
 }
 if(t==='index')return venue(s)
 if(t==='statement'||t==='quote')return `<section class="manifest"><div class="slice"></div><div class="copy">${t==='quote'?'<div class="qm">“</div>':caption(s)}${h(s)}${p(s)}</div></section>`
 if(t==='metric')return split(`<div class="metricBox"><div class="value"><b></b><small></small></div><div class="scale"></div><div class="note"></div></div>`,tabs(labels(s)))
 if(t==='steps'&&!printsOnly)return sequence(s)
 if(t==='steps')return `<section class="process">${aside()}<div class="rail"><i></i>${rows.map(([x],n)=>`<button data-step="${n}"><span>${num(n+1)}</span>${esc(x)}</button>`).join('')}</div><div class="detail"><em></em><h3></h3><p></p></div></section>`
 if(t==='bars'){
  let max=Math.max(1,...rows.flatMap(a=>a.slice(1).map(x=>Math.abs(+x)||0)))
  return split(instruments(s,max),tabs([s.a,s.b]))
 }
 if(t==='lens')return split(`<div class="inspection"><div class="loupe"><i></i></div></div><div class="imgTools">${tabs(labels(s))}<button class="small" data-act="tour">自动巡览</button><button class="small" data-act="zoom">2.1 ×</button></div>`)
 if(t==='scan')return `<section class="audit">${aside(tabs(['全览',...hits(s).map(v=>'第 '+v+' 行')]))}<div class="table">${rows.map(a=>`<div class="record"><span class="mono">${esc(a[0])}</span><strong>${esc(a[1])}</strong><b>${esc(a[2])}<svg viewBox="0 0 180 58" preserveAspectRatio="none"><path d="M162 11C111 -3 4 5 5 31S168 63 175 30Q178 8 116 4"/></svg></b></div>`).join('')}<i class="beam"></i></div></section>`
 if(t==='switch')return split(`<div class="machine"><div class="variable"><span>${esc(s.variable)}</span><strong></strong></div><div class="verdict"></div><p></p></div>`,tabs(labels(s)))
 if(t==='compare')return split(`<div class="diff"><div></div><b>↔</b><input type="range" aria-label="图片对照" min="0" max="100"></div><div class="legend">${rows.map(a=>`<span>${esc(a[1])}</span>`).join('')}</div>`,tabs(labels(s)))
 if(t==='summary'||t==='refs')return split(`<div class="list">${rows.map(([x,y],n)=>`<button class="item" ${t==='summary'?'data-step="'+n+'"':'disabled'}><small class="mono">${num(n+1)}</small><div><strong>${esc(x)}</strong><p>${esc(y)}</p></div></button>`).join('')}</div>`)
}
function render(i,print=false){
 let s=doc.slides[i],el=document.createElement('article')
 el.className='screen-layer '+s.type;el.dataset.i=i
 el.innerHTML=scenery(s,i)+stageBar(s)+layout(s,i,print)+detailBorder(s,i)+foot(i)
 if(['lens','compare'].includes(s.type)){
  let url=s.image||picture(theme===8?19:theme,1)
  el.style.setProperty('--image','url("'+url+'")')
  if(s.type==='compare'){
   el.style.setProperty('--after','url("'+(s.after||url)+'")')
   if(!s.image&&!s.after)$('.diff',el).classList.add('demo')
   $('.diff input',el).oninput=e=>{const v=+e.target.value;$('.diff',el).style.setProperty('--cut',v+'%');locateDetail(el,v,50)}
  }else if(!print){
   const field=$('.inspection',el)
   field.onpointerenter=()=>stopTour()
   field.onpointermove=field.onpointerdown=e=>{
    const box=field.getBoundingClientRect()
    field.classList.add('moving');moveLens(el,(e.clientX-box.left)/box.width*100,(e.clientY-box.top)/box.height*100)
   }
  }
 }
 if($('.poster',el))(theme<3?artwork:sceneArtwork)(el,print)
 if(s.type==='index')mountVenue(el,s,print)
 if(theme===7)composeBird(el,s,print)
 decorate(el,s,print)
 wireDetails(el,s,i,print)
 return el
}
function moveLens(el,x,y){
 let a=$('.loupe',el);x=sq(x);y=sq(y)
 locateDetail(el,x,y)
 a.style.left=x+'%';a.style.top=y+'%';a.dataset.x=x;a.dataset.y=y
 a.style.setProperty('--x',-x+'%');a.style.setProperty('--y',-y+'%')
}
function spark(el){
 if(!el||reduced())return
 const b=el.getBoundingClientRect()
 for(let n=0;n<8;n++){
  let p=document.createElement('i');p.className='spark';document.body.append(p)
  p.style.left=b.right+'px';p.style.top=b.top+'px'
  let r='rotate('+n*45+'deg)'
  p.animate([{transform:r+' translateX(4px)'},{transform:r+' translateX(27px)',opacity:0}],{duration:430,easing:'ease-out'}).onfinish=()=>p.remove()
 }
}
function apply(el,i,j,print=false){
 const s=doc.slides[i],k=first(i)+j,r=s.items[j],q=sel=>$(sel,el)
 const fxIn=(node,y=15)=>{if(!print&&!reduced())node.animate([{opacity:.2,translate:'0 '+y+'px'},{opacity:1,translate:'0 0'}],{duration:350,easing:'ease-out'})}
 cue(el,s,j,print);el.dataset.step=j;el.style.setProperty('--step',j)
 all('[data-step]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.step===j))
 q('.counter').textContent=num(k+1)+' / '+num(BEATS.length)
 all('.ticks button',el).forEach((b,n)=>b.classList.toggle('past',n<=k))
 q('[data-act="prev"]').disabled=k===0;q('[data-act="next"]').disabled=k===BEATS.length-1
 if(s.type==='metric'){
  q('.value b').textContent=r[1];q('.value small').textContent=r[2];q('.note').textContent=r[0];fxIn(q('.value'))
  q('.scale').style.setProperty('--fill',(Math.abs(+r[1]||0)/Math.max(1,...s.items.map(a=>Math.abs(+a[1])||0))*100)+'%')
 }
 if(s.type==='steps'&&!print)playStep(el,s,j)
 else if(s.type==='steps'){
  q('.rail').style.setProperty('--progress',j/Math.max(1,s.items.length-1))
  q('.detail em').textContent=num(j+1);q('.detail h3').textContent=r[0];q('.detail p').textContent=r[1];fxIn(q('.detail'),38)
 }
 if(s.type==='lens'){q('.inspection').classList.remove('moving');moveLens(el,+r[1],+r[2])}
 if(s.type==='bars')all('.measure',el).forEach((bar,n)=>{$('b',bar).textContent=s.items[n][j+1]+s.unit})
 if(s.type==='scan'){
  all('.record',el).forEach((row,n)=>row.classList.toggle('hit',print?hits(s).includes(n+1):hits(s)[j-1]===n+1))
  if(j&&!print&&!reduced())q('.beam').animate([{left:'-40%'},{left:'125%'}],{duration:780})
 }
 if(s.type==='switch'){
  q('.variable strong').textContent=r[1];q('.verdict').textContent=r[2];q('.machine p').textContent=r[3]
  if(!print&&!reduced()){q('.verdict').animate([{scale:.87},{scale:1.045},{scale:1}],{duration:400});if(el.isConnected&&panel.hidden)spark(q('.variable strong'))}
 }
 if(s.type==='compare'){let v=print?50:j===0?78:22;q('.diff').style.setProperty('--cut',v+'%');q('.diff input').value=v}
 updateDetails(el,s,j,print)
 if(s.type==='summary')all('.item',el).forEach((e,n)=>e.classList.toggle('done',n<=j))
}


