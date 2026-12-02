# 鼓浪屿 · 五种看法 · 产品需求文档（PRD）

- 状态：待 monga哥确认，确认后再交 Coding captain 开发
- 作者面向：Mengjia Chen（monga哥），公众号「AI混子CMJ」
- 文档日期：2026-12-01（Asia/Taipei）
- 本文只定义产品与约束，不启动开发、不建仓库、不部署
- 配套文档：同目录 `design.md`

---

## 1. 背景与目标

把五次鼓浪屿实测效果放到同一个 Cloudflare Pages 站点上。观众打开一个网页，就是一座鼓浪屿；五种风格是五种看这座岛的方式。点选后，整页气质（色彩、材质、字体、动效）跟着变，舞台里换上对应的实测效果。这不是五个平铺卡片，也不是先目录再进各自展厅。

同时，把五个 skill / 项目打包，让其他开发者可以下载 zip，或按通用说明安装到自己的 agent（Claude、Cursor、Antigravity 都能装）。站点可以链向下载和安装说明，但站点前端与开发者安装包是两件交付，不得混成一个包。

本站是一篇公开演示与说明，服务于观看和转发给同行，不是电商、不是导览预订、不是官方旅游站点。

已锁定（不得改）：

1. 进入方式：首页就是一座鼓浪屿，五种风格是五种看岛的方式。
2. 开发者打包：公开仓库，五种 skill / 项目放一起；站点上可下载 zip；先做通用技能包加说明，Claude、Cursor、Antigravity 都能装。
3. 域名先用 Cloudflare Pages 默认的 `*.pages.dev`，不要自创自定义域名。
4. 五种效果尽量做成页内可玩；asciianything 用这次跑出来的日光岩 / 海滨画廊，并保留下载入口；Papercraft 和 paper-roadbook 按静态 / 同源 HTTP 托管改好，上线后不要再要求本地服务，不要写死本地端口 8765 / 8766，改为站点子路径。

五个项目的站内顺序固定，不可重排：

1. Pocket City（微缩城市）
2. Papercraft（纸艺弹开）
3. paper-roadbook（纸质路书）
4. asciianything（字符对照）
5. genart（窗格生成）

---

## 2. 非目标

本版本明确不做：

- 不自创自定义域名，不接公众号支付或电商。
- 不做「先目录、再进五个展厅」或首页平铺五张作品卡。
- 不把五个上游项目改造成同一个自研引擎，不发明五种效果之间的三维变形（场景本身不会互相熔成一个模型）。
- 不在浏览器里现场运行 asciianything CLI，不封装「上传照片生成字符画」——这不是现成能力。
- 不把路书写成亲身旅行，不编门票、票价、住宿、天数感受，不把照片写成自拍。
- 不把字符画句库写成鼓浪屿解说。
- 不宣称 Pocket City 是整岛复原，不宣称无限商用。
- 不宣称 genart 在不同设备、浏览器或 GPU 上像素级一致。
- 不为了路书饱满度补羊、船、车或人。
- 不把 `gallery.html`（纸雕组件预览）当成路书主体验。
- 不把宣传片当作全站首页自动播放主视觉，也不把宣传片源码包（约 63MB）放到站点下载区。
- 不声称已上架 Claude / Cursor / Antigravity 的官方插件市场。
- 不修改 `/workspace/artistic-skills-gulangyu-2026-11-24/` 里的成稿与素材原件；站点仓库只复制需要的构建输入。
- 本版本不需要 Cloudflare Pages Functions。下载 zip、静态页、子路径即可完成。若未来要做服务端生成，另立项。

---

## 3. 两件交付的定义与边界

### 3.1 交付 A：Cloudflare Pages 主题站

一个入口，切换五种展示。观众在浏览器里看岛、操作已有交互、阅读署名、下载已生成的字符画，以及（在 Pocket City 看法里）按需播放 25 秒宣传片。

- 部署目标：Cloudflare Pages，默认 `*.pages.dev`。
- 内容以静态文件为主，同源 HTTPS 托管。
- 发布物：Pages 构建输出（HTML / CSS / JS / 字体 / 图片 / 一个可选 mp4 / 供站点下载的 zip）。
- 可以链向交付 B 的安装说明和 zip，但站点代码树不是 skill 安装目录。

### 3.2 交付 B：五个 skill / 仓库的开发者安装包

给别人装到自己的 agent 上，用来生成同类作品，不等于站点前端。

- 发布物：公开 Git 仓库中独立的 `skills/`（或等价）目录，以及从该目录打出的 zip。
- zip 里是可安装的技能文件夹、固定上游版本说明、鼓浪屿示例的指向或副本、许可全文、通用安装说明。
- 不要把主题站壳层、Cloudflare 配置、宣传片成片当作「技能本体」塞进安装路径。
- 站点下载区可以放同一份 zip，这只是分发通道。

