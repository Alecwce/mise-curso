export const SITE_METADATA = {
  title: 'Dev Env Pro - Guías Prácticas de Terminal en Español',
  description:
    'Guías interactivas en español para devs: mise, Zsh, Oh My Zsh, Starship, Neovim, Dotfiles, Docker y MCPs. Aprende sin dolor como un senior.',
  author: 'Alexander L.**',
  siteUrl: 'https://mise-curso.pages.dev',
};

export const YAPE_NAME = 'Alexander L.**';
export const SUPPORT_OPTIONS = [1, 5, 9.99];

export interface CourseItem {
  slug: string;
  title: string;
  desc: string;
  icon: string;
  status: 'disponible' | 'en-progreso' | 'proximamente';
  price?: string;
  modules?: number;
  seoTitle: string;
  seoDesc: string;
}

export const COURSES: CourseItem[] = [
  {
    slug: 'mise',
    title: 'Guía Mise - Adiós nvm, pyenv y rbenv',
    desc: 'Gestiona Node, Python, Go, Rust y variables de entorno con un solo binario escrito en Rust.',
    icon: 'Terminal',
    status: 'disponible',
    price: 'GRATIS',
    modules: 13,
    seoTitle: 'Guía Mise en Español - Adiós nvm, pyenv y rbenv | Dev Env Pro',
    seoDesc:
      'Aprende mise-en-place en español: gestiona Node, Python, Go, Rust con un solo binario en Rust. Reemplaza nvm, pyenv, rbenv. 13 módulos gratis.',
  },
  {
    slug: 'zsh-ohmyzsh',
    title: 'Guía Zsh + Oh My Zsh! - Terminal Pro',
    desc: 'De bash aburrido a terminal con esteroides: temas, plugins, alias y autocompletado.',
    icon: 'Zap',
    status: 'disponible',
    price: 'GRATIS',
    modules: 6,
    seoTitle: 'Guía Zsh + Oh My Zsh en Español - Terminal Productiva',
    seoDesc:
      'Configura Zsh + Oh My Zsh desde cero en Linux, macOS y WSL: plugins esenciales, temas, autosuggestions y alias. Deja bash atrás.',
  },
  {
    slug: 'starship-nerdfonts',
    title: 'Guía Starship + Nerd Fonts - Prompt Pro',
    desc: 'Prompt minimalista, ultrarrápido y personalizable en Rust para cualquier shell con Nerd Fonts.',
    icon: 'Sparkles',
    status: 'disponible',
    price: 'GRATIS',
    modules: 6,
    seoTitle: 'Guía Starship + Nerd Fonts - Prompt Ultrarrápido en Rust',
    seoDesc:
      'Personaliza tu prompt con Starship y Nerd Fonts en VS Code, Warp y WezTerm. Indicadores dinámicos de Git, Node y Python sin lag.',
  },
  {
    slug: 'dotfiles-nvim',
    title: 'Guía Dotfiles + Neovim - Setup Pro',
    desc: 'De dotfiles desordenados a setup reproducible con Neovim 0.10+, LazyVim, GNU Stow y Lazygit.',
    icon: 'Wrench',
    status: 'disponible',
    price: 'GRATIS',
    modules: 7,
    seoTitle: 'Guía Dotfiles + Neovim en Español - Setup Reproducible',
    seoDesc:
      'Construye dotfiles reproducibles con GNU Stow, Neovim 0.10+, LazyVim, Treesitter, LSP y Lazygit para clonar tu entorno en minutos.',
  },
  {
    slug: 'docker-dev',
    title: 'Guía Docker para Devs sin Sufrir',
    desc: 'De "en mi máquina sí funciona" a entornos reproducibles con Docker Engine y Docker Compose.',
    icon: 'FolderKey',
    status: 'disponible',
    price: 'GRATIS',
    modules: 7,
    seoTitle: 'Guía Docker para Devs en Español - Contenedores y Compose',
    seoDesc:
      'Aprende Docker para desarrollo local: Multi-stage builds, Docker Compose, volúmenes, redes y plantillas listas para Node, Python y Bun.',
  },
  {
    slug: 'mcp-skills',
    title: 'Guía MCPs + Agent Skills - IA Avanzada',
    desc: 'Conecta LLMs (Claude) con herramientas locales usando Model Context Protocol y Agent Skills de Anthropic.',
    icon: 'ShieldCheck',
    status: 'disponible',
    price: 'GRATIS',
    seoTitle: 'Guía MCPs + Agent Skills de Anthropic en Español',
    seoDesc:
      'Crea Servidores MCP en TypeScript y Agent Skills reutilizables para Claude Code y Claude Desktop. Extiende la Inteligencia Artificial.',
  },
  {
    slug: 'git-lazygit',
    title: 'Guía Git Pro + Lazygit - Control de Versiones',
    desc: 'Domina el modelo mental de Git (objetos, refs, worktrees) y multiplica tu velocidad con Lazygit.',
    icon: 'GitBranch',
    status: 'disponible',
    price: 'GRATIS',
    modules: 2,
    seoTitle:
      'Guía Git Pro + Lazygit en Español - Modelo Mental y Productividad',
    seoDesc:
      'Aprende Git a fondo: blobs, trees, commits, worktrees, y acelera tu flujo con Lazygit (hunk staging, rebase interactivo y bisect).',
  },
  {
    slug: 'cli-rust',
    title: 'Guía CLI Moderna Rust - Terminal Ninja',
    desc: 'Reemplaza comandos clásicos lentos con utilidades en Rust y Go: fzf, ripgrep, fd, jq, bat y eza gestionadas con mise.',
    icon: 'Terminal',
    status: 'disponible',
    price: 'GRATIS',
    modules: 6,
    seoTitle:
      'Guía CLI Moderna Rust en Español - fzf, ripgrep, fd, bat, eza & jq',
    seoDesc:
      'Aprende las alternativas modernas en Rust a grep, find, cat y ls: fzf, ripgrep, fd, bat, eza y jq con inyección directa en PATH vía mise.',
  },
  {
    slug: 'agentes-terminal',
    title: 'Guía Agentes IA en Terminal - Antigravity, Claude Code & Aider',
    desc: 'Multiplica tu velocidad conectando LLMs a tu terminal con Antigravity CLI, Claude Code y Aider usando MCP.',
    icon: 'Sparkles',
    status: 'disponible',
    price: 'GRATIS',
    modules: 5,
    seoTitle:
      'Guía Agentes de IA en Terminal en Español - Antigravity, Claude Code & Aider',
    seoDesc:
      'Automatiza tu flujo de trabajo con agentes autónomos en terminal: Antigravity CLI, Claude Code, Aider, Skills y Servidores MCP locales.',
  },
  {
    slug: 'termux',
    title: 'Guía Termux - Estación de Trabajo Móvil',
    desc: 'Transforma tu celular Android en un entorno de desarrollo profesional con Ubuntu, Zsh, Mise, Node, Git y Agentes IA.',
    icon: 'Terminal',
    status: 'disponible',
    price: 'GRATIS',
    modules: 11,
    seoTitle:
      'Guía Termux en Español - Tu Estación de Trabajo Móvil | Dev Env Pro',
    seoDesc:
      'Aprende a programar desde tu teléfono Android con Termux, Proot-Distro Ubuntu, Zsh, Starship, Mise, pnpm, Git y Antigravity CLI. 11 módulos gratis.',
  },
];

