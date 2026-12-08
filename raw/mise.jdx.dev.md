Title: Home | mise-en-place

URL Source: https://mise.jdx.dev/

Published Time: Sat, 08 Aug 2026 02:08:44 GMT

Markdown Content:
[Skip to content](https://mise.jdx.dev/#VPContent)

![Image 1](https://mise.jdx.dev/logo-light.svg)![Image 2](https://mise.jdx.dev/logo-dark.svg)mise-en-place

## Your dev environment, prepped and ready

One tool that manages dev tools, env vars, and tasks per project.

Dev tools, env vars, and tasks in one CLI

**~/projects/orders · zsh**

$ mise use node@24 python@3.13

mise node@24.18.0 ✓ installed

mise python@3.13.14 ✓ installed

mise ./mise.toml tools: node@24.18.0, python@3.13.14

$ node --version

v24.18.0

$ mise run build

[build] $ tsc

The pantry · 1000+ tools, one config file

[Chef's Special ## aube: a fast Node.js package manager. From the author of mise. aube works with your existing lockfile — no migration needed.](https://aube.jdx.dev/)

The Recipe

## Get set up in four steps.

01 Install mise 02 Add and install tools 03 Load env vars 04 Define tasks

$ curl https://mise.run | sh

$ mise --version

2026.7.0 linux-x64

$ mise use node@24 python@3.13

mise node@24.18.0 ✓ installed

mise python@3.13.14 ✓ installed

mise ./mise.toml tools: node@24.18.0, python@3.13.14

$ cat .env.local

DATABASE_URL=postgres://localhost/orders

$ mise env -s bash

export DATABASE_URL='postgres://localhost/orders'

$ mise run test

[test] $ pytest

42 passed in 1.02s

Ready When You Are

## _Allez,_ prep your station.

`curl https://mise.run | sh`
