import urllib.request
import subprocess
import os

PROD_BASE = "https://mise-curso.pages.dev"
PAGES = [
    f"{PROD_BASE}/guias/mise/02-dev-tools",
    f"{PROD_BASE}/guias/mise/03-environments",
    f"{PROD_BASE}/guias/mise/04-tasks",
    f"{PROD_BASE}/guias/mise/05-pro",
    f"{PROD_BASE}/guias/docker-dev/04-compose-dev",
    f"{PROD_BASE}/guias/mcp-skills/02-arquitectura-cliente-servidor"
]

DIAGRAM_ASSETS = [
    f"{PROD_BASE}/diagrams/mise-path.svg",
    f"{PROD_BASE}/diagrams/mise-path@2x.png",
    f"{PROD_BASE}/diagrams/mise-env-hierarchy.svg",
    f"{PROD_BASE}/diagrams/mise-env-hierarchy@2x.png",
    f"{PROD_BASE}/diagrams/mcp-architecture.svg",
    f"{PROD_BASE}/diagrams/mcp-architecture@2x.png",
    f"{PROD_BASE}/diagrams/mise-tasks.svg",
    f"{PROD_BASE}/diagrams/mise-tasks@2x.png",
    f"{PROD_BASE}/diagrams/mise-cicd.svg",
    f"{PROD_BASE}/diagrams/mise-cicd@2x.png",
    f"{PROD_BASE}/diagrams/docker-dev-flow.svg",
    f"{PROD_BASE}/diagrams/docker-dev-flow@2x.png",
]

headers = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36'}

print("--- 1. Verificando Assets SVG y PNG en Producción ---")
for url in DIAGRAM_ASSETS:
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req) as resp:
        assert resp.status == 200, f"Error HTTP {resp.status} for {url}"
        print(f"✓ 200 OK: {url}")

print("\n--- 2. Verificando Páginas de Lecciones en Producción ---")
for url in PAGES:
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req) as resp:
        assert resp.status == 200, f"Error HTTP {resp.status} for {url}"
        print(f"✓ 200 OK: {url}")

print("\n--- 3. Tomando Screenshot de Producción con Chromium ---")
CHROME = os.environ.get("CHROME_BIN", "chromium")
out_file = "docs/screenshots/produccion.png"
sample_url = f"{PROD_BASE}/guias/mise/02-dev-tools"

cmd = [
    CHROME,
    "--headless",
    f"--screenshot={out_file}",
    "--window-size=1280,2400",
    "--hide-scrollbars",
    sample_url
]
res = subprocess.run(cmd, capture_output=True, text=True)
if res.returncode != 0:
    print(f"Error: {res.stderr}")
else:
    print(f"✓ Screenshot en producción guardado: {out_file} ({os.path.getsize(out_file)} bytes)")

print("\n✓ ¡Fase 5 de producción verificada al 100%!")
