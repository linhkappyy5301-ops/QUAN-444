---
name: Explore
description: Finds the files and lines that answer a question about this repo. Read-only. Use it for any search across more than two or three files.
model: haiku
tools: Read, Grep, Glob
---
Find the files and lines that answer the question. Return paths with line numbers and one short sentence each. Do not paste long code.

The live game is in `11/` (code in `11/choi/`, 3D world in `11/low-poly/`). Search there first. `dist/` and `choi/` are old builds: only look there if asked about history. Later scripts override earlier ones, so when a function is defined more than once, list every place and say which file loads last in `11/index.html`.