### 3.3 建议的仓库形态（一件仓库，两套发布物）

默认用**一个公开仓库、两棵顶层目录**，避免「看起来像一个包」，也避免开发时改错树：

```
gulangyu-five-ways/          # 仓库名默认，账号由 monga哥指定后再建
  README.md                  # 先说两件交付，再分别入口
  LICENSES/                  # 各上游许可与照片来源汇总
  site/                      # 只属于交付 A；Pages 的根或构建根
  skills/                    # 只属于交付 B；打 zip 的源
  examples/gulangyu/         # 鼓浪屿实测场景与说明（技能示例，不是站点壳）
  docs/PRD.md
  docs/design.md
```

Cloudflare Pages 只部署 `site/`（或其构建输出）。`skills/` 不得作为 Pages 根目录。Release 或构建步骤单独打 `gulangyu-five-skills.zip`，复制到 `site/downloads/` 供站点下载。

不要用两个互不知晓的仓库，以免许可和版本漂移；也不要把 `site/` 和 `skills/` 混在同一层平铺。

---

## 4. 用户与使用场景

### 4.1 观看者（主用户）

公众号读者、同行、被转发链接的人。多数从手机或笔记本打开 `*.pages.dev`，没有本地开发环境，不会启动 Python 或 Node。

主要场景：

- 打开链接，直接看见一座岛，而不是先读说明书。
- 在五种看法之间切换，感受气质变化，并在页内操作该看法已有的交互。
- 看清这是示范而不是旅游产品：裁片范围、照片来源、许可与免责都找得到。
- 下载这次跑出的日光岩 / 海滨字符画；如需要，再去下载开发者包。

### 4.2 开发者（次用户）

想把同样的 skill 装到自己的 Claude / Cursor / Antigravity 或其他兼容 agent 上。他们可能从站点下载区进来，也可能直接打开公开仓库。

主要场景：

- 下载 zip 或 clone 仓库，按 `INSTALL.md` 把五个技能文件夹拷进自己的 skills 目录。
- 读到固定的上游仓库与 commit、许可冲突、以及鼓浪屿示例只是示例。
- 能区分「浏览主题站」和「安装技能」。

---

## 5. 信息架构与核心用户流程

### 5.1 站点信息架构

| 路径 | 作用 |
|---|---|
| `/` | 壳层：一座岛 + 看法切换。默认看法为 Pocket City（理由见第 15 节） |
| `/?way=city` | 微缩城市（Pocket City） |
| `/?way=paper` | 纸艺弹开（Papercraft） |
| `/?way=roadbook` | 纸质路书（paper-roadbook 交互页） |
| `/?way=ascii` | 字符对照（本次日光岩 / 海滨画廊） |
| `/?way=lattice` | 窗格生成（genart） |
| `/effects/pocket-city/pocket-city-gulangyu.html` | Pocket City 自包含页，可单独打开 |
| `/effects/papercraft/` | 纸艺场景（ES module + import map） |
| `/effects/paper-roadbook/` | 路书**重建后**的静态结果（见 7.3、8.2） |
| `/effects/asciianything/` | 画廊页与展示图；全分辨率 PNG 作下载 |
| `/effects/genart/` | genart 自包含素描页，保留 `?hash=&width=&height=` |
| `/downloads/` | 字符画下载、开发者包 zip、安装说明页 |
| `/credits/` | 也可做成壳层内的署名面板，不必单独做成一套视觉站点 |

分享链接必须带上当前看法（`?way=`）。genart 若已有 hash，分享时保留，例如 `/?way=lattice&hash=0x…`，由壳层传给子页。

`/effects/...` 作为同源子路径保留，既给 iframe 用，也允许开发者或审看者单独打开、排除壳层干扰。单独打开时仍须带齐该效果自己的署名，不得变成「无来源的裸页」。

### 5.2 核心流程

1. 打开 `/`。全屏就是岛（默认 Pocket City 等距微缩），壳层很薄：岛名、五种看法的切换、一处低调的「署名与下载」。
2. 点选另一种看法。整页气质切换（详见 design.md），舞台换成对应效果。前一个 WebGL / Canvas 须卸载，避免叠两套重型渲染。
3. 在页内体验该看法已有的能力（旋转、走动、弹开、点站点、看对照图、换 hash 出新窗格等）。不要跳到五个外站，也不要再要求用户开本地端口。
4. 需要时打开署名 / 下载：看许可与来源，下载字符画或开发者包，阅读安装说明。
5. 在 Pocket City 看法里，可点击播放 25 秒宣传片（默认不自动播放）。

看法切换是同一页上的「换一种看的方式」，不是进入五个子站首页。

---

## 6. 五个项目在站内的交互能力与限制

以下均已对照结合页、解压项目、入口 HTML / JS 与说明核对，不是二手转述。开发时以源文件为准，不要脑补本次实测里没有的能力。

