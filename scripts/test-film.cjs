const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict')
// A clock-driven DOM stub exercises state changes and timing, not pixel layout.
const build=require('./build.cjs')
function run(html,fixtures){
 const scripts=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
 let counter=0,stamp=0,id=0,anim=0
 const queue=new Map()
 function setTimeout(fn,delay){const key=++id;queue.set(key,{fn,time:stamp+delay});return key}
 function clearTimeout(key){queue.delete(key)}
 function advance(limit=200000){
  let end=stamp+limit,loop=0
  for(;;){
   const [key,timer]=[...queue].sort((a,b)=>a[1].time-b[1].time)[0]||[]
   if(!timer||timer.time>end)break
   assert.ok(++loop<1600)
   stamp=timer.time;queue.delete(key);timer.fn()
  }
  stamp=end
 }
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get(o,k){return o[k]??(()=>counter++)}})
 const noop=()=>{}
 function element(){
  const fields={}
  return {getBoundingClientRect:()=>({right:240,top:340}),isConnected:true,animate(keys,config){
   anim++;assert.ok(config.duration>0)
   for(let x of keys)if(x.clipPath)assert.ok(!/at 100 0%/.test(x.clipPath))
   return {}
  },remove:noop,children:[],dataset:{},style:{setProperty:noop},addEventListener:noop,replaceChildren(n){this.firstElementChild=n},insertAdjacentHTML:noop,append:noop,setAttribute:noop,
  clientWidth:1440,clientHeight:810,hidden:true,classList:{add:noop,remove:noop,contains:key=>key==="cover",toggle:noop},getContext:()=>ctx,
  querySelector(s){
   if(s==='.poster'&&!this.innerHTML?.includes('class="poster"'))return null
   if(s==='[data-act="tour"]'||s==='.timer')return null
   return fields[s]??=element()
  },querySelectorAll:s=>s==='g'?[element(),element()]:[],options:[{}],showModal:noop,close:noop,blur:noop,focus:noop,innerHTML:''}
 }
 const document=Object.assign(element(),{body:element(),createElement:element,getElementById:id=>document.querySelector('#'+id)})
 for(let [,attrs,body] of scripts)if(attrs.includes('application/json')){
  document.querySelector('#'+attrs.match(/id="([^"]+)"/)[1]).textContent=body
 }
 const gl=vm.createContext({fixtures,console,document,URLSearchParams,advance,setTimeout,clearTimeout,location:{search:''},structuredClone,Image:class{naturalWidth=1672;addEventListener(){}},matchMedia:()=>({matches:false}),addEventListener:noop,window:{addEventListener:noop},clearInterval:noop,requestAnimationFrame:noop,ResizeObserver:class{observe(){}},performance,assert})
 const ev=s=>vm.runInContext(s,gl)
 for(let [,attrs,body] of scripts)if(!attrs.includes('application/json'))ev(body)

 if(fixtures){
  ev(`
   assert.equal(examples.length,13)
   screenRoom()
   assert.equal((dialog.innerHTML.match(/data-room=/g)||[]).length,9)
   for(let [idx,example] of examples.slice(4).entries()){
    assert.equal(chooseDeck(example).index,idx,example.title)
    for(let n=0;n<9;n++){
     doc=structuredClone(example);style(n);map();cur=0
     for(let j=0;j<BEATS.length;j++){show(j,true);assert.equal(cur,j)}
     for(let i=0;i<doc.slides.length;i++){
      const s=doc.slides[i],markup=layout(s,i)
      assert.ok(!markup.includes('undefined')&&!markup.includes('NaN'),s.type+' '+n)
      if(s.type==='metric'){assert.ok(markup.includes('xNumber'));assert.ok(!markup.includes('class="dial"'))}
      if(s.type==='switch')assert.ok(markup.includes('xChoice'))
      if(['refs','scan'].includes(s.type))assert.equal((markup.match(/class="xRow"/g)||[]).length,s.items.length)
      if(s.type==='compare')assert.ok(markup.includes('xCenter'))
      if(s.type==='index')assert.equal((markup.match(/data-place=/g)||[]).length,5)
      if(s.type==='bars'){
       assert.equal((markup.match(/data-measure=/g)||[]).length,s.items.length)
       for(const token of ['obMode','data-guide','data-gap','obGraph','obRead','design'+n])assert.ok(markup.includes(token),token)
       assert.equal((markup.match(/class="obGuide"/g)||[]).length,s.items.length)
      }
      if(s.type==='summary'){
       assert.ok(markup.includes('obAll'))
       assert.equal((markup.match(/data-step=/g)||[]).length,s.items.length)
      }
      if(s.type==='steps')assert.equal((markup.match(/data-step=/g)||[]).length,s.items.length)
     }
    }
   }
  `)
  return 81
 }
 ev(`
  assert.equal(BEATS.length,26)
  assert.equal(effects.length,18)
  const view=layout(doc.slides[1],1)
  assert.ok(view.includes('venueSkin'+theme))
  assert.equal((view.match(/data-place=/g)||[]).length,5)
  const shot=layout(doc.slides[4],4)
  assert.ok(shot.includes('sequence s'+theme))
  assert.equal((shot.match(/data-step=/g)||[]).length,3)
  assert.equal((layout(doc.slides[6],6).match(/data-measure=/g)||[]).length,4)
  assert.ok(![view,shot,layout(doc.slides[6],6)].some(t=>/undefined|NaN/.test(t)))
  printBook()
  assert.ok(featherFan().includes('flightRed'))
  assert.equal(cur,0)
  toggleFilm();advance(780);toggleFilm();advance()
  assert.equal(cur,0);assert.equal(playing,false)
  toggleFilm();advance()
  assert.equal(cur,25);assert.equal(playing,false);assert.equal(locked,false)
  for(let k=24;k>=0;k--){go(k);advance(2700);assert.equal(cur,k);assert.equal(locked,false)}
  for(let k=1;k<26;k++){go(k);advance(2700);assert.equal(cur,k);assert.equal(locked,false)}
  for(let n=0;n<18;n++){
   let commits=0;transition(n,1,1,()=>commits++);advance(2900);assert.equal(commits,1);assert.equal(locked,false)
  }
  show(0,true);toggleFilm();advance(3800);assert.equal(cur,1)
  manual({type:'pointerdown',target:{closest:()=>null}});advance();assert.equal(cur,1);assert.equal(playing,false)
 `)
 return anim
}
const samples=require('../src/data.cjs')
for(const theme of ['kin','folio','offset','prism','ink','swiss','solar','zhuque','beam']){
 console.log(theme,run(build({theme,doc:samples[3],studio:false})), 'animation calls checked')
}

console.log(run(build(),true),'theme / sample combinations checked in studio')
