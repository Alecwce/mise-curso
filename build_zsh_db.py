import os
import json
import subprocess

raw_zsh = "raw/zsh"
data_dir = "data"
os.makedirs(raw_zsh, exist_ok=True)
os.makedirs(data_dir, exist_ok=True)

urls = [
    ("https://ohmyz.sh/", "ohmyzsh_home.md"),
    ("https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/README.md", "ohmyzsh_readme.md")
]

for url, fname in urls:
    fpath = os.path.join(raw_zsh, fname)
    print(f"Fetching {url} -> {fname}")
    subprocess.run(["curl", "-s", "-L", url, "-o", fpath], timeout=15)

zsh_db = {
    "curso": "zsh-ohmyzsh",
    "titulo": "Zsh + Oh My Zsh! - Terminal Pro",
    "descripcion": "De bash aburrido a terminal con esteroides, temas y plugins esenciales",
    "modulos": [
        {
            "order": 1,
            "slug": "01-bienvenida",
            "title": "01. Por qué Zsh > Bash",
            "que_resuelve": "Bash por defecto es rígido, no tiene autocompletado inteligente de rutas ni corrección gramatical de comandos.",
            "comandos_clave": ["zsh --version", "echo $SHELL"],
            "ejemplo_codigo": "echo $ZSH_VERSION"
        },
        {
            "order": 2,
            "slug": "02-instalacion-zsh",
            "title": "02. Instalación de Zsh",
            "que_resuelve": "Instalación nativa en Linux/macOS/WSL y configuración de Zsh como shell por defecto del usuario.",
            "comandos_clave": ["sudo apt install zsh", "brew install zsh", "chsh -s $(which zsh)"],
            "ejemplo_codigo": "chsh -s /bin/zsh"
        },
        {
            "order": 3,
            "slug": "03-ohmyzsh-instalacion",
            "title": "03. Setup de Oh My Zsh!",
            "que_resuelve": "Elimina la configuración manual de scripts complejos mediante un framework impulsado por la comunidad.",
            "comandos_clave": ["sh -c \"$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)\""],
            "ejemplo_codigo": "cp ~/.zshrc ~/.zshrc.bak"
        },
        {
            "order": 4,
            "slug": "04-temas",
            "title": "04. Temas Nativos y Powerlevel10k",
            "que_resuelve": "Proporciona información visual clara de ramas git, estado de entorno y errores directamente en el prompt.",
            "comandos_clave": ["ZSH_THEME=\"robbyrussell\"", "ZSH_THEME=\"agnoster\"", "p10k configure"],
            "ejemplo_codigo": "ZSH_THEME=\"powerlevel10k/powerlevel10k\""
        },
        {
            "order": 5,
            "slug": "05-plugins-esenciales",
            "title": "05. Plugins Esenciales",
            "que_resuelve": "Aumenta x10 la productividad en terminal con autocompletado de sugerencias e historial inteligente.",
            "comandos_clave": ["plugins=(git z docker node python golang aws)"],
            "ejemplo_codigo": "plugins=(git z zsh-autosuggestions zsh-syntax-highlighting)"
        },
        {
            "order": 6,
            "slug": "06-customizacion-pro",
            "title": "06. Configuración .zshrc Pro & Mise",
            "que_resuelve": "Integra el entorno de herramientas de mise dentro de la shell Zsh con aliases de alta velocidad.",
            "comandos_clave": ["eval \"$(mise activate zsh)\"", "alias zrc=\"nano ~/.zshrc\""],
            "ejemplo_codigo": "eval \"$(mise activate zsh)\""
        }
    ]
}

db_path = os.path.join(data_dir, "zsh_db.json")
with open(db_path, "w", encoding="utf-8") as f:
    json.dump(zsh_db, f, ensure_ascii=False, indent=2)

print("data/zsh_db.json generado con éxito.")
