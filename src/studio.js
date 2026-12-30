const fields={metric:['名称','数字','单位'],steps:['步骤','说明'],lens:['标记','横向 %','纵向 %'],bars:['类别','系列 A','系列 B'],scan:['编号','内容','结果'],switch:['选项','变量值','判定','说明'],compare:['按钮','图注'],summary:['要点','说明'],refs:['名称','出处']}
const extras={a:'系列 A',b:'系列 B',unit:'单位',hits:'重点行号（用逗号分隔）',variable:'变量名'}
const sampleNames=[initial.saved?'我的草稿':'通用占位','材料筛选','社区书房','夜游提案',...examples.slice(4).map((d,j)=>styles[j]+' · '+d.title)]
const options=(a,n)=>a.map((s,i)=>`<option value="${i}" ${i==n?'selected':''}>${esc(s)}</option>`).join('')
let drafts=[]
function matchTheme(){
 const result=chooseDeck(doc),n=automatic?result.index:theme
 if(n!==theme||document.body.dataset.alt!==String(hasAlt(n)))style(n)
 const picker=$('#themeChoice')
 picker.value=automatic?'auto':String(n)
 picker.options[0].textContent='自动 · '+styles[result.index]
 $('#choiceNote').textContent=automatic?result.reason:'手动选择'
}
function mountStudio(){
 let toolbar=$('#toolbar')
 if(!studio){toolbar.hidden=true;return}
 toolbar.innerHTML=`<button class="openRoom" data-act="screenRoom">◩　九套试映</button><div class="picker"><select id="themeChoice" aria-label="模板选择"><option value="auto">自动选择</option>${styles.map((x,i)=>`<option value="${i}">${x}</option>`).join("")}</select><span id="choiceNote" aria-live="polite"></span></div>
 <select id="sample" aria-label="切换示例内容">${options(sampleNames,activeSample)}</select>
 <div class="right"><button data-act="copy" aria-label="保存可编辑副本" title="保存可编辑副本">保存副本</button><button data-act="edit" aria-label="编辑本页">${icon('edit')}<span>编辑本页</span></button><button data-act="save" aria-label="导出演示">${icon('save')}<span>导出演示</span></button></div>`
 document.body.classList.add('studio')
 matchTheme()
 $('#themeChoice').onchange=e=>{
  if(locked){matchTheme();return}
  automatic=e.target.value==='auto'
  if(!automatic)style(+e.target.value)
  matchTheme();refresh(BEATS[cur].i,BEATS[cur].j);premiere()
  if(!panel.hidden)editor()
  e.target.blur()
 }
 $('#sample').onchange=e=>{
  if(locked){e.target.value=activeSample;return}
  drafts[activeSample]=doc;activeSample=+e.target.value;doc=drafts[activeSample]||structuredClone(examples[activeSample])
  matchTheme();let b=BEATS[cur];resetTime();refresh(Math.min(b.i,doc.slides.length-1),b.j);premiere()
  if(!panel.hidden)editor();e.target.blur()
 }
}
function togglePanel(){
 stopTour();panel.hidden=!panel.hidden;document.body.classList.toggle('editing',!panel.hidden);fit()
 if(!panel.hidden)editor()
}
function editor(){
 const b=BEATS[cur],i=b.i,s=doc.slides[i],ch=doc.chapters[s.sec]
 let bindings=[]
 function field(label,obj,key,long=false){
  let n=bindings.push([obj,key])-1,value=esc(obj[key])
  return `<label>${label}${long?`<textarea data-field="${n}" rows="3">${value}</textarea>`:`<input data-field="${n}" value="${value}">`}</label>`
 }
 const pic=(label,k)=>`<label>${label}<input type="file" accept="image/jpeg,image/png,image/webp" data-pic="${k}"></label>${s[k]?`<button data-clear="${k}">清除这张图</button>`:''}`
 const movable=s.sec>0&&s.sec<6
 panel.innerHTML=`<div class="row"><strong>编辑本页</strong>${btn('close','关闭','edit')}</div>
 <select id="which" aria-label="跳到页面">${options(doc.slides.map((a,j)=>num(j+1)+'　'+names[a.type]+' · '+pageTitle(a)),i)}</select>
 <div class="miniRow"><button data-act="copy">保存可编辑副本</button><button data-act="print">打印讲义</button></div>
 <details ${i===0?'open':''}><summary>全稿设置</summary>${field('主标题',doc,'title')}${field('副标题',doc,'sub',true)}${field('署名或栏目',doc,'by')}${field('主要听众',doc,'audience')}${field('演示目的',doc,'purpose')}<p class="autoNote">自动模式会参考标题、听众、目的和正文，也可在顶部手动锁定风格。</p><label>倒计时（分钟）<input id="minutes" type="number" min="1" max="120" value="${doc.minutes}"></label></details>
 <details ${s.type==='index'?'open':''}><summary>章节名称与转场</summary>${doc.chapters.map((c,n)=>n?`<div class="group">${field(num(n)+'　章节名',c,'name')}${field('英文小标',c,'en')}<label>入场效果<select data-effect="${n}">${options(effects,effectOf(c))}</select></label><button data-demo="${n}">试播本章转场</button></div>`:'').join('')}</details>
 ${i===0?'':`<details open><summary>${names[s.type]}内容</summary>
 ${field('标题',s,'title')}${field('说明',s,'body',true)}
 ${Object.keys(extras).map(k=>k in s?field(extras[k],s,k):'').join('')}
 ${['lens','compare'].includes(s.type)?pic('本地图片（推荐 16∶9）','image'):''}
 ${s.type==='compare'?pic('对照图片','after'):''}
 ${s.items.map((a,n)=>`<div class="group"><b>${num(n+1)}</b>${a.map((v,k)=>field(fields[s.type][k],a,k,k>0&&v.length>16)).join('')}</div>`).join('')}</details>`}
 <details><summary>组合与调整页型</summary>
 <p>从下方选择页型，加入当前章节。上下移动限同一章。</p>
 <select id="type" aria-label="新增页型">${examples[0].slides.map((a,j)=>a.sec>0&&a.sec<6?`<option value="${j}">${names[a.type]}</option>`:'').join('')}</select>
 <div class="miniRow"><button id="insert" ${movable?'':'disabled'}>在此页后添加</button><button id="remove" ${movable?'':'disabled'}>移除本页</button></div>
 <div class="miniRow"><button data-move="-1" ${movable&&doc.slides[i-1].sec===s.sec?'':'disabled'}>上移</button><button data-move="1" ${movable&&doc.slides[i+1].sec===s.sec?'':'disabled'}>下移</button></div>
 </details><p class="status">更改仅保留在当前窗口。保存可编辑副本可继续修改，导出演示会移除编辑工具。投影时建议每页只保留一个重点。</p>`
 $('#which').onchange=e=>{go(first(+e.target.value),true);e.target.blur()}
 $('#minutes').onchange=e=>{doc.minutes=Math.round(Math.max(1,Math.min(120,+e.target.value||6)));e.target.value=doc.minutes;resetTime()}
 const update=()=>{matchTheme();refresh(i,BEATS[cur].j);$('#which').options[i].textContent=num(i+1)+'　'+names[s.type]+' · '+pageTitle(s);checkSize()}
 function checkSize(){
  const el=stage.firstElementChild
  const warning=all('.copy,.coverText,.figure,.detail,.table,.rail,.value,.tabs,nav',el).some(a=>a.scrollWidth>a.clientWidth+2||a.offsetHeight>el.offsetHeight-194)
  $('.status',panel).classList.toggle('bad',warning)
  $('.status',panel).textContent=warning?'此页内容可能超出版面，请缩短文字或拆页。':'更改暂存在当前窗口。请保存可编辑副本以继续修改，或导出演示以隐藏编辑工具。'
 }
 all('[data-field]',panel).forEach(a=>a.oninput=()=>{
  let [obj,k]=bindings[a.dataset.field];obj[k]=a.value;update()
 })
 all('[data-effect]',panel).forEach(a=>a.onchange=()=>{Object.assign(doc.chapters[a.dataset.effect],{fx:+a.value,fixed:+a.value!==8})})
 all('[data-demo]',panel).forEach(a=>a.onclick=()=>{const n=+a.dataset.demo,cut=effectOf(doc.chapters[n]);transition(cut===8&&n%2?9+theme:cut,n,1,()=>{})})
 all('[data-pic]',panel).forEach(a=>a.onchange=async()=>{
  let file=a.files[0];if(!file)return
  try{
   let img=await createImageBitmap(file),c=document.createElement('canvas'),sc=Math.min(1,2600/Math.max(img.width,img.height))
   c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc)
   c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
   s[a.dataset.pic]=c.toDataURL('image/webp',.94)
   if(doc.slides[BEATS[cur].i]===s){update();editor()}
  }catch{alert('图片无法读取，请选择 PNG、JPEG 或 WebP。')}
 })
 all('[data-clear]',panel).forEach(a=>a.onclick=()=>{delete s[a.dataset.clear];update();editor()})
 function rebuild(j){matchTheme();refresh(j);editor()}
 $('#insert').onclick=()=>{let a=structuredClone(examples[0].slides[+$('#type').value]);a.sec=s.sec;doc.slides.splice(i+1,0,a);rebuild(i+1)}
 $('#remove').onclick=()=>{if(confirm('从这份草稿移除本页？')){doc.slides.splice(i,1);rebuild(i-1)}}
 all('[data-move]',panel).forEach(a=>a.onclick=()=>{let n=i+ +a.dataset.move;[doc.slides[i],doc.slides[n]]=[doc.slides[n],s];rebuild(n)})
 panel.scrollTop=0;checkSize()
}
function packageHTML(editable){
 let copy=document.documentElement.cloneNode(true)
 copy.querySelector('body').removeAttribute('style');copy.querySelector('body').className=''
 for(let id of ['stage','panel','toolbar','fxStage','qaModal','printBook'])copy.querySelector('#'+id).replaceChildren()
 for(let id of ['fxStage','panel'])copy.querySelector('#'+id).hidden=true
 copy.querySelector('#qaModal').removeAttribute('class');copy.querySelector('#qaModal').removeAttribute('style');copy.querySelector('#board').removeAttribute('style');copy.querySelector('#qaModal').removeAttribute('open')
 copy.querySelectorAll('.spark,.sigSpark').forEach(a=>a.remove())
 copy.querySelector('#model').textContent=JSON.stringify({doc:editable?doc:{...doc,audience:undefined,purpose:undefined},theme,auto:editable&&automatic,studio:editable,saved:editable}).replaceAll('<','\\u003c')
 if(!editable){const ci=theme===8?19:theme,pi=theme===8?20:11+theme;copy.querySelector('#assets').textContent=JSON.stringify(plates.map((url,n)=>n===ci||n===pi||theme===7&&n>=8&&n<=10?url:null));copy.querySelector('#examples').textContent='[]';copy.querySelector('#authoring')?.remove()}
 return '<!doctype html>\n'+copy.outerHTML
}
function save(editable){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([packageHTML(editable)],{type:'text/html;charset=utf-8'}))
 a.download=(doc.title.replace(/[\\/:*?"<>|]/g,'-')||'deck')+'-'+styles[theme]+(editable?'-编辑版':'')+'.html'
 a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),6000)
}

