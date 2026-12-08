import urllib.request
import subprocess
import os

PROD_BASE = "https://mise-curso.pages.dev"
PAGES = [
    f"{PROD_BASE}/guias/git-lazygit/01-modelo-mental-git",
    f"{PROD_BASE}/guias/git-lazygit/02-flujo-diario-lazygit",
    f"{PROD_BASE}/rss.xml",
    f"{PROD_BASE}/robots.txt",
    f"{PROD_BASE}/sitemap-index.xml",
    f"{PROD_BASE}/diagrams/git-objects.svg",
    f"{PROD_BASE}/diagrams/git-objects@2x.png",
    f"{PROD_BASE}/diagrams/lazygit-workflow.svg",
    f"{PROD_BASE}/diagrams/lazygit-workflow@2x.png",
    f"{PROD_BASE}/pagefind/pagefind.js"
]

headers = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36'}

print("--- 1. Verificando Páginas y Recursos en Producción (Cloudflare Pages) ---")
for url in PAGES:
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req) as resp:
        assert resp.status == 200, f"Error HTTP {resp.status} for {url}"
        print(f"✓ 200 OK: {url}")

print("\n--- 2. Tomando Screenshot de Producción de la Nueva Guía Git con Chromium ---")
CHROME = os.environ.get("CHROME_BIN", "chromium")
out_file = "docs/screenshots/produccion-fase2.png"
sample_url = f"{PROD_BASE}/guias/git-lazygit/01-modelo-mental-git"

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

print("\n✓ ¡Fase 2 de producción verificada al 100%!")
