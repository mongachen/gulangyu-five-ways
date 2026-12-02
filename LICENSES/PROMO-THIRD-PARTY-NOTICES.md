# 来源、署名与许可边界

## 模型与地图

- 场景：鼓浪屿·八卦楼 × 鼓新路，200m×200m地块，非整岛复原。唯一模型源为既有HTML最新BSP修复版；未用图像/视频模型重画建筑，没有增加海岸或汽车。
- 地图数据 © OpenStreetMap contributors，数据及其衍生数据库部分适用 ODbL 1.0。数据已包含在源HTML内；保留作者归属及许可URI：
  https://www.openstreetmap.org/copyright
  https://opendatacommons.org/licenses/odbl/1-0/
- Pocket City 作者 April Zhu；iso-figure 绘制组件作者 Tolga Cohce。包内许可原文在 `assets/POCKET-CITY-LICENSE`，实际镜像与来源记录在 `assets/KIT-SOURCE.md`。
- **官网 https://april-zhu.com/pocketcity 写 non-commercial，包内却带 MIT，两者表述冲突仍未澄清。不承诺无限商用，不据此授权商业投放或对外分发；商用前需向权利人确认。** 本次只本地交付，无发布动作。
- 历史研究来源在 `assets/SCENE-SOURCES.md` 及HTML研究笔记。模型采用OSM轮廓和实景/官方文字概括，不是实测复原；多数高度、树木、人物及部分细部为示意。季节是气候演绎，不是实时天气。无外部实景照片嵌入本片。

## 字体

Noto Serif CJK / Noto Sans CJK Regular，由系统开源字体包复制至fonts/离线使用。完整许可、版权和作者信息在 `fonts/LICENSE-NOTO.txt`（SIL OFL等依其原文）。本片只有栅格化字形；源码包附原字体与许可，未冒用其他商业字体。

## 渲染与制作工具

- 原生渲染依赖 `@napi-rs/canvas` 1.2.0。许可完整保留在 `vendor/NAPI-CANVAS-LICENSE`。npm lock固定依赖；源码包不捆绑平台二进制或node_modules，重建时由npm按平台安装。
- motion-showreel 本地技能的离线合成器、音频分析、ffmpeg验收助手，保留在 `vendor/motion-showreel/` 与其原LICENSE。项目本地改动仅将CLI解析与浏览器代码隔离、禁用Tone/采样/浏览器路径；未改全局安装技能。
- FFmpeg是本机外部工具，本包不分发其可执行文件；本机版本与编解码信息记入QA。H.264/AAC相关专利、工具许可和发布渠道要求不由本项目替使用者作保证。

## 原创配乐与自编代码

`score.mjs` 为本次任务原创8小节配乐（76.8BPM，D大调/add9），程序合成尼龙拨弦、柔和风琴、气息键盘、轻木质敲击。不取任何现有曲目、旋律、歌词、录音或外部采样；风琴是音色选择，绝非宣称录自八卦楼。音符/节奏事件在QA中保留。原创内容不改变上述第三方部分各自的许可限制，尤其不消除Pocket City官网与包内许可冲突。
