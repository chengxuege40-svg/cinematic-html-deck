// An in-document contact sheet. Thumbnails are the live layout with animations and input removed.
function storyboard(){
 const cells=all('.jumps [data-go]',dialog)
 dialog.classList.add('story')
 cells.forEach((cell,i)=>{
  const viewport=document.createElement('div')
  viewport.className='thumbnail';viewport.inert=true;viewport.setAttribute('aria-hidden','true')
  const slide=render(i,true)
  slide.classList.add('still')
  viewport.append(slide);cell.prepend(viewport)
  apply(slide,i,Math.min(1,count(doc.slides[i])-1),true)
 })
 const resize=()=>{
  const w=$('.thumbnail',dialog)?.clientWidth||0
  dialog.style.setProperty('--mini',String(w/1440))
 }
 resize()
 const observer=new ResizeObserver(resize)
 observer.observe(dialog)
 dialog.addEventListener('close',()=>{observer.disconnect();dialog.classList.remove('story');dialog.replaceChildren()},{once:true})
}
function interlude(el,dir,slot){
 const t=theme
 if(t===7||reduced())return
 const panel=transient(el,'lightRig rig'+t)
 const ribbon=(group,layers,step)=>repeatMark(layers,i=>'<g transform="'+step(i)+'">'+group(i)+'</g>')
 let shapes=''
 switch(t){
 case 0: // Hinged gold ribs
  shapes=ribbon(()=>'<path d="M0 0L-28 -1250L30 -1250Z" fill="currentColor" opacity=".25"/><path d="M0 0V-1270"/>',26,i=>'translate(1070 930) rotate('+(i*5-80)+')')
  break
 case 1: // Ink registration
  shapes=repeatMark(10,i=>'<circle cx="1090" cy="390" r="'+(190+i*33)+'" stroke-width="'+(i===3?6:1)+'"/>')
  break
 case 2: // Misregistered slugs
  shapes=repeatMark(11,i=>'<path d="M520 '+(95*i)+'l1150 -300" stroke-width="'+(i%3===0?35:5)+'" stroke="'+(i%3===0?'#0922cd':'#eaff00')+'"/>')
  break
 case 3: // Dispersion
  shapes=ribbon(i=>'<path d="M0 0L980 2" stroke="'+['#ffc16c','#ff7d9f','#a795ff','#79fff6','#fff'][i%5]+'" stroke-width="'+(i%4===0?4:1)+'"/>',27,i=>'translate(805 458) rotate('+(i*3-48)+')')
  break
 case 4: // Receding ridges
  shapes=repeatMark(14,i=>'<path transform="translate('+i*8+' '+i*14+')" d="M-100 720 Q140 690 351 714T680 633Q725 607 772 565T888 583Q980 638 1031 560T1180 516Q1340 579 1500 330"/>')
  break
 case 5: // Mechanical vernier
  shapes=ribbon(i=>'<path d="M0 -460v'+(i%10?28:84)+'" stroke-width="'+(i%10?2:9)+'"/>',100,i=>'translate(1090 410) rotate('+(i*3.6)+')')
  break
 case 6: // Coastline
  shapes=repeatMark(18,i=>'<path transform="translate('+(-i*9)+' '+(i*11)+')" d="M0 580Q110 517 379 585T890 548T1400 554T1710 542" stroke-width="'+(i%4===0?4:1)+'"/>')
  break
 case 8: // Flashlight beam cone
  shapes=ribbon(i=>'<path d="M0 0L-1380 '+(i*52-360)+'" stroke-width="'+(i%3===0?3:1.2)+'"/>',16,i=>'translate(1320 260) rotate('+(i*2.4-16)+')')
  break
 }
 panel.innerHTML='<svg viewBox="0 0 1440 810" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.5">'+shapes+'</svg>'
 const layers=all('path,circle',panel)
 layers.forEach((node,i)=>{
  node.setAttribute('pathLength','1')
  const order=slot%2?layers.length-1-i:i
  node.animate([{opacity:0,strokeDasharray:'1',strokeDashoffset:dir},{opacity:1,strokeDasharray:'1',strokeDashoffset:0,offset:.6},{opacity:.4,strokeDasharray:'1',strokeDashoffset:0}],{duration:1100,delay:120+order*520/layers.length,fill:'both',easing:flightEase})
 })
}
