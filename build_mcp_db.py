import os
import json
import subprocess

raw_dir = "raw/mcp-skills"
data_dir = "data"
os.makedirs(raw_dir, exist_ok=True)
os.makedirs(data_dir, exist_ok=True)

urls = [
    ("https://modelcontextprotocol.io/docs/getting-started/intro", "intro.md"),
    ("https://raw.githubusercontent.com/anthropics/skills/main/README.md", "skills_readme.md"),
    ("https://modelcontextprotocol.io/docs/concepts/tools", "tools.md")
]

for url, fname in urls:
    fpath = os.path.join(raw_dir, fname)
    print(f"Fetching {url} -> {fname}")
    subprocess.run(["curl", "-s", "-L", url, "-o", fpath], timeout=15)

mcp_db = {
    "curso": "mcp-skills",
    "titulo": "MCPs + Skills - Extiende la Inteligencia Artificial",
    "descripcion": "Aprende el Model Context Protocol de Anthropic y crea tus propias Agent Skills para potenciar Claude Code y agentes de IA.",
    "modulos": [
        {
            "order": 1,
            "slug": "01-bienvenida-mcp",
            "title": "01. Qué es MCP y por qué reemplaza el Function Calling viejo",
            "que_resuelve": "Estandariza la conexión entre modelos de IA y herramientas locales mediante un protocolo abierto y seguro.",
            "comandos_clave": ["npx @modelcontextprotocol/create-server", "npx @modelcontextprotocol/inspector"],
            "ejemplo_codigo": "import { Server } from '@modelcontextprotocol/sdk/server/index.js'"
        },
        {
            "order": 2,
            "slug": "02-arquitectura-cliente-servidor",
            "title": "02. Arquitectura Cliente-Servidor de MCP",
            "que_resuelve": "Comprende el flujo JSON-RPC 2.0 entre la aplicación Host (Claude Desktop/Code), el Cliente y los Servidores MCP en stdio/SSE.",
            "comandos_clave": ["claude mcp list", "claude mcp add"],
            "ejemplo_codigo": "{ \"mcpServers\": { \"filesystem\": { \"command\": \"npx\", \"args\": [\"-y\", \"@modelcontextprotocol/server-filesystem\"] } } }"
        },
        {
            "order": 3,
            "slug": "03-primer-server-typescript",
            "title": "03. Creando tu primer servidor MCP en TypeScript",
            "que_resuelve": "Construye un servidor MCP desde cero con el SDK oficial de TypeScript para consultar datos y ejecutar herramientas locales.",
            "comandos_clave": ["npm install @modelcontextprotocol/sdk", "node build/index.js"],
            "ejemplo_codigo": "server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: [...] }))"
        },
        {
            "order": 4,
            "slug": "04-tools-resources-prompts",
            "title": "04. Tools vs Resources vs Prompts",
            "que_resuelve": "Diferencia las 3 capacidades centrales de MCP: Tools para ejecutar acciones, Resources para exponer datos y Prompts para plantillas de contexto.",
            "comandos_clave": ["ListResourcesRequestSchema", "CallToolRequestSchema", "GetPromptRequestSchema"],
            "ejemplo_codigo": "server.setRequestHandler(ReadResourceRequestSchema, async (req) => ({ contents: [...] }))"
        },
        {
            "order": 5,
            "slug": "05-que-son-skills",
            "title": "05. Qué son las Agent Skills de Anthropic",
            "que_resuelve": "Descubre las carpetas de instrucciones reutilizables basadas en el sistema de archivos (SKILL.md) para dar conocimiento experto a la IA.",
            "comandos_clave": ["SKILL.md", "frontmatter yaml: name, description"],
            "ejemplo_codigo": "---\nname: mise-expert\ndescription: Guía paso a paso para diagnosticar mise\n---"
        },
        {
            "order": 6,
            "slug": "06-crear-skill-propia",
            "title": "06. Crear tu propia Skill (mise-doctor)",
            "que_resuelve": "Construye una skill completa con instrucciones YAML, guías de debugging y scripts para auditar entornos de desarrollo.",
            "comandos_clave": ["view_file SKILL.md", "run_command mise doctor"],
            "ejemplo_codigo": "# Skill: mise-doctor\nRun mise doctor to analyze shell shims"
        },
        {
            "order": 7,
            "slug": "07-integrar-mcp-skills-claude-code",
            "title": "07. Integración Completa en Claude Code & Desktop",
            "que_resuelve": "Orquesta Servidores MCP y Skills dentro de tu flujo diario de trabajo combinando Docker, Dotfiles e Inteligencia Artificial.",
            "comandos_clave": ["claude_desktop_config.json", "claude mcp add postgres"],
            "ejemplo_codigo": "mcpServers: { docker: { command: \"npx\", args: [\"@modelcontextprotocol/server-docker\"] } }"
        }
    ]
}

db_path = os.path.join(data_dir, "mcp_skills_db.json")
with open(db_path, "w", encoding="utf-8") as f:
    json.dump(mcp_db, f, ensure_ascii=False, indent=2)

print("data/mcp_skills_db.json generado con éxito.")
