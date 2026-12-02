# 鼓浪屿示例

这些是这次实测的场景，不是技能安装入口。安装技能请看仓库 `skills/INSTALL.md`。

可玩的页面在同一仓库的 `site/effects/`。这里保留生成这些页面时用的场景文件，方便对照。

- `01-pocket-city/`：八卦楼 × 鼓新路 200×200 米，中心 24.44995°N、118.06365°E。不是整岛。树和高大多是示意，场景里没有车。
- `02-papercraft/`：鼓浪屿纸艺 `scene.js`。可运行的页面连同 three.js 在 `site/effects/papercraft/`。
- `03-paper-roadbook/`：路书源项目。`vite.config.js` 的 `base` 已是 `/effects/paper-roadbook/`，云层和站点照片也走这个子路径。这不是未改 base 的根路径构建结果。
- `04-asciianything/`：说明这次的日光岩 / 海滨输出放在哪里。工具是 CLI，不是网页生成器。
- `05-genart/`：这次的窗格素描。同一浏览器里同一 hash 稳定，不保证换设备后像素相同。不是 Impossible Machine。

照片来自 Wikimedia Commons，不是自拍。见 `LICENSES/PHOTOS.md`。