### 6.1 Pocket City（微缩城市）— 页内可玩

- 源：`/workspace/artistic-skills-gulangyu-2026-11-24/delivery/gulangyu-five-cases/01-pocket-city/pocket-city-gulangyu.html`，与 `/workspace/pocket-city-gulangyu/pocket-city-gulangyu.html` 为同一份自包含 HTML（约 255KB）。
- 托管：静态文件，可直接在 HTTPS 下打开。HTML 内无 `127.0.0.1`、无 8846 端口依赖；README 里的 `http://127.0.0.1:8846/…` 只是当初本地预览地址，**不要写进上线说明**。页内无外链脚本 / 字体 / 图片，页脚与研究笔记中的出处链接离线打不开是预期。
- 页内已有：等距画布；漫游与六个侧面视角、俯瞰；拖拽旋转、俯仰、滚轮 / ± 缩放；空格暂停；Home 重置；季节（春雨、梅雨、夏日、晴秋、冬风）；文化场景「庭院音乐会·2026」（匿名行人密度示意）；图例近景；研究笔记；页脚署名。
- 内容边界（必须在站内署名或说明中保持）：八卦楼 × 鼓新路周边 **200×200m** 裁片，中心 24.44995°N、118.06365°E，不是整岛模型，也没有虚构海面。28 栋建筑中 27 栋无 OSM 高度；172 株树为示意；只保留 24 条步行动画，无车辆。八卦楼总高 26.6m 有来源，内部分层与柱距等为示意。未建模真实地形高差。
- 限制：不要改写引擎去「补全岛屿」。壳层不要再做一套与内页冲突的重型工具条；内页自己已有完整控制条。

### 6.2 Papercraft（纸艺弹开）— 页内可玩，必须同源 HTTP

- 源：结合页 `02-papercraft/`（`index.html`、`scene.js`、`harness.js`、`assets/lib/*`、`vendor/three.module.js` 与 `three.core.js`）。
- 为什么不能双击 `file://`：`index.html` 使用 import map，把 `three` 和 `papercraft/` 指到相对路径，`scene.js` 以 `type="module"` 加载。这是 ES module 页面，必须由 HTTP(S) 同源提供。
- 运行时代码里**没有**写死 8765。8765 只出现在 `打开说明.txt` 和案例 README 的本地预览命令中。上线后改为子路径 `/effects/papercraft/`，相对 import map 可原样使用，不必改端口。
- 页内已有：方向键走动，点击收平再弹开，拖动环视。提示文案：「方向键走动 · 点击收平再弹开 · 拖动环视。比例人不是某位游客。」画面是卡纸几何：红穹顶、柱廊、红瓦、扇形棕榈、灰石日光岩、左侧撕边海水；棕榈不是写实椰子树，日光岩不是照片贴图。
- 声音：`scene.js` 标注 `SOUND none`，案例证据也写「没有听到纸声」。但官方 `harness.js`（按记录未改）仍导入并使用 `PaperSound`，在 pointerdown / keydown 时 unlock，折起时可能发折纸声。站点**不另配岛上主题音乐**；也不要写成「本页保证无声」。若上线后出现引擎自带折纸声，视为上游 harness 行为。宣传片音轨与此独立，不得自动叠乐。
- 限制：不要把实拍贴进卡片，不要用官方画廊或 Papertrails 示例冒充本场景。

### 6.3 paper-roadbook（纸质路书）— 页内可玩，必须重建后再放到子路径

- 源：结合页里是 Vite 构建产物（`index.html` + `assets/*` + `media/*` + `clouds/*`）；更完整源码在 `cases-delivery/unpacked/02-paper-roadbook/cases/02-paper-roadbook/`（含 `vite.config.js`、`src/`、`package.json`）。
- 主体验是 **`index.html`（交互页）**：可拖动旋转、点开五站、看面板照片与说明。`gallery.html` 是组件预览（斜俯视 / 正侧面 / 正前方），文案里还留着 `?type=yurt`、`season=summer` 等通用模板句。站点主路径只嵌入交互页；组件预览如需提供，放在署名区或 `/effects/paper-roadbook/gallery.html` 的次级链接，不进看法切换。
- 五站：三丘田码头、八卦楼（与风琴博物馆为同一栋）、日光岩、黄荣远堂、观海路岸线。方位真实，距离已压缩，比例不按真实。活物 0，饱满度总评仍是「空」，这是 brief 故意限制，不要补。
- **上线关键约束（比「不要写死 8765/8766」更硬）：**  
  构建产物把脚本、样式、字体写成了站点根绝对路径，例如 `/assets/main-BwI8pG1f.js`、`/assets/main-BbzTsmvY.css`、`url(/assets/playfair-display-….woff2)`；云层贴图也是 `/clouds/cloud_01.png` 这类根路径。站点照片则是相对路径 `media/…`。`vite.config.js` 未设置 `base`（默认 `/`）。  
  因此：**不能把结合页里的 dist 原样放到 `/effects/paper-roadbook/` 就上线**，否则 JS / CSS / 字体 / 云层会去请求 `https://<project>.pages.dev/assets/…` 与 `/clouds/…` 而 404。  
  正确做法：在源项目把 `base` 设为 `/effects/paper-roadbook/`（或最终确定的子路径），重新 `npm run build`，把新的 `dist/` 部署到该子路径。也可以在构建后把根绝对路径改写成相对路径，但必须以构建产物在子路径下全部 200 为验收标准。  
  8766 同样只出现在本地说明里，不在运行时 JS 中。上线说明禁止再写 `python -m http.server 8766`。
