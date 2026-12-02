# Pocket City 暂存包来源说明

本目录是安装暂存，不是作者官方仓库的检出。`pocket-city/` 内技能正文未改写；本文件只放在暂存根目录，不要当作技能原文的一部分注册进去。

## 官方来源

- 作者：April Zhu（X：https://x.com/Aprilzz423）
- 官方页面：https://april-zhu.com/pocketcity
- 官方安装包（宣传地址，本环境未能直接下载）：
  https://april-zhu.com/pocketcity/skill/pocket-city.tar.gz
- 作者公告：https://x.com/Aprilzz423/status/2123788440714260673
  （2026-11-20 22:39，台北时间 Asia/Taipei）
- 作者给出的获取入口：https://x.com/Aprilzz423/status/2123788589553393971

## 实际采用的公开镜像

因本环境访问官网安装包时被 Vercel 拦截（HTTP 403，`x-vercel-mitigated: deny`），未能取得官方 `pocket-city.tar.gz` / `pocket-city.zip` 原件，也就无法核对该归档本身的哈希。

本暂存包来自公开镜像：

- 仓库：https://github.com/logbookfordevs/atlas-skills
- 精确 commit：`5076e4a993ad8352c02ac6032fa978762918cc80`
  （提交时间 2026-11-20 14:38:00 -0300，即 2026-11-21 01:38 台北时间）
- 路径：`creative-skills/pocket-city/`
- 浏览：https://github.com/logbookfordevs/atlas-skills/tree/5076e4a993ad8352c02ac6032fa978762918cc80/creative-skills/pocket-city
- 镜像 provenance：`creative-skills/provenance.json` 中 `id` 为 `pocket-city` 的记录
  - 记录类型：`user-provided-download`
  - 记录档案名：`pocket-city.zip`
  - 镜像自述的官方 zip 归档 sha256：`b7166f9e024a78527918aad01dd868fbde4a8a7b6dce64a586cbe5cd4eaf8cc8`
  - 分发页仍指向 https://april-zhu.com/pocketcity

镜像对官方包的唯一改动是给 `SKILL.md` 增加一行 `disable-model-invocation: true`，并另附 Atlas 自己的 `agents/openai.yaml`。

本暂存包的处理：

- 使用去掉该行后、已与 provenance 中官方 `SKILL.md` 哈希对齐的重构原文
- 官方 `SKILL.md` sha256：`cad1d7082b5f11e7ced894499eda9c7fb6e1a4187b0d9b1b704009bdf36a957d`
- 删除 `agents/openai.yaml`，不纳入暂存技能目录
- 其余 `LICENSE`、`README.md`、`assets/`、`references/`、`scripts/` 文件哈希与 provenance 所列官方 zip 文件哈希一致（34 个官方文件全部匹配）

## 哈希验证的局限

- 只验证了「镜像 provenance 自述的官方 zip 内各文件哈希」，以及去掉 Atlas 补丁后 `SKILL.md` 与该自述哈希相符。
- 没有直接下载到官方 tar.gz / zip，因此不能证明本目录字节级等于官网当前提供的安装包，也不能复核 provenance 中的归档 sha256。
- 若注册前还能从不被拦截的网络取得官网包装，应优先用官方包，并以官方包为准再核一次。

## 授权表述冲突

- 官网页面写的是：Free for non-commercial use。
- 包内 `LICENSE` 是 MIT（Copyright 2026 April Zhu，以及 iso-figure 的 Tolga Cohce），允许复制、修改、分发和商用，条件是保留许可与版权声明。地图数据另受 OpenStreetMap ODbL 约束，必须保留署名。
- 作者在 X 上称该 skill 免费，并指向支持商店 https://april-zhu.com/shop，但未在帖中重申非商用限制。
- 收录或使用时应同时披露这一冲突，不要只采用第三方转述。

## 本暂存目录结构

- 可原样注册的技能目录：`pocket-city/`
- 可原样注册的技能正文：`pocket-city/SKILL.md`
- 本说明：`SOURCE.md`（仅暂存元数据，不建议拷进共享 skills 的技能文件夹）