export interface CourseModuleItem {
  slug: string;
  courseSlug: string;
  order: number;
  title: string;
  duration: string;
  icon: string;
  description: string;
}

export const MISE_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida',
    courseSlug: 'mise',
    order: 1,
    title: '01. Bienvenida y Setup Ninja',
    duration: '10 min',
    icon: 'Terminal',
    description:
      'Olvídate del desorden de nvm, pyenv y direnv. Instala mise y activa tu shell.',
  },
  {
    slug: '02-dev-tools',
    courseSlug: 'mise',
    order: 2,
    title: '02. Dev Tools & Versiones Políglotas',
    duration: '15 min',
    icon: 'Wrench',
    description:
      'Gestión multiversión con mise use, install y exec sin shims lentos.',
  },
  {
    slug: '03-environments',
    courseSlug: 'mise',
    order: 3,
    title: '03. Environments & Secretos por Proyecto',
    duration: '12 min',
    icon: 'FolderKey',
    description:
      'Manejo pro de variables [env], archivos .env automáticos y modificación del PATH.',
  },
  {
    slug: '04-tasks',
    courseSlug: 'mise',
    order: 4,
    title: '04. Task Runner Ultra Rápido',
    duration: '15 min',
    icon: 'Zap',
    description:
      'Reemplaza Makefiles desordenados con [tasks], ejecuciones en paralelo y modo watch.',
  },
  {
    slug: '05-pro',
    courseSlug: 'mise',
    order: 5,
    title: '05. Modos Pro, Registry & Trust',
    duration: '20 min',
    icon: 'ShieldCheck',
    description:
      'Explora el catálogo oficial de alias, backends custom y configuración segura.',
  },
  {
    slug: '06-tool-node',
    courseSlug: 'mise',
    order: 6,
    title: '06. Guía Pro: Node.js con mise',
    duration: '10 min',
    icon: 'Terminal',
    description:
      'Backend core:node • 2.3M+ descargas. Configuración de versiones y paquetes.',
  },
  {
    slug: '07-tool-python',
    courseSlug: 'mise',
    order: 7,
    title: '07. Guía Pro: Python con mise',
    duration: '10 min',
    icon: 'Wrench',
    description:
      'Backend core:python • 1.3M+ descargas. Entornos virtuales y gestión con uv.',
  },
  {
    slug: '08-tool-bun',
    courseSlug: 'mise',
    order: 8,
    title: '08. Guía Pro: Bun con mise',
    duration: '10 min',
    icon: 'Zap',
    description:
      'Backend core:bun • 500k+ descargas. Runtime ultrarrápido y ejecuciones instantáneas.',
  },
  {
    slug: '09-backends-plugins',
    courseSlug: 'mise',
    order: 9,
    title: '09. Backends Locos y Plugins Propios',
    duration: '18 min',
    icon: 'Puzzle',
    description:
      'Descubre backends aqua, ubi, vfox, asdf y crea tus propios plugins en mise para cualquier binario.',
  },
  {
    slug: '10-hooks-automatizacion',
    courseSlug: 'mise',
    order: 10,
    title: '10. Hooks: Tu Terminal con Piloto Automático',
    duration: '15 min',
    icon: 'Webhook',
    description:
      'Automatiza acciones al hacer cd (enter/leave), post_install, carga automática de .env y servicios.',
  },
  {
    slug: '11-secrets-env',
    courseSlug: 'mise',
    order: 11,
    title: '11. Secrets y Variables: Adiós al .env Commiteado',
    duration: '16 min',
    icon: 'Lock',
    description:
      'Manejo pro de variables con _.file, _.path, sops+age, 1Password CLI y convención .env.local sin fugar credenciales.',
  },
  {
    slug: '12-cicd-devcontainers',
    courseSlug: 'mise',
    order: 12,
    title: '12. CI/CD y DevContainers: Mise en Todas Partes',
    duration: '20 min',
    icon: 'GitBranch',
    description:
      'Lleva tu mise.toml a GitHub Actions con jdx/mise-action@v2, GitLab CI, DevContainers y Docker multi-stage.',
  },
  {
    slug: '13-editores-ides',
    courseSlug: 'mise',
    order: 13,
    title: '13. Editores e IDEs: Que Todo Reconozca Mise',
    duration: '14 min',
    icon: 'Code',
    description:
      'Configuración paso a paso para que VS Code, JetBrains, Neovim, Zed y Helix reconozcan tus binarios y variables sin fricción.',
  },
];

