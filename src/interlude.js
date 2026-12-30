// Chapter frontispieces and closing credits. Resolve links against live slides.
function chapterPlate(s,i){
 const closing=s.type==='end',quote=s.type==='quote'
 const destinations=doc.slides.map((v,k)=>({v,k})).filter(({v,k})=>closing?['index','summary','refs'].includes(v.type):v.sec===s.sec&&k!==i)
 const link=({v,k})=>`<button data-go="${first(k)}" title="${esc(pageTitle(v))}"><b>${num(k+1)}</b><span>${esc(pageTitle(v))}</span> ↗</button>`
 const route=`<div class="returns">${destinations.slice(0,3).map(link).join('')}${closing?'<button data-act="reset">↺ 重播</button>':''}</div>`
 const title=`<div class="writing"><small>${esc(closing?doc.title:doc.chapters[s.sec].name)}</small><h2 style="--pt:${Math.max(34,Math.min(84,Math.floor(710/Math.sqrt(Math.max(1,[...s.title].length)*5))))}px">${esc(s.title)}</h2><p>${esc(s.body)}</p>${route}</div>`
 const panel=(j=0)=>`<i aria-hidden="true" style="--j:${j};--crop:${((s.sec+(closing?1:3)+j+(quote?1:0))%5)*25}%"></i>`
 const group=n=>Array.from({length:n},(_,j)=>panel(j)).join('')
 const serial=`<strong aria-hidden="true">${num(i+1)}</strong>`
 const scene=[
  ()=>'<div class="triptych">'+group(3)+'</div>'+title,
  ()=>'<div class="frontis">'+panel()+serial+'</div>'+title,
  ()=>serial+'<div class="rip">'+panel(1)+'</div>'+title,
  ()=>'<div class="splitRay">'+group(3)+'</div>'+title,
  ()=>'<div class="rangeView">'+panel()+'</div>'+title,
  ()=>'<div class="rack">'+serial+group(2)+'</div>'+title,
  ()=>'<div class="scope">'+panel()+'</div>'+title,
  ()=>'<div class="orbit">'+panel()+'</div>'+title,
  ()=>'<div class="proof">'+panel()+serial+'</div>'+title
 ][theme]()
 return `<section class="interlude set${theme}">${scene}</section>`
}
function unfoldPlate(el,dir){
 const pose=['rotateY(74deg)','rotateY(-64deg)','rotate(-10deg) scale(1.18)','skewX(17deg)','scale(1.12)','translateY(55px)','scaleY(.04)','scale(.72)','rotate(-12deg)'][theme]
 all('.interlude i',el).forEach((n,j)=>n.animate([{opacity:.12,transform:pose,translate:dir*23+'px 0'},{}],{duration:640,delay:55*j,easing:'cubic-bezier(.2,.76,.25,1)',fill:'backwards'}))
}
