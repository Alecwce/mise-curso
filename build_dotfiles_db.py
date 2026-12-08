import os
import json
import subprocess

raw_dir = "raw/dotfiles-nvim"
data_dir = "data"
os.makedirs(raw_dir, exist_ok=True)
os.makedirs(data_dir, exist_ok=True)

urls = [
    ("https://dotfiles.github.io/", "dotfiles_home.md"),
    ("https://raw.githubusercontent.com/mathiasbynens/dotfiles/main/README.md", "mathias_readme.md"),
    ("https://neovim.io/", "neovim_home.md"),
    ("https://raw.githubusercontent.com/nvim-lua/kickstart.nvim/master/README.md", "kickstart_readme.md"),
    ("https://www.lazyvim.org/", "lazyvim_home.md"),
    ("https://dotfiles.github.io/tutorials/", "dotfiles_tutorials.md"),
    ("https://dotfiles.github.io/bootstrap/", "dotfiles_bootstrap.md"),
    ("https://www.lazyvim.org/installation", "lazyvim_install.md"),
    ("https://www.lazyvim.org/configuration", "lazyvim_config.md"),
    ("https://raw.githubusercontent.com/jesseduffield/lazygit/master/README.md", "lazygit_readme.md")
]

for url, fname in urls:
    fpath = os.path.join(raw_dir, fname)
    print(f"Fetching {url} -> {fname}")
    subprocess.run(["curl", "-s", "-L", url, "-o", fpath], timeout=15)

dotfiles_db = {
    "curso": "dotfiles-nvim",
    "titulo": "Dotfiles + Neovim - Tu setup que no da cringe",
    "descripcion": "De dotfiles desordenados a setup reproducible con Neovim, LazyVim, GNU Stow y Lazygit.",
    "modulos": [
        {
            "order": 1,
            "slug": "01-bienvenida-dotfiles",
            "title": "01. Qué son los dotfiles y por qué importan",
            "que_resuelve": "Versiona tus archivos de configuración (.zshrc, .config/nvim) para clonar tu entorno en cualquier máquina en 1 minuto.",
            "comandos_clave": ["git init --bare $HOME/.dotfiles", "alias dotfiles='/usr/bin/git --git-dir=$HOME/.dotfiles/ --work-tree=$HOME'"],
            "ejemplo_codigo": "dotfiles status"
        },
        {
            "order": 2,
            "slug": "02-estructura-stow",
            "title": "02. Estructura pro con GNU Stow",
            "que_resuelve": "Crea symlinks limpios automáticamente desde tu carpeta ~/dotfiles hacia ~/.config sin copiar archivos a mano.",
            "comandos_clave": ["stow zsh", "stow nvim", "stow starship"],
            "ejemplo_codigo": "cd ~/dotfiles && stow -v nvim"
        },
        {
            "order": 3,
            "slug": "03-neovim-vs-vim-instalacion",
            "title": "03. Neovim vs Vim - Instalación",
            "que_resuelve": "Aprovecha Neovim 0.10+ con soporte nativo de Lua, LSP, Treesitter y rendimiento superior frente a Vim clásico.",
            "comandos_clave": ["mise use neovim@latest", "brew install neovim", "sudo apt install neovim"],
            "ejemplo_codigo": "mise use neovim@latest"
        },
        {
            "order": 4,
            "slug": "04-kickstart-base",
            "title": "04. Kickstart.nvim - Base en 5 min",
            "que_resuelve": "Construye tu primera configuración de Neovim desde cero entendiendo init.lua, lazy.nvim y los primeros 10 keymaps esenciales.",
            "comandos_clave": ["git clone https://github.com/nvim-lua/kickstart.nvim.git ~/.config/nvim"],
            "ejemplo_codigo": "require('lazy').setup({...})"
        },
        {
            "order": 5,
            "slug": "05-lazyvim-pro",
            "title": "05. LazyVim - El setup que usan los pros",
            "que_resuelve": "Transforma Neovim en un IDE completo y ultrarrápido listo para producción con módulos de TypeScript, Python y Rust.",
            "comandos_clave": ["git clone https://github.com/LazyVim/starter ~/.config/nvim"],
            "ejemplo_codigo": "{ \"LazyVim/LazyVim\", import = \"lazyvim.plugins\" }"
        },
        {
            "order": 6,
            "slug": "06-lsp-treesitter",
            "title": "06. LSP + Treesitter + Telescope",
            "que_resuelve": "Autocompletado inteligente, resaltado de sintaxis preciso con Treesitter y búsqueda difusa ultrarrápida con Telescope.",
            "comandos_clave": [":TSInstall typescript python lua", ":Telescope find_files", ":Telescope live_grep"],
            "ejemplo_codigo": "vim.keymap.set('n', '<leader>ff', require('telescope.builtin').find_files)"
        },
        {
            "order": 7,
            "slug": "07-lazygit-dotfiles-pro",
            "title": "07. Lazygit + Dotfiles reproducibles con Git",
            "que_resuelve": "Gestiona ramas y commits visualmente con Lazygit dentro de Neovim y automatiza el despliegue de tus dotfiles.",
            "comandos_clave": ["mise use lazygit@latest", "lazygit", "dotfiles push origin main"],
            "ejemplo_codigo": "alias lg=\"lazygit\""
        }
    ]
}

db_path = os.path.join(data_dir, "dotfiles_nvim_db.json")
with open(db_path, "w", encoding="utf-8") as f:
    json.dump(dotfiles_db, f, ensure_ascii=False, indent=2)

print("data/dotfiles_nvim_db.json generado con éxito.")