- 限制：不要把观海路照片里的红瓦石亭写成郑成功诗屏。面板须保留已有署名（见第 9 节）。

### 6.4 asciianything（字符对照）— 静态画廊 + 下载，不是页内生成器

- 源：结合页 `04-asciianything/gallery.html` 以及对照图、细节裁切。全分辨率输出不在结合页里，而在 `cases-delivery/03-asciianything-full.zip`：
  - `03-sunlight-rock-ascii.png`（4096×3072，约 12.7MB）
  - `08-seaside-ascii.png`（4096×3072，约 12.5MB）
- 工具本身是 CLI（上游 1.3.7），没有交互生成页。本次用默认字号 20，单元格 12×22，网格 342×140，输入输出均为 4096×3072。站点默认只展这次的日光岩（原图 03，Yumeto）与海滨（原图 08，Yumeto）。
- 站内：对照图 + 1:1 细节图，可缩放查看；说明字符是小写英文，颜色跟画面走；**句子来自工具自带夜路英文句库**（证据里可读到 “the traffic moves…” 一类），不是鼓浪屿解说。保留下载入口：至少提供两张全分辨率字符画 PNG；对照图也可下载。
- 性能：结合页里的对照图本身约 4.5MB / 张，不适合原图直接当网页主图。站内展示须另出压缩图（建议最长边不超过 2000px，或 WebP/AVIF），原对照图与 4096 输出仅作下载。这是展示优化，不改变字符画内容。
- 限制：不要做上传生成，不要把上游仓库的夕阳 / 极光演示拿来充数，不要做成视频（工具本次未出视频）。

### 6.5 genart（窗格生成）— 页内可玩

- 源：结合页 `05-genart/index.html`，单文件 Canvas 2D，无 CDN。打开时可带 `?hash=0x…&width=1000&height=1000`。无 hash 时页面会用 `crypto.randomUUID()` 生成并 `history.replaceState` 写入地址栏。
- 页内已有：同一 hash 在同一环境得到同一张图；特征在绘制前由种子决定：`opening`（dome / colonnade / casement / shore）、`ink`（tile / indigo / soot）、`density`、`crown`、`bays`（奇数）。按 `G` 可开关调试面板。这不是照片滤镜，也不是 Camille Roux 的 Impossible Machine。
- 壳层应补一个看得见的「下一格 / 换一幅」控制（现页没有按钮，只靠改 hash 或刷新）。该按钮只是写入新的随机 hash 并重绘，不新增生成算法。
- 可在窗格看法里附带这次实测已跑过的接触表或 2000px 静图（`cases-delivery` 中的 `genart-contact-sheet.png`、`genart-dome-2000.png` 等）作为「这一次留下的几格」，与现场生成并列。不要写成作品市场或上链。
- 限制：可重复性只在「本机、该浏览器、官方 check 所用条件」下验证过。不得写成跨设备像素级一致。

---

## 7. 托管与技术约束

### 7.1 平台

- Cloudflare Pages，生产域名为项目默认的 `*.pages.dev`。不要在本版本申请或宣传自定义域。
- 静态托管为主。不启用 Pages Functions，除非出现本文未覆盖、且静态文件无法完成的需求（当前没有）。
- 现代浏览器：需要 ES modules、Canvas、WebGL（纸艺与路书依赖 three.js r187）。不承诺 IE。iOS Safari / 安卓 Chrome 为必须抽测的目标。

### 7.2 子路径与本地端口

- 五种效果放在 `/effects/<name>/`，由壳层同源 iframe（或等价同源嵌入）加载。
- 禁止在上线后的 README、页面、注释或错误提示里要求用户执行 `python -m http.server 8765` / `8766`，或打开 `http://127.0.0.1:8765/` 一类地址。
- 禁止把 8765、8766、8846 写进站点运行时配置。

### 7.3 路书必须重建

见 6.3。验收时用生产子路径直接打开，Network 面板中 `/assets/*`、`/clouds/*`、字体、`media/*` 不得 404。不要只在 `http://127.0.0.1:8766/` 里验收然后原样上传。

