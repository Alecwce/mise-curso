import os
import json
import subprocess

raw_dir = "raw/starship"
data_dir = "data"
os.makedirs(raw_dir, exist_ok=True)
os.makedirs(data_dir, exist_ok=True)

urls = [
    ("https://starship.rs/es-ES/guide/", "guide.md"),
    ("https://www.nerdfonts.com/", "nerdfonts.md")
]

for url, fname in urls:
    fpath = os.path.join(raw_dir, fname)
    print(f"Fetching {url} -> {fname}")
    subprocess.run(["curl", "-s", "-L", url, "-o", fpath], timeout=15)

starship_db = {
    "curso": "starship-nerdfonts",
    "titulo": "Starship + Nerd Fonts - Prompt Pro",
    "descripcion": "Prompt minimalista, ultra rápido y personalizable en Rust para cualquier shell con Nerd Fonts.",
    "modulos": [
        {
            "order": 1,
            "slug": "01-bienvenida-starship",
            "title": "01. Por qué Starship > Prompt Clásico",
            "que_resuelve": "Reemplaza los prompts estáticos de shell con un indicador dinámico ultrarrápido en Rust.",
            "comandos_clave": ["starship --version", "eval \"$(starship init zsh)\""],
            "ejemplo_codigo": "eval \"$(starship init zsh)\""
        },
        {
            "order": 2,
            "slug": "02-instalacion-starship",
            "title": "02. Instalación de Starship",
            "que_resuelve": "Instalación cruzada en Linux, macOS y Windows usando Cargo, Homebrew o Mise.",
            "comandos_clave": ["mise use starship@latest", "brew install starship", "cargo install starship --locked"],
            "ejemplo_codigo": "mise use starship@latest"
        },
        {
            "order": 3,
            "slug": "03-nerd-fonts",
            "title": "03. Guía de Nerd Fonts",
            "que_resuelve": "Evita glifos rotos e íconos faltantes instalando fuentes parcheadas con íconos dev (FiraCode, JetBrainsMono).",
            "comandos_clave": ["brew install --cask font-fira-code-nerd-font", "brew install --cask font-jetbrains-mono-nerd-font"],
            "ejemplo_codigo": "\"terminal.integrated.fontFamily\": \"FiraCode Nerd Font\""
        },
        {
            "order": 4,
            "slug": "04-config-toml",
            "title": "04. Configuración starship.toml",
            "que_resuelve": "Personaliza formatos, colores y tiempos de espera (scan_timeout) en ~/.config/starship.toml.",
            "comandos_clave": ["mkdir -p ~/.config", "touch ~/.config/starship.toml"],
            "ejemplo_codigo": "add_newline = false"
        },
        {
            "order": 5,
            "slug": "05-presets",
            "title": "05. Presets Oficiales de Starship",
            "que_resuelve": "Aplica estilos prediseñados (nerd-font-symbols, pastel-powerline, pure-preset) con un solo comando.",
            "comandos_clave": ["starship preset pure-preset -o ~/.config/starship.toml", "starship preset pastel-powerline -o ~/.config/starship.toml"],
            "ejemplo_codigo": "starship preset pure-preset -o ~/.config/starship.toml"
        },
        {
            "order": 6,
            "slug": "06-custom-pro",
            "title": "06. Módulos Custom & Mise Integración",
            "que_resuelve": "Muestra versiones activas de Node, Python, estado de Git y herramientas gestionadas por mise en tu prompt.",
            "comandos_clave": ["[directory]", "[git_status]", "[nodejs]", "[python]"],
            "ejemplo_codigo": "[character]\nsuccess_symbol = \"[❯](bold green)\""
        }
    ]
}

db_path = os.path.join(data_dir, "starship_db.json")
with open(db_path, "w", encoding="utf-8") as f:
    json.dump(starship_db, f, ensure_ascii=False, indent=2)

print("data/starship_db.json generado con éxito.")