export const ZSH_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida',
    courseSlug: 'zsh-ohmyzsh',
    order: 1,
    title: '01. Por qué Zsh > Bash',
    duration: '10 min',
    icon: 'Terminal',
    description:
      'Historia, características superiores, auto-completado y benchmarks de velocidad.',
  },
  {
    slug: '02-instalacion-zsh',
    courseSlug: 'zsh-ohmyzsh',
    order: 2,
    title: '02. Instalación de Zsh',
    duration: '10 min',
    icon: 'Wrench',
    description:
      'Instalar en Linux, macOS y WSL. Cambio de shell por defecto con chsh.',
  },
  {
    slug: '03-ohmyzsh-instalacion',
    courseSlug: 'zsh-ohmyzsh',
    order: 3,
    title: '03. Setup de Oh My Zsh!',
    duration: '12 min',
    icon: 'Zap',
    description:
      'Instalación automatizada con curl, respaldo de .zshrc y estructura interna.',
  },
  {
    slug: '04-temas',
    courseSlug: 'zsh-ohmyzsh',
    order: 4,
    title: '04. Temas Nativos y Powerlevel10k',
    duration: '15 min',
    icon: 'Sparkles',
    description:
      'Personaliza tu prompt con robbyrussell, agnoster y Powerlevel10k.',
  },
  {
    slug: '05-plugins-esenciales',
    courseSlug: 'zsh-ohmyzsh',
    order: 5,
    title: '05. Plugins Esenciales',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Potencia tu productividad con git, z, docker, syntax-highlighting y autosuggestions.',
  },
  {
    slug: '06-customizacion-pro',
    courseSlug: 'zsh-ohmyzsh',
    order: 6,
    title: '06. Configuración .zshrc Pro & Mise',
    duration: '15 min',
    icon: 'FolderKey',
    description:
      'Aliases ninjas, PATH limpio e integración perfecta con mise activate zsh.',
  },
];