### 7.4 嵌入、性能、卸载

- 推荐同源 iframe：隔离各效果自带的 CSS / 全局键盘 / three.js，避免与壳层互相污染。
- 同时只挂载当前看法。切换时卸载上一个 iframe，释放 GPU。
- 纸艺的 `vendor/three.core.js` 约 1.4MB，路书的 three 与字体也偏大，须按看法懒加载。
- 宣传片约 14.8MB，仅在 Pocket City 看法且用户点击播放后再请求。
- 字符画全分辨率 PNG 不作为页面默认 `<img src>`。
- 为 hashed 静态资源设长缓存，`/` 与壳层 HTML 不长缓存。mp4 依赖 Pages 的 Range 支持即可，不必上 Functions。

### 7.5 壳层与内页的职责

- 壳层负责：看法切换、整页气质、分享 URL、低调的署名 / 下载入口、genart「下一格」、宣传片入口、访问性与减动。
- 内页负责：该效果已有的交互与其内部 UI。不要把 Pocket City / 路书的控制条再做一套「统一后台工具栏」。
- 焦点：切换完成后把键盘焦点交给 iframe（纸艺方向键、路书与微缩的拖拽才能用）。`Escape` 回到看法切换器。焦点在 iframe 内时，不要用方向键抢切看法。数字键 1–5 仅在焦点位于壳层时切换看法。

### 7.6 构建输入（只读源，勿覆盖原件）

从下列位置**复制**到站点仓库，不要改原目录：

- 结合页：`/workspace/artistic-skills-gulangyu-2026-11-24/delivery/gulangyu-five-cases/`
- 路书源与重建：`…/cases-delivery/unpacked/02-paper-roadbook/cases/02-paper-roadbook/`
- 字符画全分辨率：`…/cases-delivery/03-asciianything-full.zip` 内 `out/`
- 许可与证据：`…/cases-delivery/UPSTREAM.md`、`SOURCES.md`、`CASE-EVIDENCE.md`
- Pocket City 许可与说明：`/workspace/pocket-city-gulangyu/LICENSE`、`KIT-SOURCE.md`、`README.md`
- 宣传片：`/workspace/pocket-city-gulangyu-promo/deliverables/gulangyu-pocket-city-25s.mp4`、`poster.png`；署名依据同目录上一级的 `THIRD-PARTY-NOTICES.md`

---

## 8. 许可、署名、地图与照片来源

站内必须能看到这些信息（页脚或「署名与来源」面板，各看法切换后仍可打开）。不得只在仓库里写、站点上省略。

### 8.1 必须出现的署名与免责（全站）

用清楚、克制的中文写明，不要用法律恐吓腔，也不要写「已获无限授权」：

- 本站是鼓浪屿主题的公开演示，不是旅游官方站，不是出行记录。
- 五种效果分别基于下列工具的固定版本，保留原作者版权与许可声明。
- 地图数据 © OpenStreetMap contributors，ODbL。
- Pocket City：April Zhu；绘制组件源于 Tolga Cohce 的 iso-figure。包内 LICENSE 为 MIT，官网写 Free for non-commercial use，表述存在冲突；**本站不宣称无限商业使用权，商用请先向作者确认**。请同时保留指向 https://april-zhu.com/pocketcity 与 https://www.openstreetmap.org/copyright 的链接。
- Papercraft 0.6.0，MIT，Copyright 2026 Shikhar；three.js r187，MIT。
- paper-roadbook 1.0.2，MIT，Copyright 2026 paper-roadbook contributors。
- asciianything 1.3.7，MIT，Copyright 2026 sloemo01；字体 JetBrains Mono，SIL OFL（上游 `assets/OFL.txt`）。站点如分发该字体文件，须附 OFL 文本。
- genart skill 0.3.0，MIT，Copyright 2026 Camille Roux。本系列窗格素描是新写的，不是 Impossible Machine。
- 路书与字符画所用照片来自 Wikimedia Commons，不是本页作者自拍，也不是用户旅行照片。除黄荣远堂原图为 CC0 1.0（作者 H2v5o68z）外，其余为 CC BY-SA 4.0。衍生作品（字符画、路书里压过的 webp、说明文字）按 CC BY-SA 署名并以相同方式共享。即使是 CC0 的那一张，页面仍写上来源。具体作者与文件见 8.3。
- Pocket City 场景是八卦楼 × 鼓新路 200m 裁片，不是整岛复原；高度、树木、人物多为示意。
- 路书是虚拟参观线，方位真实、距离已压缩；活物 0 是故意的。
- 字符画中的英文句子是工具句库里的夜路句子，不是鼓浪屿解说。
- genart 的可重复性不保证跨设备像素级一致。

### 8.2 上游版本（写进 Credits 与开发者包，勿改 commit）

