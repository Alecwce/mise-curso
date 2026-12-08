import os
import json
import subprocess

raw_dir = "raw/docker-dev"
data_dir = "data"
os.makedirs(raw_dir, exist_ok=True)
os.makedirs(data_dir, exist_ok=True)

urls = [
    ("https://docs.docker.com/get-started/", "get-started.md"),
    ("https://docs.docker.com/build/dockerfile/", "dockerfile.md"),
    ("https://docs.docker.com/compose/gettingstarted/", "compose.md"),
    ("https://docs.docker.com/guides/nodejs/", "nodejs.md"),
    ("https://docs.docker.com/guides/python/", "python.md")
]

for url, fname in urls:
    fpath = os.path.join(raw_dir, fname)
    print(f"Fetching {url} -> {fname}")
    subprocess.run(["curl", "-s", "-L", url, "-o", fpath], timeout=15)

docker_db = {
    "curso": "docker-dev",
    "titulo": "Docker para Devs sin sufrir",
    "descripcion": "De 'en mi máquina sí funciona' a entornos reproducibles con Docker + Compose",
    "modulos": [
        {
            "order": 1,
            "slug": "01-bienvenida-docker",
            "title": "01. Por qué Docker y no instalar todo nativo",
            "que_resuelve": "Elimina los problemas de compatibilidad entre sistemas operativos aislando dependencias en contenedores ligeros.",
            "comandos_clave": ["docker --version", "docker ps", "docker images"],
            "ejemplo_codigo": "docker run -d -p 8080:80 nginx:alpine"
        },
        {
            "order": 2,
            "slug": "02-instalacion-docker",
            "title": "02. Instalación con Mise y Docker Desktop",
            "que_resuelve": "Configura Docker Engine o Docker Desktop en Linux, macOS y Windows integrando docker CLI con mise.",
            "comandos_clave": ["mise use docker-cli@latest", "docker run hello-world"],
            "ejemplo_codigo": "docker run --rm hello-world"
        },
        {
            "order": 3,
            "slug": "03-dockerfile-pro",
            "title": "03. Dockerfile Pro para Devs",
            "que_resuelve": "Crea imágenes optimizadas con multi-stage builds, almacenamiento en caché de paquetes y .dockerignore.",
            "comandos_clave": ["docker build -t my-app .", "docker build --target builder -t my-app:dev ."],
            "ejemplo_codigo": "FROM node:22-alpine AS base\nWORKDIR /app"
        },
        {
            "order": 4,
            "slug": "04-compose-dev",
            "title": "04. Docker Compose para entorno local",
            "que_resuelve": "Levanta bases de datos (PostgreSQL, Redis) y microservicios con un solo comando en entorno local.",
            "comandos_clave": ["docker compose up -d", "docker compose down", "docker compose watch"],
            "ejemplo_codigo": "docker compose up --build"
        },
        {
            "order": 5,
            "slug": "05-volumenes-network",
            "title": "05. Volúmenes, Network y Hot Reload",
            "que_resuelve": "Sincroniza tu código en tiempo real usando Bind Mounts y conecta contenedores con redes privadas virtuales.",
            "comandos_clave": ["docker volume ls", "docker network ls", "docker logs -f <container_id>"],
            "ejemplo_codigo": "volumes:\n  - .:/app"
        },
        {
            "order": 6,
            "slug": "06-guides-node-python-bun",
            "title": "06. Guides: Node, Python, Bun, Go",
            "que_resuelve": "Plantillas probadas en producción de Dockerfile y Docker Compose para Node.js, Python (uv), Bun y Go.",
            "comandos_clave": ["docker compose exec app pnpm test", "docker compose exec app python main.py"],
            "ejemplo_codigo": "FROM oven/bun:latest"
        },
        {
            "order": 7,
            "slug": "07-stack-completo",
            "title": "07. Stack Completo: Zsh + Mise + Nvim + Docker",
            "que_resuelve": "Orquesta todo tu entorno de desarrollo senior unificando scripts en mise tasks con Docker Compose.",
            "comandos_clave": ["mise run dev", "mise run db:reset"],
            "ejemplo_codigo": "[tasks.dev]\nrun = \"docker compose up -d && pnpm dev\""
        }
    ]
}

db_path = os.path.join(data_dir, "docker_db.json")
with open(db_path, "w", encoding="utf-8") as f:
    json.dump(docker_db, f, ensure_ascii=False, indent=2)

print("data/docker_db.json generado con éxito.")