export const STARSHIP_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida-starship',
    courseSlug: 'starship-nerdfonts',
    order: 1,
    title: '01. Por qué Starship > Prompt Clásico',
    duration: '10 min',
    icon: 'Sparkles',
    description:
      'Reemplaza prompts estáticos con un indicador dinámico ultrarrápido escrito en Rust.',
  },
  {
    slug: '02-instalacion-starship',
    courseSlug: 'starship-nerdfonts',
    order: 2,
    title: '02. Instalación de Starship',
    duration: '10 min',
    icon: 'Wrench',
    description:
      'Instalación cruzada usando cargo, brew o mise use starship@latest.',
  },
  {
    slug: '03-nerd-fonts',
    courseSlug: 'starship-nerdfonts',
    order: 3,
    title: '03. Guía de Nerd Fonts',
    duration: '12 min',
    icon: 'FolderKey',
    description:
      'Instalación y configuración de FiraCode y JetBrainsMono Nerd Fonts en VS Code/Warp.',
  },
  {
    slug: '04-config-toml',
    courseSlug: 'starship-nerdfonts',
    order: 4,
    title: '04. Configuración starship.toml',
    duration: '15 min',
    icon: 'Terminal',
    description:
      'Personaliza formatos, colores y tiempos de respuesta en ~/.config/starship.toml.',
  },
  {
    slug: '05-presets',
    courseSlug: 'starship-nerdfonts',
    order: 5,
    title: '05. Presets Oficiales de Starship',
    duration: '12 min',
    icon: 'Zap',
    description:
      'Aplica estilos prediseñados (nerd-font-symbols, pastel-powerline, pure-preset).',
  },
  {
    slug: '06-custom-pro',
    courseSlug: 'starship-nerdfonts',
    order: 6,
    title: '06. Módulos Custom & Mise Integración',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Muestra versiones de Node, Python, Git y herramientas gestionadas por mise en tu prompt.',
  },
];

