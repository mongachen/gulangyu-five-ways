---
name: pocket-city
description: 当用户想把真实地点、街道、社区或地标周边做成可旋转的手绘等距微缩城市（Pocket City）时使用；根据 OpenStreetMap 和资料研究生成交互 HTML。
---
# Pocket City

Build hand-drawn interactive isometric miniatures of real places with April Zhu's bundled kit.

Before use, read `SOURCE.md` and `UPSTREAM_SKILL.md` in full, then the guides referenced there. All upstream SKILL_DIR paths refer to this folder. Preserve LICENSE and OpenStreetMap attribution. The website states non-commercial use while the bundled license states MIT; do not assert unrestricted commercial rights.

Use Python with Shapely. The prepared environment on this computer is `/workspace/pocket-city-runtime/.venv/bin/python`; verify it before use. Node 18+ is required for relevant JavaScript tooling. Keep project outputs outside the skill folder. Default plot size is 200 m. Separate map measurements, sourced research and illustrative details; never invent geographic or architectural facts.

## Grok Bot environment adaptation

Do not run upstream `render.mjs` from Shell: it launches and controls Chrome. Load `box-desktop` and delegate all browser preview, interaction and screenshots through the sanctioned computerUse flow. If that cannot be done, clearly state visual verification is incomplete. Use permitted connectors/web tools for research and respect blocks. Local build success does not establish map-network availability or visual quality.

Follow the full upstream pipeline and quality checklist. Deliver the requested self-contained HTML with sources, attribution and any unverified steps. Installation alone does not authorize a new city project or publication.
