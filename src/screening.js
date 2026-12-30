// Kept in the authoring script. Exported talks contain no gallery or other drafts.
function screenRoom(){
 if(locked||dialog.open)return
 stopFilm();stopTour()
 dialog.classList.remove('atlasDialog')
 const labels=['金屏开合','书页索引','错版海报','分光仪','山水长卷','机械选档','胶片放映','五殿灯火','蓝光查证']
 dialog.innerHTML=`<div class="row"><h3>九套试映</h3>${btn('close','关闭')}</div>
 <div class="rTools"><select aria-label="预览内容" id="rSource"><option value="sample">各自的示例</option><option value="keep">沿用当前讲稿</option></select>
 <select aria-label="预览位置" id="rWhere"><option value="index">互动目录</option><option value="steps">步骤</option><option value="bars">图表</option><option value="cover">封面</option><option value="end">尾声</option></select>
 <button data-roomfx>试播转场 ↗</button></div><div class="roomGrid">${styles.map((name,j)=>`<button data-room="${j}"><div></div><span>${num(j+1)}　${name}</span><small>${labels[j]}</small></button>`).join('')}</div>`
 const src=$('#rSource',dialog),where=$('#rWhere',dialog)
 src.value=screenRoom.source||'sample';where.value=screenRoom.where||'index'
 $('[data-roomfx]',dialog).onclick=()=>{dialog.close();jump(true)}
 all('[data-room]',dialog).forEach((b,j)=>{
  $('div',b).style.backgroundImage='url("'+picture(j===8?20:11+j)+'")'
  b.onclick=()=>{
   screenRoom.source=src.value;screenRoom.where=where.value
   if(src.value==='sample'){
    drafts[activeSample]=doc
    activeSample=4+j
    doc=drafts[activeSample]||structuredClone(examples[activeSample]);$('#sample').value=activeSample
   }
   let idx=doc.slides.findIndex(s=>s.type===where.value)
   if(idx<0)idx=Math.min(BEATS[cur].i,doc.slides.length-1)
   dialog.close();automatic=false;style(j);matchTheme();resetTime();refresh(idx,0)
   if(idx===0)premiere()
   if(!panel.hidden)editor()
  }
 })
 dialog.showModal()
}
actions.screenRoom=screenRoom