export const DOTFILES_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida-dotfiles',
    courseSlug: 'dotfiles-nvim',
    order: 1,
    title: '01. Qué son los dotfiles y por qué importan',
    duration: '10 min',
    icon: 'Wrench',
    description:
      'Versiona tus archivos de configuración (.zshrc, .config/nvim) para clonar tu entorno en cualquier máquina.',
  },
  {
    slug: '02-estructura-stow',
    courseSlug: 'dotfiles-nvim',
    order: 2,
    title: '02. Estructura pro con GNU Stow',
    duration: '10 min',
    icon: 'FolderKey',
    description:
      'Crea symlinks limpios automáticamente desde tu carpeta ~/dotfiles hacia ~/.config.',
  },
  {
    slug: '03-neovim-vs-vim-instalacion',
    courseSlug: 'dotfiles-nvim',
    order: 3,
    title: '03. Neovim vs Vim - Instalación',
    duration: '10 min',
    icon: 'Terminal',
    description:
      'Aprovecha Neovim 0.10+ con soporte nativo de Lua, LSP, Treesitter y rendimiento superior.',
  },
  {
    slug: '04-kickstart-base',
    courseSlug: 'dotfiles-nvim',
    order: 4,
    title: '04. Kickstart.nvim - Base en 5 min',
    duration: '10 min',
    icon: 'Zap',
    description:
      'Construye tu primera configuración de Neovim desde cero entendiendo init.lua y lazy.nvim.',
  },
  {
    slug: '05-lazyvim-pro',
    courseSlug: 'dotfiles-nvim',
    order: 5,
    title: '05. LazyVim - El setup que usan los pros',
    duration: '10 min',
    icon: 'Sparkles',
    description:
      'Transforma Neovim en un IDE completo y ultrarrápido listo para producción.',
  },
  {
    slug: '06-lsp-treesitter',
    courseSlug: 'dotfiles-nvim',
    order: 6,
    title: '06. LSP + Treesitter + Telescope',
    duration: '10 min',
    icon: 'ShieldCheck',
    description:
      'Autocompletado inteligente, resaltado de sintaxis con Treesitter y búsqueda difusa con Telescope.',
  },
  {
    slug: '07-lazygit-dotfiles-pro',
    courseSlug: 'dotfiles-nvim',
    order: 7,
    title: '07. Lazygit + Dotfiles reproducibles con Git',
    duration: '10 min',
    icon: 'FolderKey',
    description:
      'Gestiona ramas y commits visualmente con Lazygit dentro de Neovim y automatiza el despliegue de dotfiles.',
  },
];

export const DOCKER_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida-docker',
    courseSlug: 'docker-dev',
    order: 1,
    title: '01. Por qué Docker y no instalar todo nativo',
    duration: '10 min',
    icon: 'FolderKey',
    description:
      'Elimina los problemas de compatibilidad entre sistemas operativos aislando dependencias en contenedores.',
  },
  {
    slug: '02-instalacion-docker',
    courseSlug: 'docker-dev',
    order: 2,
    title: '02. Instalación con Mise y Docker Desktop',
    duration: '10 min',
    icon: 'Wrench',
    description:
      'Configura Docker Engine o Docker Desktop en Linux, macOS y Windows integrando docker CLI con mise.',
  },
  {
    slug: '03-dockerfile-pro',
    courseSlug: 'docker-dev',
    order: 3,
    title: '03. Dockerfile Pro para Devs',
    duration: '12 min',
    icon: 'Terminal',
    description:
      'Crea imágenes optimizadas con multi-stage builds, almacenamiento en caché de paquetes y .dockerignore.',
  },
  {
    slug: '04-compose-dev',
    courseSlug: 'docker-dev',
    order: 4,
    title: '04. Docker Compose para entorno local',
    duration: '15 min',
    icon: 'Zap',
    description:
      'Levanta bases de datos (PostgreSQL, Redis) y servicios con un solo comando en entorno local.',
  },
  {
    slug: '05-volumenes-network',
    courseSlug: 'docker-dev',
    order: 5,
    title: '05. Volúmenes, Network y Hot Reload',
    duration: '12 min',
    icon: 'FolderKey',
    description:
      'Sincroniza tu código en tiempo real usando Bind Mounts y conecta contenedores con redes privadas.',
  },
  {
    slug: '06-guides-node-python-bun',
    courseSlug: 'docker-dev',
    order: 6,
    title: '06. Guides: Node, Python, Bun, Go',
    duration: '15 min',
    icon: 'Sparkles',
    description:
      'Plantillas probadas en producción de Dockerfile y Docker Compose para Node.js, Python (uv), Bun y Go.',
  },
  {
    slug: '07-stack-completo',
    courseSlug: 'docker-dev',
    order: 7,
    title: '07. Stack Completo: Zsh + Mise + Nvim + Docker',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Orquesta todo tu entorno de desarrollo senior unificando scripts en mise tasks con Docker Compose.',
  },
];

