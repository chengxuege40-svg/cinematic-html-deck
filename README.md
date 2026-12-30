# Cinematic HTML Deck · V3

[免费下载完整 ZIP](https://github.com/chengxuege40-svg/cinematic-html-deck/archive/refs/heads/main.zip) · [MIT 许可证](LICENSE) · [第三方许可](THIRD-PARTY-NOTICES.md)

解压后用 Chrome 打开 `templates/Cinematic-Deck.html`。无需安装依赖、注册或付费。作为 Skill 使用时请保留整个目录，安装方式见下文。

V3 让同一份讲稿在九个主题中呈现不同的数字页、扫描表、条件对照、双图和参考资料。试试蓝手电逐条显影、晴海逐帧回看、磁力拨盘切换读数。双图可拖动分界线，用方向键微调或一键居中。数据页支持成对读数，章节页可直接跳转到正文。

打开 templates/Cinematic-Deck.html，点「九套试映」。选「沿用当前讲稿」可以在相同内容下比较不同主题的目录、步骤和图表。选「各自的示例」可打开九份虚构演示。用 E 编辑，G 选页，V 展开长卷。运行 node scripts/gallery.cjs 即可重新生成九份离线单文件和 index.html。

章节转场在编辑面板设置。自动模式在奇数章调用该主题的专属转场，偶数章保留原分章演出。手动指定时按所选效果播放。点击互动目录会直接演示对应主题的专属转场。

一份完全离线的单文件 HTML 演示工作室，内含 **9 套彼此独立、绝不撞脸的高定视觉架构**（各自拥有专属导航装置、空间栅格、拟物互动组件与电影级转场），另附**蓝手电精修手绘 21 拍学术答辩完整模板**。可直接离线编辑演示，也可作为 Agent Skill 安装复用。默认示例含 14 屏、26 个演示节拍，并支持 `?slide=N` 直达任意内页与 `?print=1` 16∶9 讲义打印。

| 金翎 · Kin | 朱墨 · Folio | 错版 · Offset |
| --- | --- | --- |
| ![金箔折扇与双鹤](assets/gilt.webp) | ![朱红圆日与撕纸山形](assets/sumi.webp) | ![群青海报与错版雕像](assets/offset.webp) |
| 顶通幅展签 + 三联折屏步骤 + 右下角「金扇」四分之一圆弧章节轮盘 + 15 骨折扇仪与金扇开屏转场 | 50/50 装帧书脊阴影双页 + 右缘模切竖排纸质书签 + 可撕角木刻贴纸按钮 + 3D 翻页书脊转场 | 左侧 192px 粗野主义索引栏 + 四角十字套准线 + 荧光黄贴纸按钮 + 16×9 孔版像素溶解转场 |

| 紫晶光室 · Prism | 青绿山河 · Ink |
| --- | --- |
| ![紫晶切面与光束](assets/prism.webp) | ![青绿山河与画舫](assets/ink.webp) |
| 顶部星图节点 HUD + 右缘长虹液态棱镜玻璃 + 3D 虹彩倾斜卡片 + 磁吸粒子按钮 + 激光色散转场 · [独立互动版](templates/01-optical-prism.html) | 左侧竖排朱印卷轴进度脊 + 右上角可下拉物理玉坠拉绳（切昼/夜卷）+ 横向长河步骤卷 + 宣纸墨韵焚页转场 · [独立互动版](templates/02-mineral-ink-scroll.html) |

| 磁力构成 · Swiss | 晴海放映 · Solar |
| --- | --- |
| ![拉丝铝盘与机械构成](assets/swiss.webp) | ![灯塔与风帆](assets/solar.webp) |
| 博朗工业铝制面板 + 四角一字螺钉 + 底部联动实体键盘的 3D 机械键帽控制台 + 可拖拽滚花铝制旋钮 + 断路器光缝转场 · [独立互动版](templates/03-swiss-monolith.html) | 顶部等宽胶片时间码 + 海平线二分构图 + 底部 35mm 齿孔胶片拖动条 + 长按蓄满潮汐按钮 + 8 叶片光圈快门转场 · [独立互动版](templates/04-solar-horizon.html) |

## 朱雀 · Zhuque

![金瞳](assets/eclipse.jpg)

92% 无遮挡漆器大舞台 + 右下角紧凑玄漆折角停靠栏 + 3D 熔金倾斜卡面 + 金瞳揭幕、涡流余烬粒子飞散与朱羽划幕转场。示例中所有参观数据均为虚构，图像与文稿可分别替换。

## 蓝手电 · Beam（含独立 21 拍答辩精修版）

![蓝手电与手绘书山](assets/beam.webp)

克莱因电光蓝手绘书山 + 可随鼠标瞄准/闪烁的互动手电光束封面 + 顶部悬浮电光蓝胶囊章节条 + 任意页开启「🔦 聚光」实时手电照亮模式 + 5 幅蓝铅手绘长卷 + 3D 立体方块翻转转场。

- 在 9 套合一工作室 [Cinematic-Deck.html](templates/Cinematic-Deck.html) 中选择「蓝手电」即可直接在线改字并一键导出演示；
- 如需完整的 **21 拍精修手绘学术答辩架构**（含手电封面目录、双 2.2× 放大镜自动巡检、单变量 3D 开关、纵线四步方法页、手电扫描日志红圈与 16 页 PDF 讲义），请直接使用已脱敏的独立模板 [cobalt-flashlight-defense.html](templates/cobalt-flashlight-defense.html)。

按 **A** 开始或暂停连映。点击导航、编辑文本或切换到其他标签页会停止连映。按 **G** 打开缩略图，**F** 全屏，左右方向键逐拍播放。系统设置为减少动态效果时跳过片头和转场。封面可重播片头，**T** 在玄漆与素绢之间切换。

## 自动选模

打开 [九套离线编辑器](templates/Cinematic-Deck.html)，从「编辑本页」进入全稿设置。填写标题、副标题、听众和演示目的，顶部会显示推荐风格和命中的关键词。手动选择后会锁定，切回「自动」才恢复推荐。空白文稿默认朱墨。

推荐由本地关键词和页型占比决定。标题权重最高，正文和数据页比例提供辅助信号。无需联网或 API 密钥。遇到跨学科题材，可自行切换。演示版固定使用导出时的风格。

四个独立互动版保留各自的光学对照台、黄铜放大镜、旋钮和磁带机。九套编辑器共用 14 种页型和内容字段，便于同一份演示切换风格。原始文件保存在 [originals](originals) 供对照。

## 分享与演示

1. 下载 [Cinematic-Deck.html](templates/Cinematic-Deck.html)，用桌面版 Edge 或 Chrome 打开。若在线页面显示源码，请先下载原文件。聊天软件的内置预览可能禁用脚本。
2. 顶部切换风格，选择通用占位或两种模拟案例。点「编辑本页」改标题、章节、数据、图片与转场。前三套可点「定格」保存构图。后四套支持直接操作画面，可按 T 切换副场景，或点「暂停」停止背景动画。
3. 点「保存副本」下载可继续修改的版本。编辑在当前浏览器页面内进行，关闭前请保存。切换示例时，保存操作只包含当前这份稿件。
4. 点「导出演示」得到只有选中风格、当前内容和播放控件的单文件。转发前请检查你填入的文字、图片和来源。要让对方从空白模板开始，直接转发上面的原始 HTML 即可。

| 快捷键 | 操作 |
| --- | --- |
| → / PageDown / 空格 | 前进一拍 |
| ← / PageUp | 后退一拍 |
| Home / End | 首尾跳转 |
| G / F | 画面目录 / 全屏 |
| N / R | 开始或暂停计时 / 重置计时 |
| E / P | 编辑本页（仅编辑版） / 打印 16∶9 讲义 |

## 安装为 Skill

把含 [SKILL.md](SKILL.md) 的整个 `cinematic-html-deck` 目录放进兼容工具的 `~/.agents/skills/` 或项目的 `.agents/skills/`。如果已安装同名版本，请先备份或合并。这个发行包包含本次九套视觉和基础骨架。

可以这样提问：「用 cinematic-html-deck 的朱墨风格，将这份报告制作成 6 分钟的离线演示。保留证据图、来源和两处逐步对比，附翻页笔节拍表。」

## 从源码构建

使用 Node.js 18 或更高版本，无需安装 npm 依赖。在项目根目录执行以下命令。

```sh
node scripts/build.cjs
node scripts/check.cjs
node scripts/test-film.cjs
```

第一条命令重新生成 `templates/Cinematic-Deck.html`。第二条检查九套主题与四份示例组合、资源内嵌、脚本语法和许可声明。第三条模拟放映时钟，检查播放、暂停、正反翻页与章节切换。`src/` 存放脚本、样式和示例，`assets/` 存放七张 WebP 和四张朱雀 JPEG。网页本身无需 Node.js。

要生成单一风格的演示，请将 `src/data.cjs` 中的一份示例导出为 JSON，编辑后构建。参数可填 `auto`、`kin`、`folio`、`offset`、`prism`、`ink`、`swiss`、`solar` 或 `zhuque`。

```sh
node -e "require('node:fs').writeFileSync('talk.json', JSON.stringify(require('./src/data.cjs')[0], null, 2))"
node scripts/build.cjs talk.json auto talk.html
```

数据格式、页型与转场见 [模板说明](references/studio.md)。Windows 下可运行 [PDF 导出脚本](scripts/export-pdf.ps1)，也可直接按 P 打印。

## 许可与素材

[MIT](LICENSE) © 2026 Cheng Xuege。十一张背景使用生成式图像工具为本项目制作，作为示例素材一同提供。统一编辑器用浏览器原生 Canvas 和 Web Animations API 实现互动。引用资料和用户自行导入的素材由各自权利人保留权利。


四份原版和四份独立互动版包含 Anime.js，版权与许可见 [第三方声明](THIRD-PARTY-NOTICES.md)。
