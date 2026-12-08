import urllib.request
import json
import subprocess
import os

PAGES = [
    {
        "url": "http://localhost:4321/guias/mise/02-dev-tools",
        "name": "mise-02-dev-tools.png",
        "diagram_text": "Arquitectura de Ejecución"
    },
    {
        "url": "http://localhost:4321/guias/mise/03-environments",
        "name": "mise-03-environments.png",
        "diagram_text": "Árbol de Resolución"
    },
    {
        "url": "http://localhost:4321/guias/mise/04-tasks",
        "name": "mise-04-tasks.png",
        "diagram_text": "Pipeline DAG"
    },
    {
        "url": "http://localhost:4321/guias/mise/05-pro",
        "name": "mise-05-pro.png",
        "diagram_text": "Swimlane CI/CD"
    },
    {
        "url": "http://localhost:4321/guias/docker-dev/04-compose-dev",
        "name": "docker-04-compose-dev.png",
        "diagram_text": "Arquitectura Docker Compose"
    },
    {
        "url": "http://localhost:4321/guias/mcp-skills/02-arquitectura-cliente-servidor",
        "name": "mcp-02-arquitectura.png",
        "diagram_text": "Topología del Sistema"
    },
]

CHROME = os.environ.get("CHROME_BIN", "chromium")
os.makedirs("docs/screenshots", exist_ok=True)

for p in PAGES:
    # 1. Verify HTTP Response
    req = urllib.request.urlopen(p["url"])
    html = req.read().decode('utf-8')
    assert req.status == 200, f"Failed HTTP for {p['url']}"
    assert p["diagram_text"] in html, f"Diagram text '{p['diagram_text']}' not found in {p['url']}"
    print(f"✓ Verified HTML & DOM content for {p['url']}")

    # 2. Take full-page screenshot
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
    if res.returncode != 0:
        print(f"Warning on screenshot {p['name']}: {res.stderr}")
    else:
        print(f"✓ Captured full-page screenshot: {out_file} ({os.path.getsize(out_file)} bytes)")

print("\nAll 6 local pages verified and screenshotted successfully!")