export const MCP_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida-mcp',
    courseSlug: 'mcp-skills',
    order: 1,
    title: '01. Qué es MCP y por qué reemplaza Function Calling',
    duration: '10 min',
    icon: 'ShieldCheck',
    description:
      'Estandariza la conexión entre modelos de IA y herramientas locales mediante un protocolo abierto.',
  },
  {
    slug: '02-arquitectura-cliente-servidor',
    courseSlug: 'mcp-skills',
    order: 2,
    title: '02. Arquitectura Cliente-Servidor de MCP',
    duration: '10 min',
    icon: 'FolderKey',
    description:
      'Comprende el flujo JSON-RPC 2.0 entre la aplicación Host (Claude Desktop/Code) y Servidores MCP.',
  },
  {
    slug: '03-primer-server-typescript',
    courseSlug: 'mcp-skills',
    order: 3,
    title: '03. Creando tu primer servidor MCP en TypeScript',
    duration: '12 min',
    icon: 'Terminal',
    description:
      'Construye un servidor MCP desde cero con el SDK oficial de TypeScript para consultar datos.',
  },
  {
    slug: '04-tools-resources-prompts',
    courseSlug: 'mcp-skills',
    order: 4,
    title: '04. Tools vs Resources vs Prompts',
    duration: '12 min',
    icon: 'Zap',
    description:
      'Diferencia las 3 capacidades centrales de MCP: Tools para ejecutar acciones y Resources para datos.',
  },
  {
    slug: '05-que-son-skills',
    courseSlug: 'mcp-skills',
    order: 5,
    title: '05. Qué son las Agent Skills de Anthropic',
    duration: '10 min',
    icon: 'Sparkles',
    description:
      'Descubre las carpetas de instrucciones reutilizables basadas en el sistema de archivos (SKILL.md).',
  },
  {
    slug: '06-crear-skill-propia',
    courseSlug: 'mcp-skills',
    order: 6,
    title: '06. Crear tu propia Skill (mise-doctor)',
    duration: '12 min',
    icon: 'Wrench',
    description:
      'Construye una skill completa con instrucciones YAML y guías de debugging para auditar entornos.',
  },
  {
    slug: '07-integrar-mcp-skills-claude-code',
    courseSlug: 'mcp-skills',
    order: 7,
    title: '07. Integración Completa en Claude Code & Desktop',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Orquesta Servidores MCP y Skills dentro de tu flujo diario combinando Docker, Dotfiles e IA.',
  },
];

export const GIT_MODULES: CourseModuleItem[] = [
  {
    slug: '01-modelo-mental-git',
    courseSlug: 'git-lazygit',
    order: 1,
    title: '01. Modelo Mental de Git (Objetos, Refs & Worktrees)',
    duration: '12 min',
    icon: 'FolderKey',
    description:
      'Comprende blobs, trees, commits, tags, HEAD y git worktree sin memorizar comandos a ciegas.',
  },
  {
    slug: '02-flujo-diario-lazygit',
    courseSlug: 'git-lazygit',
    order: 2,
    title: '02. Flujo Diario y Productividad con Lazygit',
    duration: '15 min',
    icon: 'Zap',
    description:
      'Staging interactivo por líneas (hunks), resolución visual de conflictos, rebase interactivo y git bisect en la terminal.',
  },
];

