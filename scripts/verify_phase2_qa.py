import urllib.request
import subprocess
import os
import json
import time

BASE_URL = "http://localhost:4321"
CHROME = os.environ.get("CHROME_BIN", "chromium")
os.makedirs("docs/screenshots", exist_ok=True)

print("--- 1. Verificando Feed RSS y Robots.txt en Local ---")
req = urllib.request.urlopen(f"{BASE_URL}/rss.xml")
rss_xml = req.read().decode('utf-8')
assert req.status == 200, "Error en rss.xml"
assert "<title>Dev Env Pro" in rss_xml, "Título de RSS no encontrado"
assert "git-lazygit" in rss_xml, "Módulos de git no encontrados en RSS"
print(f"✓ RSS XML verificado con éxito ({len(rss_xml)} bytes)")

req_robots = urllib.request.urlopen(f"{BASE_URL}/robots.txt")
robots_txt = req_robots.read().decode('utf-8')
assert req_robots.status == 200, "Error en robots.txt"
assert "sitemap-index.xml" in robots_txt, "Sitemap en robots.txt no encontrado"
print(f"✓ Robots.txt verificado con éxito")

print("\n--- 2. Verificando Páginas de la Nueva Guía Git Pro + Lazygit ---")
PAGES = [
    {
        "url": f"{BASE_URL}/guias/git-lazygit/01-modelo-mental-git",
        "name": "git-01-modelo-mental.png",
        "text": "Modelo de Objetos"
    },
    {
        "url": f"{BASE_URL}/guias/git-lazygit/02-flujo-diario-lazygit",
        "name": "git-02-lazygit-workflow.png",
        "text": "Swimlane Lazygit"
    }
]

for p in PAGES:
    req = urllib.request.urlopen(p["url"])
    html = req.read().decode('utf-8')
    assert req.status == 200, f"Error HTTP {req.status} for {p['url']}"
    assert p["text"] in html, f"Texto del diagrama no encontrado en {p['url']}"
    print(f"✓ HTML y DOM de {p['url']} verificados")

    out_file = os.path.join("docs/screenshots", p["name"])
    cmd = [
        CHROME,
        "--headless",
        f"--screenshot={out_file}",
        "--window-size=1280,2400",
        "--hide-scrollbars",
        p["url"]
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    assert res.returncode == 0, f"Error tomando screenshot: {res.stderr}"
    print(f"✓ Screenshot guardado: {out_file} ({os.path.getsize(out_file)} bytes)")

print("\n--- 3. Verificando Interacción del Buscador con Node Playwright ---")
playwright_script = """
const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.launch({
    executablePath: os.environ.get("CHROME_BIN", "chromium"),
    headless: true
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
  console.log('Página principal cargada');

  // Abrir buscador con atajo o click
  const searchBtn = await page.waitForSelector('button[aria-label="Buscar en las guías"]');
  await searchBtn.click();
  console.log('Modal de búsqueda abierto');

  await page.waitForSelector('input[placeholder*="Buscar por comando"]');
  await page.fill('input[placeholder*="Buscar por comando"]', 'rebase');
  
  await page.waitForTimeout(300); // esperar debouncing
  
  const results = await page.$$('li a');
  console.log(`Resultados encontrados para "rebase": ${results.length}`);
  if (results.length === 0) {
    throw new Error('No se obtuvieron resultados en la búsqueda');
  }

  await page.screenshot({ path: 'docs/screenshots/buscador-modal.png' });
  console.log('✓ Screenshot guardado: docs/screenshots/buscador-modal.png');

  await browser.close();
})();
"""

with open("scripts/test_search_playwright.js", "w", encoding="utf-8") as f:
    f.write(playwright_script)

res = subprocess.run(["node", "scripts/test_search_playwright.js"], capture_output=True, text=True)
print(res.stdout)
if res.returncode != 0:
    print(f"Error en test de búsqueda: {res.stderr}")
    exit(1)

print("\n✓ ¡Fase 4 QA Local completada con éxito al 100%!")
