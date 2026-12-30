// The four foreground instruments are drawn in the same 1440 x 810 coordinate space.
function instrument(n){
 let x=995,y=291,angle=-.84,goal=angle,burst=0,mark=[],phase=0
 function move(u,v,down){
  x=u;y=v
  if(n===3){goal=Math.atan2(v-318,u-895);if(down)burst=1}
  if(n===4&&(down||!mark.length||Math.hypot(mark.at(-1).x-u,mark.at(-1).y-v)>20)){
   mark.push({x:u,y:v,t:0,r:down?94:48});if(mark.length>20)mark.shift()
  }
  if(n===5){goal=Math.atan2(v-387,u-1106);if(down)burst=1}
  if(n===6&&down&&v>476){mark.push({x:u,y:v,t:0});if(mark.length>5)mark.shift()}
 }
 function draw(c,sunX=.645,sunY=.33){
  phase+=.022
  const tau=2*Math.PI
  angle+=Math.atan2(Math.sin(goal-angle),Math.cos(goal-angle))*.11
  burst*=.943
  function circle(u,v,r,fill,stroke){
   c.beginPath();c.arc(u,v,r,0,tau)
   if(fill){c.fillStyle=fill;c.fill()}
   if(stroke){c.strokeStyle=stroke;c.stroke()}
  }
  c.save()
  if(n===3){
   c.globalCompositeOperation='screen'
   const a=angle+.022*Math.sin(phase)
   c.translate(899,296)
   let glow=c.createRadialGradient(0,0,1,0,0,64+130*burst)
   glow.addColorStop(0,'#fffefa');glow.addColorStop(.12,'#ffd2eb9e');glow.addColorStop(1,'#cf43ff00')
   circle(0,0,200,glow)
   c.rotate(a)
   for(let i=-4;i<=4;i++){
    c.save();c.rotate(i*.022)
    const col=['#ff946e','#ffc188','#fff8d8','#fff5ee','#ffffff','#b0edff','#8e9fff','#9370ff','#ea85ff'][i+4]
    const g=c.createLinearGradient(0,0,660,0)
    g.addColorStop(0,col+'ee');g.addColorStop(.5,col+'62');g.addColorStop(1,col+'00')
    c.globalAlpha=.48+burst*.5
    c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(700,-3);c.lineTo(700,4+burst*10);c.fill()
    c.restore()
   }
   for(let i=0;i<55;i++)circle(((i*163+phase*24)%660),Math.sin(i*83)*(i*1.65),i%4===0?1.45:.65,'#ffe3e7b0')
  }else if(n===4){
   mark=mark.filter(p=>p.t<1)
   for(let p of mark){
    p.t+=.012
    const r=p.r*(.16+Math.sqrt(p.t))
    const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,r)
    g.addColorStop(0,'#063b39ad');g.addColorStop(.63,'#0760577a');g.addColorStop(1,'#013b3000')
    c.globalAlpha=1-p.t;circle(p.x,p.y,r,g)
    for(let i=0;i<13;i++){c.fillStyle=i%2?'#ffdb6b':'#b88537';c.fillRect(p.x+r*Math.sin(i*67)*.82,p.y+r*Math.cos(i*3.2)*.8,1.8+i%3,2.4)}
   }
   c.globalAlpha=.72
   for(let i=0;i<68;i++)circle(631+i*12+13*Math.cos(phase+i),420+220*Math.cos(i*1.83)+24*Math.sin(i+phase*.62),.4+(i%4)*.38,'#f9d576')
  }else if(n===5){
   c.translate(1106,387)
   c.lineWidth=1.5
   for(let i=0;i<120;i++){
    c.rotate(tau/120);c.fillStyle=i%10===0?'#ad220e':'#18130ca3'
    c.fillRect(-1,328,i%10?1.5:4,i%10?9:23)
   }
   if(burst>.01){c.globalAlpha=burst;circle(0,0,360*(1-burst),null,'#ffd6c2');c.globalAlpha=1}
   c.rotate(angle+.015*Math.sin(phase))
   c.shadowBlur=9;c.shadowOffsetY=5;c.shadowColor='#241f1980'
   c.fillStyle='#e72e0d';c.beginPath();c.moveTo(-97,-10);c.lineTo(317,0);c.lineTo(-97,10);c.fill()
   c.shadowBlur=0;c.shadowOffsetY=0;circle(0,0,35,'#191919','#aba398');circle(0,0,13,'#f4491c')
  }else{
   let sx=Math.max(680,Math.min(1110,sunX*1440)),sy=Math.max(146,Math.min(489,sunY*810))
   let dusk=Math.max(0,Math.min(1,(sy-251)/190))
   const tone=c.createLinearGradient(0,0,0,810)
   tone.addColorStop(0,'#b84234b0');tone.addColorStop(.58,'#ff7630f0');tone.addColorStop(.59,'#ee481c7a');tone.addColorStop(1,'#30103d75')
   c.globalAlpha=dusk;c.fillStyle=tone;c.fillRect(0,0,1440,810);c.globalAlpha=1
   c.save();c.beginPath();c.rect(0,0,1440,476);c.clip()
   c.shadowColor='#ffd993dd';c.shadowBlur=30+35*dusk;circle(sx,sy,105,'#fff4c7')
   c.restore()
   for(let i=0;i<140;i++){
    let r=(i*71.1)%324,w=8+(i%11)*2+27*Math.sin(i*45+phase*.75)
    c.fillStyle='#ffefa8';c.globalAlpha=.25+.45*Math.abs(Math.sin(phase+i))
    c.fillRect(sx+Math.cos(i*72+phase*.15)*(45+r*.23),478+r,w,1+i%3)
   }
   mark=mark.filter(p=>p.t<1)
   for(const p of mark){p.t+=.017;c.globalAlpha=1-p.t;c.lineWidth=1.5;c.strokeStyle='#fff';c.beginPath();c.ellipse(p.x,p.y,200*p.t,40*p.t,0,0,tau);c.stroke()}
  }
  c.restore()
 }
 return {move,draw,heading:()=>Math.round((angle*180/Math.PI+360)%360)}
}