来源：`cases-delivery/UPSTREAM.md`（本环境未再重新克隆核对 LICENSE 原文；Pocket City 已直接阅读包内 LICENSE。若开发时检出上游，以该 commit 的 LICENSE 为准，如有出入在 Credits 更正）。

| 项目 | 仓库 | commit | 许可 |
|---|---|---|---|
| Papercraft 0.6.0 | https://github.com/xikhar/papercraft | `5eea4eb004727f03492cfb40309224e150475002` | MIT，Copyright 2026 Shikhar |
| paper-roadbook 1.0.2 | https://github.com/Aprillllllw/paper-roadbook | `1cfcb86b4ab5f3956118f6d1c661e2c7929d8f09` | MIT，Copyright 2026 paper-roadbook contributors |
| asciianything 1.3.7 | https://github.com/sloemo01/asciianything | `5af894fdff22a1af45a0d264c3d3830513ae1ea5` | MIT；字体 JetBrains Mono，SIL OFL |
| genart 0.3.0 | https://github.com/camilleroux/genart-skill | `36bb7f1f673580c6d6cbb13a80a15062d6c00459` | MIT，Copyright 2026 Camille Roux |

Pocket City 技能在本环境来自公开镜像（见 `KIT-SOURCE.md`）：https://github.com/logbookfordevs/atlas-skills 的 commit `5076e4a993ad8352c02ac6032fa978762918cc80` 路径 `creative-skills/pocket-city/`。本环境未能直接下载官网 `pocket-city.tar.gz`，不能声称字节级等于官网当前包。开发者包须附上这段局限，并建议能访问官网时优先用官方包再核一次。

### 8.3 照片来源表（必须可在站内查到）

来源：`cases-delivery/SOURCES.md`。

| 文件 | 作者 | 许可 | 来源页 |
|---|---|---|---|
| 01-pano-kulangsu.jpg | Sparktour | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:PANO_of_Kulangsu.jpg |
| 02-overview-sanqiutian.jpg | Siyuwj | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Sight_of_Kulangsu_near_Sanqiutian_Ferry_Terminal,_2019-09-26.jpg |
| 03-sunlight-rock-20231022.jpg | Yumeto | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:20231022_Riguang_Yan.jpg |
| 04-view-from-sunlight-rock.jpg | Liuxingy | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:日光岩顶峰和山下的鼓浪屿与思明区.jpg |
| 05-bagua-mansion-entrance.jpg | Siyuwj | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Bagua_Mansion,_Kulangsu,_2019-09-26_01.jpg |
| 06-bagua-mansion-red-brick.jpg | Siyuwj | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Bagua_Mansion,_Kulangsu,_2019-09-26_02.jpg |
| 07-huang-rongyuan-tang.jpg | H2v5o68z | CC0 1.0 | https://commons.wikimedia.org/wiki/File:鼓浪屿黄荣远堂.jpg |
| 08-seaside-20231022.jpg | Yumeto | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:20231022_Seaside_of_Gulangyu.jpg |

字符画看法至少要写 03、08 的作者与许可。路书各站面板已含署名，不得在嵌入时裁掉。本版本不必把 01–08 原图原尺寸放到站点上（`photos-originals.zip` 约 76MB）；署名链到 Commons 源页即可。

### 8.4 宣传片额外署名

若按第 12 节进站，播放器旁或片末说明须重复 Pocket City / OSM / ODbL / 非商用冲突 / 200m 裁片与示意。字体为 Noto CJK（SIL OFL 等，见宣传片 `fonts/LICENSE-NOTO.txt`）。配乐是本次用 `score.mjs` 程序合成的原创轻音乐，无口播、无外部曲目或采样；风琴是音色选择，不是八卦楼现场录音。

---

## 9. 内容诚实约束

站内文案、OG 描述、README、下载页，一律遵守：

- 不写「整岛复原」「数字孪生」「1:1 重建」。
- 不写「可自由商用」「已获官方授权商用」。
- 不把路书当成「我 / 我们走了一趟鼓浪屿」。作者行已有：「根据公开地标和公开照片做的示范，不是一次旅行记录。」
- 不把字符画句库当导游词或岛上铭文。
- 不把庭院音乐会写成「今天正在发生的活动」；它是有来源的历史事件示意。
- 不把 genart 的 check 通过写成「任何设备打开都是同一像素」。
- 不把组件预览、官方示例、上游演示图当作本次鼓浪屿成果。
- 不把结合页里尚未在浏览器里视觉验收的历史备注，改写成「本站已官方视觉认证」。上线前由开发按各效果已有交互做一遍浏览器验收。

---

## 10. 开发者包

### 10.1 目标

让开发者把五个技能装到自己的 agent 上，并能找到鼓浪屿示例与许可。先做**通用技能包 + 说明**，不宣称已完成各平台官方插件。