export const CLI_RUST_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida-cli-rust',
    courseSlug: 'cli-rust',
    order: 1,
    title: '01. La Revolución Rust en la Terminal (De grep/find a rg/fd)',
    duration: '10 min',
    icon: 'Zap',
    description:
      'Descubre por qué las utilidades modernas en Rust superan por órdenes de magnitud a los comandos clásicos de Unix.',
  },
  {
    slug: '02-fzf-fuzzy-finder',
    courseSlug: 'cli-rust',
    order: 2,
    title: '02. fzf: Búsqueda Difusa Interactiva para Historial y Archivos',
    duration: '12 min',
    icon: 'FolderKey',
    description:
      'Convierte el historial de tu shell y la navegación de archivos en una experiencia difusa ultrarrápida.',
  },
  {
    slug: '03-ripgrep-fd',
    courseSlug: 'cli-rust',
    order: 3,
    title:
      '03. ripgrep (rg) + fd: Búsqueda de Texto y Archivos a la Velocidad del Rayo',
    duration: '15 min',
    icon: 'Zap',
    description:
      'Domina ripgrep y fd para encontrar cualquier función, componente o archivo al instante sin escanear node_modules.',
  },
  {
    slug: '04-bat-eza',
    courseSlug: 'cli-rust',
    order: 4,
    title: '04. bat + eza: Reemplazando cat y ls con Sintaxis y Git Status',
    duration: '10 min',
    icon: 'Sparkles',
    description:
      'Mejora la legibilidad visual de tu terminal con bat (resaltado de código) y eza (iconos y árbol de directorios).',
  },
  {
    slug: '05-jq-jless',
    courseSlug: 'cli-rust',
    order: 5,
    title: '05. jq + jless: Procesamiento y Exploración Visual de JSON',
    duration: '12 min',
    icon: 'FolderKey',
    description:
      'Transforma payloads JSON complejos, extrae propiedades y navega arrays interactivamente desde la terminal.',
  },
  {
    slug: '06-pipeline-ninja',
    courseSlug: 'cli-rust',
    order: 6,
    title: '06. Pipelines Ninjas: Combinando fzf + rg + bat en tu Flujo Diario',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Construye funciones y scripts de terminal encadenando las herramientas de Rust para resolver problemas en segundos.',
  },
];

export const AGENT_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida-agentes',
    courseSlug: 'agentes-terminal',
    order: 1,
    title: '01. De Autocomplete a Agentes Autónomos en Terminal',
    duration: '10 min',
    icon: 'Sparkles',
    description:
      'Comprende la diferencia entre autocompletado pasivo y agentes que planifican, ejecutan herramientas y verifican código.',
  },
  {
    slug: '02-antigravity-cli',
    courseSlug: 'agentes-terminal',
    order: 2,
    title: '02. Antigravity CLI: Automatización con Skills y Subagentes',
    duration: '12 min',
    icon: 'Terminal',
    description:
      'Aprende a delegar tareas complejas a subagentes paralelos y extender capacidades con Skills de Antigravity.',
  },
  {
    slug: '03-claude-code',
    courseSlug: 'agentes-terminal',
    order: 3,
    title: '03. Claude Code: Agente de Terminal de Anthropic en Acción',
    duration: '15 min',
    icon: 'Zap',
    description:
      'Configura Claude Code en tu terminal para refactorizaciones profundas, corrección de bugs y soporte nativo MCP.',
  },
  {
    slug: '04-aider-pair-programming',
    courseSlug: 'agentes-terminal',
    order: 4,
    title: '04. Aider: Pair Programming con Git y Diff Automático',
    duration: '12 min',
    icon: 'FolderKey',
    description:
      'Aprende a usar Aider para pair programming en terminal con commits automáticos y mapa de repositorio.',
  },
  {
    slug: '05-mcp-agent-workflows',
    courseSlug: 'agentes-terminal',
    order: 5,
    title: '05. Workflows Pro: Creación de Skills y Custom Tools para Agentes',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Diseña tus propias herramientas y servidores MCP para dotar a tus agentes de superpoderes específicos de tu empresa.',
  },
];

