// The shutter fully covers the stage at commit time. A watchdog releases it
// even if the tab was suspended, or the host disabled Web Animations.
function signatureCut(id,sec,dir,commit,finish){
 const palette=[['#0c0906','#f9d38e'],['#f5ead3','#bc2416'],['#0719c4','#eeff14'],['#030613','#84f3fc'],['#103c36','#e1cd94'],['#ddd9cc','#e63810'],['#171b25','#ff7630'],['#370401','#ffc66e'],['#071456','#bad9ff']]
 const [bg,ink]=palette[id],c=doc.chapters[sec]
 const root=document.createElement('div')
 root.className='directorCut cut'+id
 root.style.cssText='position:absolute;inset:0;background:'+bg+';color:'+ink+';overflow:hidden;isolation:isolate;--metal:'+ink
 fx.replaceChildren(root)
 const texture=[
  'repeating-linear-gradient(90deg,#ffe3aa1a 0,transparent 5%,#d19b4659 9.9%,#fbc369 10%)',
  'linear-gradient(90deg,#88502c44,transparent 4% 47%,#51230c29 50%,#fff7 50.2%,transparent 54%)',
  'radial-gradient(circle,#0b0a40 20%,transparent 27%) 0 0 / 9px 9px',
  'conic-gradient(from -30deg at 50% 50%,#101a3e,#35155c,#070621,#2c869c,#071328,#101a3e)',
  'radial-gradient(ellipse at 50% 95%,#628170,transparent 70%)',
  'repeating-linear-gradient(90deg,#353228 0 2px,transparent 2px 23px) 0 92% / 100% 6% no-repeat',
  'linear-gradient(110deg,transparent,#ff78372b,transparent)',
  'radial-gradient(circle,#92200a 2%,#3d0602 48%,#180500)',
  'repeating-linear-gradient(0deg,#83adff1a 0 1px,transparent 1px 36px),repeating-linear-gradient(90deg,#83adff1a 0 1px,transparent 1px 36px)'
 ]
 root.innerHTML=`<div style="position:absolute;inset:0;background:${texture[id]}"></div><div class="dPan"></div><div class="dSlug"><span>${num(sec)}　　 /　　 ${esc(c.en)}</span><strong>${esc(c.name)}</strong></div>`
 const edge=(x,h)=>'polygon(0% 0%, '+Array.from({length:24},(_,k)=>(x-h*(1+Math.sin(k*18.31)))+'% '+(k/23*100)+'%').join(',')+', 0% 100%)'
 const closed='inset(0% 0% 0% 0%)'
 const masks=[
  ['inset(0% 50% 0% 50%)',closed,'inset(0% 50% 0% 50%)'],
  ['inset(0% 0% 0% 100%)',closed,'inset(0% 100% 0% 0%)'],
  ['polygon(-35% 0%,0% 0%,-35% 100%,-70% 100%)','polygon(-35% 0%,136% 0%,100% 100%,-70% 100%)','polygon(136% 0%,136% 0%,100% 100%,100% 100%)'],
  ['circle(0% at 50% 50%)','circle(78% at 50% 50%)','circle(0% at 50% 50%)'],
  [edge(0,8),edge(120,8),edge(0,8)],
  ['inset(100% 0% 0% 0%)',closed,'inset(0% 0% 100% 0%)'],
  ['inset(0% 0% 100% 0%)',closed,'inset(100% 0% 0% 0%)'],
  ['ellipse(0% 0% at 50% 100%)','ellipse(95% 159% at 50% 100%)','ellipse(0% 0% at 50% 0%)'],
  ['circle(0% at 12% 75%)','circle(135% at 46% 51%)','circle(0% at 88% 25%)']
 ][id]
 const ease='cubic-bezier(.66,.03,.22,1)',span=1500
 root.animate([dir>0?masks[0]:masks[2],masks[1],masks[1],dir>0?masks[2]:masks[0]].map((clipPath,j)=>({clipPath,offset:[0,.30,.71,1][j],easing:ease})),{duration:span,fill:'both'})
 const art=$('.dPan',root)
 const vals=[['.65 1','1 1'],['1 1','1.05 1.05'],['1.9','1.05'],['1.9','1'],['1','1.18'],['1','1'],['1.05','1.05'],['1','1.4'],['1.32','1']][id]
 art.animate([{scale:vals[0],translate:id===6?'0 -60%':id===4?'-10% 0':'0 0'},{scale:vals[1],translate:id===6?'0 60%':id===4?'10% 0':'0 0'}],{duration:span,fill:'both',easing:'ease-out'})
 const title=$('.dSlug',root)
 title.animate([{opacity:0,translate:'0 38px'},{opacity:1,translate:'0 0',offset:.32},{opacity:1,offset:.71},{opacity:0,translate:'0 -16px'}],{duration:span,fill:'both'})
 if(id===7)wingTrace(fx,dir,.82)
 if(id===2||id===5||id===0){
  for(let j=0;j<12;j++){
   let line=document.createElement('div')
   line.style.cssText='position:absolute;width:8.45%;top:0;bottom:0;left:'+j*8.333+'%;background:'+ink
   root.append(line)
   line.animate([{transform:'scaleY(1)'},{transform:'scaleY(0)'}],{delay:60+12*j,duration:335,fill:'both',easing:ease})
  }
 }
 setTimeout(commit,655);setTimeout(finish,span)
}