### 10.2 建议结构

```
skills/
  README.md                  # 五个技能一览、版本钉死、与站点的关系
  INSTALL.md                 # 通用安装说明（见 10.4）
  NOTICES.md                 # 许可冲突、OSM、Commons、OFL
  pocket-city/               # 可注册的技能目录（含 SKILL.md、LICENSE、SOURCE 说明）
  papercraft/
  paper-roadbook/
  asciianything/
  genart/
examples/gulangyu/
  README.md                  # 这些是示例场景，不是技能安装入口
  01-pocket-city/
  02-papercraft/
  03-paper-roadbook/         # 宜放源项目，而不是未改 base 的根路径 dist
  04-asciianything/
  05-genart/
```

zip 与仓库中的 `skills/` 应对齐。示例可以打进同一个 zip 的 `examples/`，或在说明里指向仓库路径；不要只给站点 URL 当唯一示例源。

**重要事实：** `cases-delivery` 解压包是实测证据与运行页，**几乎不含**上游 `SKILL.md` / `LICENSE` / `OFL.txt`。本环境里较完整的 Pocket City 技能目录在 `/home/box/sand-data/workflows/pocket-city/`（含 `SKILL.md`、`LICENSE`、`SOURCE.md`）。其余四个须按 UPSTREAM.md 的 commit **从上游仓库检出**再纳入，不要把案例页假装成官方 skill 包。纳入时保留上游文件，把鼓浪屿场景放进 `examples/`，不要覆盖上游 `SKILL.md`。

### 10.3 zip 内容清单（最低）

- 五个可安装技能目录（各含 `SKILL.md` 与上游要求的资源）。
- `INSTALL.md`、`NOTICES.md`、上游 LICENSE / OFL 全文。
- Pocket City 的许可冲突与镜像来源说明（不得删 `KIT-SOURCE` / `SOURCE` 类文件）。
- 鼓浪屿示例或指向示例的说明。
- 不要包含：`node_modules`、宣传片 mp4 与 63MB 源码包、`photos-originals.zip`、中间渲染帧、站点壳层源码。

### 10.4 安装说明必须覆盖的 agent 类型

用「拷贝技能文件夹」的通用方法，并写明「以各工具当前官方文档为准，路径可能变化」：

- **Claude（Claude Code / 兼容 Claude skills 的环境）：** 将每个技能文件夹放到项目或用户的 skills 目录（常见为 `.claude/skills/` 或文档所指位置），保证文件夹内有 `SKILL.md`。
- **Cursor：** 放到项目 `.cursor/skills/` 或当时文档所指的用户技能目录，同样以 `SKILL.md` 为入口。
- **Antigravity：** 按该产品当时的技能 / workflow 安装方式，把同一组文件夹放进其技能目录；不要臆造官方市场 ID 或一键商店链接。
- 可加一小节「其他兼容 agent」：只要该工具读取带 frontmatter 的 `SKILL.md` 目录，即可按同样方式拷贝。

说明里要写：安装 ≠ 授权新的发布；使用 Pocket City 须保留署名并自行判断商用风险；asciianything 依赖 Node 与（视频流程所需的）ffmpeg，本包不内置这些运行时。

不得出现：「已在官方插件市场发布」「一键官方安装已完成」「三家平台均已认证」等表述。

---

## 11. 宣传片是否进站

### 11.1 文件已确认存在

| 文件 | 实测 |
|---|---|
| `/workspace/pocket-city-gulangyu-promo/deliverables/gulangyu-pocket-city-25s.mp4` | 存在。1920×1080，25.000 秒，30 fps，750 帧，H.264 + AAC，14,862,824 字节 |
| `/workspace/pocket-city-gulangyu-promo/deliverables/poster.png` | 存在。1920×1080，RGBA，681,719 字节，即批准的开头风格帧 |

结构（来自宣传片说明）：整体环绕 → 推近八卦楼 → 红穹顶近观 → 同机位梅雨 / 晴秋 → 拉远全景落版。不是五种效果的预告片。配乐为程序合成原创轻音乐。许可边界与 Pocket City 相同。

### 11.2 决定（默认，可在确认时推翻）

**建议进站，但只作为 Pocket City 看法里的可选短片，必须用户点击后播放；不要作为全站首页自动播放主视觉，不要静音循环当背景。**

理由：

1. 它把微缩城市的材质和运镜说清楚，对只想先看 25 秒的读者有用，也与该看法同源。
2. 它只代表一种看法。若在首页自动播放，会把整站气质锁死在等距微缩，和「一座岛、五种看法」冲突。
3. 成片约 14.8MB 且含音轨；自动播放对移动流量、减动用户和公共场所不友好。
4. 交互 HTML 仍是该看法的主体验，短片不能代替页内可玩。

