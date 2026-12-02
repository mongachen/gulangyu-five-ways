---
name: asciianything
description: >-
  Turn a photo, a video, or a folder of frames into a mosaic of coloured lowercase
  prose with the asciianything CLI, version 1.3.7 by sloemo01. Use when someone
  asks for this tool, for ASCII prose, or for a coloured letter picture that is
  not a brightness ramp. The tool is a Node CLI. It does not run inside a web page.
license: MIT
metadata:
  author: sloemo01
  version: "1.3.7"
  upstream: https://github.com/sloemo01/asciianything
  commit: 5af894fdff22a1af45a0d264c3d3830513ae1ea5
---

# asciianything

Upstream 1.3.7 does not ship a `SKILL.md`. This file is only the install entry so an agent can find the CLI. It does not change `src/`.

From this directory, run `node src/cli.js --help`. Node 18 or newer is required. Video also needs ffmpeg on the machine. This folder does not include those runtimes.

The letters come from the tool's own sentence banks (`assets/prose.json` and the prose text files). They are not captions for a place. Do not present them as local commentary.

The font is JetBrains Mono. `assets/OFL.txt` is the SIL Open Font License.

Upstream demo clips (`assets/*.mp4`) are not in this copy. The renderer, font, prose, license, and stills that the README points at as examples are. The clips remain at commit `5af894fdff22a1af45a0d264c3d3830513ae1ea5`.
