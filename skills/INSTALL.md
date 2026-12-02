# 安装

把五个技能文件夹拷进你自己的 agent。以各工具当时的官方文档为准，路径以后可能变化。

本说明不提供官方市场 ID，也不提供一键商店链接。没有在 Claude、Cursor 或 Antigravity 的插件市场上架。

## 准备

1. 使用仓库里的 `skills/`，或下载站点上的 `gulangyu-five-skills.zip`。
2. 五个文件夹是 `pocket-city`、`papercraft`、`paper-roadbook`、`asciianything`、`genart`。每个里面都有 `SKILL.md`。
3. 鼓浪屿场景在仓库 `examples/gulangyu/`。那是示例，不是安装入口。

`asciianything` 的上游 1.3.7 仓库本身没有 `SKILL.md`。这里的 `SKILL.md` 只是安装入口，不改 `src/`。上游演示短片没有打进这个副本，渲染器、字体、句库和许可证在。

## Claude

Claude Code，以及兼容 Claude skills 的环境：把每个技能文件夹放到项目或用户的 skills 目录。常见位置是 `.claude/skills/`，或文档当时写的位置。文件夹内要有 `SKILL.md`。

## Cursor

放到项目 `.cursor/skills/`，或当时文档所指的用户技能目录。同样以 `SKILL.md` 为入口。

## Antigravity

按该产品当时的技能或 workflow 安装方式，把同一组文件夹放进它的技能目录。

## 其他兼容 agent

只要该工具读取带 frontmatter 的 `SKILL.md` 目录，就按同样方式拷贝。

## 安装之后

- 安装不等于获得新的发布授权。
- Pocket City 必须保留 April Zhu 与 OpenStreetMap / ODbL 署名。包内许可证是 MIT，官网写 Free for non-commercial use，两处有冲突。商用风险由使用者自行判断。能访问官网时，优先用官方包装再核一次。见 `NOTICES.md`。
- asciianything 依赖本机 Node。视频流程还需要 ffmpeg。本包不内置这些运行时。
- Papercraft 的测量脚本需要 Python 3。paper-roadbook 需要 Node 20.19+ 或 22.12+、Python 3.9+；处理视频时需要 ffmpeg。