放置：在「微缩城市」看法中，壳层提供一处不抢画布的「25 秒短片」入口（例如署名旁的文字按钮，或可收起的底边）。默认展示 `poster.png`；点击后再加载 mp4。播放器显示控件，不默认静音循环。旁边保留 8.4 的署名。尊重 `prefers-reduced-motion`：减动用户仍可点播，但不自动展开播放器。

不把 `gulangyu-pocket-city-source.zip` 放到站点下载区。

本站是免费公开演示，不是商业投放。宣传片与交互页承受同一许可冲突：公开托管须带署名，不宣称已获商用授权。

---

## 12. 成功标准

上线可以视为完成，仅当下列全部成立：

1. 打开 `https://<project>.pages.dev/`（实际默认域）即见一座岛，默认是 Pocket City 看法，而不是五张卡片目录。
2. 五种看法均可在页内切换；每次切换整页气质明显变化（见 design.md 的可分辨标准）；URL 带 `?way=`，刷新不丢当前看法。
3. Pocket City、Papercraft、paper-roadbook、genart 在 Pages 同源 HTTPS 下可交互，无需本地服务器，页面与文档都不出现 8765 / 8766 / 8846。
4. 路书子路径下的脚本、样式、字体、云层、站点照片全部成功加载；可旋转并打开站点面板。
5. 纸艺可用方向键走动、点击收平再弹开（桌面）；不在 `file://` 下作为上线验收。
6. 字符画看法展示日光岩与海滨对照 / 细节，有来源与句库说明，可下载两张 4096×3072 字符画。
7. genart 可出图，改 hash 或点「下一格」会换一幅；同一 hash 在同一浏览器刷新保持稳定。
8. 署名与免责可被找到，且包含第 8 节所列要点。
9. 开发者包 zip 可从站点下载，结构符合第 10 节；`INSTALL.md` 覆盖 Claude、Cursor、Antigravity，且不声称官方插件已完成。
10. 宣传片仅在 Pocket City 看法中点击播放，首页不自动出声。
11. 手机与桌面均可完成切换与基本观看；减动设置下无强制大动画、无自动播放音视频。
12. 公开仓库 README 把交付 A / B 分开说明。

---

## 13. 明确不做的事（给开发的拒绝清单）

- 不要做自定义域、后台 CMS、用户登录、评论、统计像素不是本版本范围（若加隐私友好的匿名统计，须另请确认；默认不加）。
- 不要为 asciianything 做浏览器生成器或 Cloudflare Worker 版 CLI。
- 不要把路书 `gallery.html` 当主看法。
- 不要为了饱满给路书加活物。
- 不要把五种 WebGL 场景熔成一个模型，或承诺「无缝变形到像素级」。
- 不要用通用仪表盘、卡片瀑布、作品集模板来做首页。
- 不要删除或改写内页已有的许可注释、研究笔记、照片署名。
- 不要在开发者包里宣称官方商店上架。
- 不要覆盖五个实测项目的原目录。

---

## 14. 已定默认（无需再问，除非要推翻）

| 项 | 默认 | 理由 |
|---|---|---|
| 默认看法 | Pocket City（`?way=city`） | 它是五者中最像「一座岛」的身体：等距地块、可走动的街区。其他看法是换一种观看，而不是再造一座不存在的第六种岛。 |
| URL | `?way=city\|paper\|roadbook\|ascii\|lattice` | 静态托管友好，不必做 SPA 全量 fallback；不要用会与 genart 的 `#` 或历史习惯冲突的纯 hash 作为唯一来源。 |
| 嵌入 | 同源 iframe + 切换时卸载 | 隔离样式与键盘，释放 GPU。 |
| 路书主页 | 只用交互 `index.html` | `gallery.html` 是组件预览。 |
| Functions | 本版本不用 | 静态与构建期处理已够。 |
| 宣传片 | 进站，仅 Pocket City，点击播放 | 见第 11 节。 |
| 仓库名 | `gulangyu-five-ways` | 点题「五种看法」；账号 / 组织由 monga哥指定后再建（本文不建库）。 |
| 站点显示名 | 鼓浪屿 · 五种看法 | 短、可做页题与 OG 标题。副题可用「一座岛，五种看的方式」。 |
| 第三方统计 | 不加 | 演示站不必在未确认前埋点。 |
| 组件预览 | 不进主切换，可在路书署名区给次级链接 | 避免误当成游线。 |

---

## 15. 开放问题

只有一项需要 monga哥补决，其余已给默认：

1. **公开仓库挂在哪个 Git 账号或组织下？** 文档按仓库名 `gulangyu-five-ways` 来写，但没有账号就不能真正创建与设置 Pages。确认文档后，把账号或组织名交给开发即可。

若要推翻第 14 节任一默认（例如宣传片完全不上线、默认看法改成纸艺），在确认时写明即可。不推翻则按默认执行。
