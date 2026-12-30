// Build standalone editions and a local gallery. No server or external requests.
const fs=require('node:fs'),path=require('node:path')
const build=require('./build.cjs'),editions=require('../src/editions.cjs')
function gallery(destination){
 fs.mkdirSync(destination,{recursive:true})
 const hints=['触摸金屏，展开鹤影','沿章节页码翻开纸页','把海报翻到最前面','拨动光谱，选择光路','循水行舟，落印入卷','拖动旋钮，按下红键','拖动胶片，挑选镜头','点亮宫门，看朱羽掠过','切换蓝光，逐份查证']
 let cards=''
 for(const [j,{id,doc,style}] of editions.entries()){
  const no=String(j+1).padStart(2,'0'),file=no+'-'+id+'.html'
  fs.writeFileSync(path.join(destination,file),build({doc,theme:id,studio:false}))
  const img=fs.readFileSync(path.join(__dirname,'../assets',id==='zhuque'?'heaven-gate.webp':id+'-row.webp')).toString('base64')
  const link=(type,text)=>`<a href="${file}?slide=${doc.slides.findIndex(s=>s.type===type)}">${text}</a>`
  cards+=`<article><a href="${file}?slide=1"><img alt="${style}" src="data:image/webp;base64,${img}"><h2><i>${no}</i>${style}<small>${id.toUpperCase()}　↗</small></h2></a><p>${hints[j]}</p><nav><a href="${file}">完整放映</a>${link('index','目录')}${link('steps','步骤')}${link('bars','图表')}</nav></article>`
 }
 fs.writeFileSync(path.join(destination,'index.html'),`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>九套试映 · Cinematic HTML Deck</title>
 <style>*{box-sizing:border-box}body{background:#101010;color:#f1ecdf;font:16px/1.5 "Microsoft YaHei",sans-serif;margin:4% 6%}header{display:flex;align-items:end;justify-content:space-between;border-bottom:1px solid #444;padding-bottom:24px}h1{font:400 clamp(42px,5.8vw,84px)/1.1 SimSun,serif;letter-spacing:.04em;margin:18px 0 0}header b{color:#d2b67b;font:14px monospace;letter-spacing:.2em}main{display:grid;grid-template-columns:repeat(3,1fr);gap:42px 2.6vw;margin:32px 0}article{min-width:0}a{text-decoration:none;color:inherit;transition:.28s}a:hover{color:#f8c27a}a img{width:100%;display:block;transition:.5s;aspect-ratio:2.7;object-fit:cover}a:hover img{transform:translateY(-6px)}h2{display:flex;font-size:26px;font-weight:500;align-items:center;margin:20px 0 0;gap:12px}i,small{font:14px monospace;color:#d2b67b}small{margin-left:auto;color:#aaa}p{font-size:15px;color:#aaa;margin:9px 0 18px}nav{display:flex;gap:8px}nav a{font-size:14px;border:1px solid #484744;border-radius:90px;padding:6px 13px}nav a:first-child{background:#eee9de;color:#121110}nav a:hover{background:#dbc299;color:#181715}@media(max-width:1100px){main{grid-template-columns:1fr 1fr}}@media(max-width:740px){main{grid-template-columns:1fr}header{display:block}}</style>
 <header><div><b>CINEMATIC HTML DECK　/　09</b><h1>九套试映</h1></div><div><p>点击画面进入互动目录，也可以直接比较同一页型。</p>← → 逐拍　 G 跳页　 A 放映　 V 长卷　 F 全屏</div></header>
 <main>${cards}</main><p>所有讲稿均为虚构示例。各文件可独立离线演示，浏览器后退可返回此页。</p></html>`)
}
module.exports=gallery
if(require.main===module)gallery(process.argv[2]||path.resolve('gallery'))
