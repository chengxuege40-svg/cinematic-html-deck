// This same deterministic, offline selector runs in Node and in the HTML studio.
function chooseDeck(doc) {
  const rules = [
    ['kin','金翎',/折扇|金屏|描金|非遗|文物|古典|古代|国风|故宫|国宝|宫廷|文博|馆藏|博物馆|金箔|典礼|颁奖|庆典|周年|传统文化|文化遗产|奢侈品|heritage|museum|ceremony|luxury/gi],
    ['folio','朱墨',/出版|文学|新闻|编辑|公共政策|社会学|社区|教育|人文|访谈|书房|读书|阅读|文化研究|调研|市民|社科|公益|公共空间|乡村振兴|editorial|humanities|community|education|literature/gi],
    ['offset','错版',/时尚|潮流|街头|品牌|广告|艺术节|创意|策展|设计展|音乐节|视觉设计|海报|年轻人|青年|作品集|快闪|青年文化|design festival|fashion|branding|creative|portfolio|poster/gi],
    ['prism','紫晶光室',/量子|光学|光谱|光子|科研|学术|论文|实验|材料|晶体|光电|激光|半导体|物理|生物医学|算法|人工智能|神经网络|机器学习|大模型|深度学习|传感器|\b(?:AI|LLM|ML|optics|photonics|research|science|materials?|physics)\b/gi],
    ['ink','青绿山河',/山河|画卷|山水|自然|生态|环境|茶文化|茶道|园林|青绿|国画|书画|水墨|诗词|可持续|低碳|碳中和|森林|植物|生物多样性|保护区|乡土|田园|景观|ecology|landscape|nature|sustainab\w*|forest/gi],
    ['swiss','磁力构成',/刻度|质检|仪表|工程|生产线|硬件|自动化|架构|基建|机械|机器人|制造|技术评审|系统设计|工业|性能|工艺|供应链|商业计划|产品发布|运营|数据分析|财务|指标|业务|经营|季度|营收|增长|评测|效率|architecture|engineering|revenue|benchmark|robotics?|manufacturing|finance/gi],
    ['solar','晴海放映',/电影|胶片|摄影|影像|旅行|旅游|文旅|海洋|海岛|海岸|海边|青春|度假|毕业季|成长|回忆|故事|纪实|航海|日落|夏日|校园生活|纪录片|旅程|生活方式|travel|cinema|documentary|coast|ocean|photography/gi],
    ['zhuque','朱雀',/朱雀|凤凰|凤鸟|神鸟|朱羽|赤羽|南方七宿|山海经|神话|夜游|夜展|东方美学|东方叙事|国潮|国风大秀|phoenix|vermilion bird|zhuque/gi],
    ['beam','蓝手电',/答辩|开题|毕业|选题|综述|文献|核查|出处|错配|手记|蓝手电|读书笔记|课程汇报|课题汇报|讲义|defense|thesis|citation|audit|flashlight|notebook/gi]
  ]
  const pages=doc.slides||[]
  const groups=[
    [doc.title,12],[[doc.audience,doc.purpose,doc.sub].filter(Boolean).join(' '),6],
    [pages.map(s=>s.title).join(' '),2],
    [pages.map(s=>s.body).join(' '),1]
  ]
  const ranked=rules.map(([id,name,pattern],index)=>{
    let score=0,words=new Set()
    for(const [value,w] of groups){
      const matches=[...new Set(String(value||'').toLowerCase().match(pattern)||[])].slice(0,3)
      score+=w*matches.length
      matches.forEach(v=>words.add(v))
    }
    return {id,index,name,score,words:[...words].slice(0,3)}
  })
  // Structural evidence only breaks ties and helps with titles that contain no domain words.
  if(/朱雀|zhuque|vermilion bird/i.test(doc.title||''))ranked[7].score+=40
  const tabular=pages.filter(s=>['metric','bars','scan','switch'].includes(s.type)).length
  if(tabular>=3&&tabular/pages.length>.42)ranked[5].score+=2
  if((doc.title||'').length>20)ranked[1].score+=.5
  ranked.sort((a,b)=>b.score-a.score||a.index-b.index)
  let pick=ranked[0].score>0?ranked[0]:ranked.find(t=>t.index===1)
  return {...pick,reason:pick.words.join(' · ')||(pick.index===5?'数据页较多':'通用文字排版')}
}
if(typeof module!=='undefined'&&module.exports)module.exports=chooseDeck


