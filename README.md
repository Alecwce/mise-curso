# 🚀 Dev Env Pro - Guías Prácticas de Entorno de Desarrollo (100% Gratis)

> **Plataforma interactiva para dominar `mise-en-place`, `Zsh`, `Starship`, `Neovim`, `Docker` y `MCPs + Agent Skills`.**

- 🌐 **Sitio Desplegado en Vivo en Cloudflare Pages**: [https://mise-curso.pages.dev](https://mise-curso.pages.dev)
- 📖 **Guía Oficial Mise**: [https://mise-curso.pages.dev/guias/mise/01-bienvenida](https://mise-curso.pages.dev/guias/mise/01-bienvenida)

[![Astro](https://img.shields.io/badge/Astro-7.2-BC52EE?style=flat-square&logo=astro)](https://astro.build)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Live-F38020?style=flat-square&logo=cloudflare)](https://mise-curso.pages.dev)
[![Biome](https://img.shields.io/badge/Biome-2.5-60A5FA?style=flat-square&logo=biome)](https://biomejs.dev)
[![pnpm](https://img.shields.io/badge/pnpm-11.2-F69220?style=flat-square&logo=pnpm)](https://pnpm.io)
[![Security](https://img.shields.io/badge/Security-Audit_Passed-A3E635?style=flat-square&logo=cloudflare)](SECURITY_AUDIT.md)
[![CI](https://img.shields.io/github/actions/workflow/status/Alecwce/mise-curso/ci.yml?branch=main&style=flat-square&logo=github-actions&logoColor=white&label=CI)](https://github.com/Alecwce/mise-curso/actions/workflows/ci.yml)

---

## ⚡ ¿Qué es Dev Env Pro?

**Dev Env Pro** es un hub de aprendizaje libre con 6 guías completas y 41 lecciones interactivas para llevar tu terminal y flujo de trabajo al nivel de un desarrollador senior.

- 100% Gratuito y de código abierto.
- Sin registros ni tarjetas de crédito.
- Apoyo voluntario opcional vía Yape (Alex Lazo).

---

## 🔒 Arquitectura & Seguridad Pre-Deploy

- **Sitio Estático Puro**: Construido con salida estática en Astro (`output: 'static'`). Cero endpoints de API o bases de datos dinámicas vulnerables.
- **QR Yape Estático Protegido**: Renderizado directamente desde `/public/yape-qr.png`. No existen parámetros URL (`?yape=`) o endpoints backend manipulables.
- **Headers de Seguridad**: CSP estricto configurado en `public/_headers` (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## 💻 Guías Disponibles

1. **Guía Mise - Adiós nvm, pyenv y rbenv** (8 Módulos): Gestión multiversión políglota con un solo binario en Rust.
2. **Guía Zsh + Oh My Zsh!** (6 Módulos): Terminal con esteroides, autocompletado y plugins.
3. **Guía Starship + Nerd Fonts** (6 Módulos): Prompt minimalista ultrarrápido en Rust con íconos vectoriales.
4. **Guía Dotfiles + Neovim** (7 Módulos): Setup reproducible con Neovim, LazyVim, GNU Stow y Lazygit.
5. **Guía Docker para Devs** (7 Módulos): Entornos reproducibles sin dolor con Docker y Compose.
6. **Guía MCPs + Agent Skills** (7 Módulos): Conexión de LLMs (Claude) con herramientas locales usando Model Context Protocol.

---

## 🛠️ Comandos de Desarrollo (`pnpm` / `mise`)

```bash
# Servidor local de desarrollo en http://localhost:4321
pnpm run dev

# Linter y chequeo estático
pnpm run lint
pnpm run check

# Pruebas unitarias
pnpm run test

# Build de producción para Cloudflare Pages
pnpm run build

# Despliegue manual a Cloudflare Pages
pnpm dlx wrangler pages deploy dist --project-name mise-curso --branch main
```

---

## 🌐 Licencia

- **Licencia**: MIT
- **Autor / Titular**: Alex Lazo (@Alecwce) — Dev Env Pro
- **URL Oficial**: [https://mise-curso.pages.dev](https://mise-curso.pages.dev)
