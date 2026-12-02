# 鼓浪屿 · 五种看法

一座岛，五种看的方式。这个仓库里有两件分开的东西。

## 交付 A · 网站

给观众在浏览器里看和操作。打开站点就是鼓浪屿，默认是微缩城市。五种看法用 `?way=` 切换：`city`、`paper`、`roadbook`、`ascii`、`lattice`。

- 入口：`site/index.html`
- 五种效果：`site/effects/`
- 署名：`site/credits/`
- 下载：`site/downloads/`
- Cloudflare Pages 只发布 `site/`（或它的构建输出）。不要把 `skills/` 设成 Pages 根目录。

产品与视觉以 `docs/PRD.md`、`docs/design.md` 为准。

## 交付 B · 开发者技能

给别人装到自己的 agent 上，用来做同类作品。这不是网站壳。

- 入口：`skills/README.md`
- 安装：`skills/INSTALL.md`（Claude、Cursor、Antigravity，以及别的能读 `SKILL.md` 的 agent）
- 许可冲突与地图、照片：`skills/NOTICES.md`
- 鼓浪屿示例：`examples/gulangyu/`（示例，不是安装入口）
- 同一份技能包也可以从网站的 `site/downloads/gulangyu-five-skills.zip` 下载

没有在 Claude、Cursor 或 Antigravity 的官方插件市场上架。

## 许可

汇总在 `LICENSES/`。Pocket City 包内许可证是 MIT，官网写 Free for non-commercial use，两处有冲突。本仓库不宣称无限商用。地图 © OpenStreetMap contributors，ODbL。

## 发布到 Cloudflare Pages

需要 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`。构建命令留空，输出目录是 `site`。

```bash
npx wrangler pages project create gulangyu-five-ways --production-branch main
npx wrangler pages deploy site --project-name gulangyu-five-ways
```

项目名用 `gulangyu-five-ways`，域名用 Pages 默认的 `*.pages.dev`。不要改成自定义域名。本版本不使用 Pages Functions。
