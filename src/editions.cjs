// Gallery fixtures only. Any document can use any of the nine renderers.
const samples=require('./data.cjs')
const cast=[
 ['kin','金翎','金屏鹤影','从一把折扇，读懂一门手艺','折屏选章','触碰鹤影，展开一扇金屏。','起骨 裱面 金线 试色 合扇','Frame Paper Gilding Colour Fold'],
 ['folio','朱墨','街角书房','下班以后，在哪里读完一章书','翻开这条街','沿着页码，翻到灯还亮着的地方。','打烊 试读 来客 值班 续页','Closing Trial Visitors Shifts Epilogue'],
 ['offset','错版','城市切片','把一座城市的声音，印在同一张海报上','拼贴声场','切换版面，点击前景海报进入章节。','拾音 切片 叠印 套色 张贴','Field Cuts Layers Register Paste'],
 ['prism','紫晶光室','光的刻度','一束光穿过玻璃之后','光路图','沿光谱拖动游标，选中一件光学元件。','入射 分光 读数 对焦 归零','Input Split Signal Focus Reset'],
 ['ink','青绿山河','山河入卷','循着一条河，重读五处风景','沿江而行','拨动下方游标，或点一方印。','溯源 访桥 听水 对景 归舟','Source Bridge River Vista Return'],
 ['swiss','磁力构成','刻度之间','把复核时间留给最值得重测的样本','控制台','拖动旋钮选档，按红键进入。','取样 筛选 复核 阈值 重测','Sample Filter Verify Limit Retest'],
 ['solar','晴海放映','潮汐来信','从海边小镇到最后一班渡船','海岸航线','拖动胶片下方的进度条，挑一段旅程。','靠岸 取景 片长 调色 离岛','Port Shots Timing Grade Farewell'],
 ['zhuque','朱雀','入夜之后','循着一根朱羽，走过五座展厅','朱雀五殿','循着金光，择一座殿入场。','邀约 寻迹 驻足 试演 回望','Invitation Trail Pause Rehearsal Reflection'],
 ['beam','蓝手电','蓝光手记','答辩前，逐条检查一篇论文里的引文','证据档案','打开蓝光，移动光圈，选择一份档案。','疑问 寻证 核查 订正 答辩','Question Trace Audit Revise Defense']
]
const collection=cast.map(([id,style,title,sub,index,body,chapters,english],i)=>{
 const d=structuredClone(samples[({1:2,5:1,7:3})[i]||0])
 d.purpose=['传统文化与折扇非遗展览','社区公共空间试点','街头海报设计展','光学实验读数','山水画卷导览','工业质检与技术评审','海岛旅行短片','博物馆夜游提案','毕业答辩与文献核查'][i]
 d.title=title;d.by=style+'　 /　 虚构样稿';d.sub=sub
 d.chapters.slice(1,6).forEach((c,j)=>{c.name=chapters.split(' ')[j];c.en=english.split(' ')[j]})
 Object.assign(d.slides[1],{title:index,body})
 const page=(n,title,body,items,extras)=>Object.assign(d.slides[n],{title,body},items?{items}: {},extras)
 function story(intro,hook,steps,cards,chart,unit,series,groups,values,comparison,quote,final){
  page(2,intro,hook)
  page(4,steps,'',cards)
  page(6,chart,'示例数据，点选图形可逐项对照。',groups.split(' ').map((x,n)=>[x,...values[n].map(String)]),{a:series[0],b:series[1],unit})
  page(9,comparison,'拖动中线，比较原色与去色后的层次。',[['灰阶','灰阶预览'],['原色','彩色预览']])
  page(10,quote,title+'　 /　 手记')
  page(13,final,'谢谢，欢迎提问。')
  d.slides=d.slides.filter((_,n)=>[0,1,2,4,6,9,10,13].includes(n))
 }
 if(i===0)story('一把扇，怎样藏住五只鹤？','扇面合拢，翅膀就要藏进折痕。先在纸上试折，再决定鹤的朝向。','扇骨上的三道工序',[['定骨','沿扇钉放射排骨，先给鹤颈留一道平面。'],['铺纸','把最窄的一折留在双翼之间。'],['描金','扇面半开时检查羽轴，补齐断开的金线。']],'哪一折最容易断线？','处',['初稿','修订'], '左翼 鹤颈 右翼 尾羽',[[6,2],[5,1],[4,2],[3,1]],'金线隐入暗处','合扇时，鹤落在手里。','鹤归掌心')
 if(i===2)story('凌晨四点，谁在给街道打拍子？','第一班车到站之前，卷帘门已经响了三次。','把一段录音印出来',[['截取','用开门的第一声作为画面的左边界。'],['拆版','低频留给大色块，把尖响排成一条窄线。'],['错开','将黄色版向右推两毫米，留下一道回声。']],'四个街口的声响','次',['开市前','开市后'],'车铃 摊贩 快门 广播',[[12,27],[9,42],[14,32],[5,11]],'只留黑白，还剩什么？','嘈杂也有自己的字距。','下一张，贴在街角。')
 if(i===3)story('两束相邻的光，能否分开？','把同一条光带投在屏上，记录边缘从模糊变清楚的过程。','沿着光路走一遍',[['校零','遮住入射光，先记下背景读数。'],['分光','固定入射方向，逐步收窄狭缝。'],['复读','在相同位置再读一次，比较两次峰值。']],'光斑在哪一段更亮？','%',['第一次','第二次'],'红光 黄光 绿光 蓝光',[[43,51],[65,68],[78,81],[44,47]],'色散与明度','光谱的边缘，也值得再看一次。','光归原点')
 if(i===4)story('一条河，能把多远的山连在一起？','画幅只到江湾为止，舟的方向却让人看见了下一程。','沿着桥影看山',[['近看','从桥脚的水纹起笔，顺流找到第一艘船。'],['平望','沿树梢间的空白，找到对岸的屋脊。'],['远眺','等墨色渐淡，山脊便隐入了云里。']],'行人在哪里停步？','分',['晨间','暮色'],'渡口 石桥 松林 山亭',[[5,10],[11,6],[7,9],[9,14]],'留白里的远山','走到水尽处，才看见云。','舟已归岸')
 if(i===6)story('最后一班船，还剩几分钟？','给码头留一个长镜头。船离岸以后，先别急着切走。','三个镜头，一次告别',[['远景','灯塔留在画面左侧，让船从右边驶入。'],['中景','沿着桅杆向下，停在被风吹满的帆上。'],['空镜','船驶出画面以后，留下三秒没有人的海。']],'把时间还给哪一幕？','秒',['粗剪','定剪'],'灯塔 帆影 离岸 余晖',[[16,9],[12,8],[20,24],[6,11]],'给傍晚留一点橙色','海在银幕暗下去以后，才慢慢安静。','散场以后')
 if(i===8){
  story('这句话，原文真的说过吗？','一条引文经过两次转述，限定条件消失了。','回到第一手出处',[['圈出主张','给结论里的对象、时间和范围分别画线。'],['定位原句','对照原文页码，读完引句前后各一段。'],['标明限制','把样本边界写回结论，保留出处和页码。']],'复核还差哪几项？','条',['初查','复查'],'缺页码 转述 引号 漏引',[[8,2],[6,3],[5,0],[9,1]],'核对手记','答辩的底气，来自能翻回去的那一页。','欢迎追问')
  const scan=structuredClone(samples[0].slides[7])
  Object.assign(scan,{title:'逐条查看引文',body:'点选两条待核记录，回到相应页码。',items:[['01','研究范围','已核'],['02','样本量','缺页码'],['03','图例','已核'],['04','结论','转述偏差'],['05','附录','已核']]})
  d.slides.splice(5,1,scan,{...structuredClone(samples[0].slides[8]),title:'把范围写回来',body:'同一条结论，换一种说法。',variable:'适用范围',items:[['初稿','全部','范围过大','只观察了一门课程。'],['修订','本班','与样本相符','结论限定到参与课堂观察的同学。']]})
 }
 if(i===1||i===5)d.slides=d.slides.filter(s=>!['lens','compare'].includes(s.type))
 if(i===1)d.slides.splice(d.slides.findIndex(s=>s.sec===5),0,{...structuredClone(samples[0].slides[9]),title:'把书房印成一张明信片',body:'拖动分界线，比较纸张上的灰阶和朱色。',items:[['灰阶','黑白校样'],['原色','彩色校样']]})
 if(i===1)d.slides.find(s=>s.type==='compare').sec=4
 return {id,style,doc:d}
})
module.exports=collection