export const TERMUX_MODULES: CourseModuleItem[] = [
  {
    slug: '01-bienvenida-termux',
    courseSlug: 'termux',
    order: 1,
    title: '01. Android como estación de trabajo',
    duration: '8 min',
    icon: 'Terminal',
    description:
      'De celular a oficina portátil: cómo convertir Android en una estación de trabajo senior en 2026.',
  },
  {
    slug: '02-termux-base',
    courseSlug: 'termux',
    order: 2,
    title: '02. Termux base: pkg, repos y storage',
    duration: '12 min',
    icon: 'Wrench',
    description:
      'Instalación desde F-Droid, apps complementarias y configuración de almacenamiento sin renegar gratis.',
  },
  {
    slug: '03-proot-distro',
    courseSlug: 'termux',
    order: 3,
    title: '03. Proot-Distro: Ubuntu en tu bolsillo',
    duration: '15 min',
    icon: 'FolderKey',
    description:
      'Instala Ubuntu completo dentro de Termux con proot-distro, usuarios no-root y binds de almacenamiento.',
  },
  {
    slug: '04-zsh-starship',
    courseSlug: 'termux',
    order: 4,
    title: '04. Zsh + Starship: Terminal Pro',
    duration: '12 min',
    icon: 'Sparkles',
    description:
      'Transforma tu terminal con Zsh, Oh My Zsh, plugins esenciales y el prompt ultrarrápido Starship.',
  },
  {
    slug: '05-mise',
    courseSlug: 'termux',
    order: 5,
    title: '05. Mise: Gestor políglota',
    duration: '10 min',
    icon: 'Zap',
    description:
      'Maneja versiones de Node, Python, Go y variables de entorno en Termux con un solo binario en Rust.',
  },
  {
    slug: '06-pnpm-node',
    courseSlug: 'termux',
    order: 6,
    title: '06. pnpm: Paquetes ultra-rápidos',
    duration: '10 min',
    icon: 'Zap',
    description:
      'Ahorra memoria y espacio con pnpm en Android mediante enlaces duros y almacenamiento global compartido.',
  },
  {
    slug: '07-git-github',
    courseSlug: 'termux',
    order: 7,
    title: '07. Git + SSH + gh CLI',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Configuración de Git con llaves SSH ed25519 e instalación del CLI oficial de GitHub sin sudo.',
  },
  {
    slug: '08-antigravity',
    courseSlug: 'termux',
    order: 8,
    title: '08. Antigravity CLI con IA',
    duration: '15 min',
    icon: 'Sparkles',
    description:
      'Ejecuta agentes autónomos y pair programming con IA directamente en tu terminal móvil.',
  },
  {
    slug: '09-scripts-pro',
    courseSlug: 'termux',
    order: 9,
    title: '09. Scripts pro automatizados',
    duration: '12 min',
    icon: 'Wrench',
    description:
      'Automatiza la creación de proyectos, backups hacia la tarjeta SD y chequeo de salud con scripts en Bash.',
  },
  {
    slug: '10-cicd',
    courseSlug: 'termux',
    order: 10,
    title: '10. CI/CD con GitHub Actions',
    duration: '15 min',
    icon: 'ShieldCheck',
    description:
      'Configura GitHub Actions para correr linters, tests con Vitest y desplegar a Cloudflare Pages.',
  },
  {
    slug: '11-mantenimiento',
    courseSlug: 'termux',
    order: 11,
    title: '11. Mantenimiento y seguridad',
    duration: '10 min',
    icon: 'FolderKey',
    description:
      'Optimización de espacio, control de procesos en segundo plano en Android y buenas prácticas de seguridad.',
  },
];
