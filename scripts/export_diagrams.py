import os
import subprocess

DIAGRAMS = [
    {
        "id": "mise-path",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 520" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="520" rx="16" fill="url(#bg-grad)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="170" height="26" rx="6" fill="#22D3EE" fill-opacity="0.1" stroke="#22D3EE" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#22D3EE" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">ARQUITECTURA DE EJECUCIÓN</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">mise (Inyección Directa en PATH) vs Shims Tradicionales</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="120" width="455" height="360" rx="12" fill="#141113" stroke="#4c1d24" stroke-width="1.5"/>
  <text x="50" y="150" fill="#fb7185" font-family="monospace" font-size="13" font-weight="bold">1. Gestores Tradicionales (nvm / asdf)</text>
  <rect x="370" y="136" width="95" height="20" rx="4" fill="#e11d48" fill-opacity="0.15" stroke="#e11d48" stroke-opacity="0.3"/>
  <text x="378" y="150" fill="#fda4af" font-family="monospace" font-size="10">+80ms overhead</text>

  <rect x="50" y="175" width="415" height="55" rx="8" fill="#18181F" stroke="#27272a"/>
  <text x="65" y="195" fill="#71717a" font-family="monospace" font-size="11">Terminal Shell</text>
  <text x="65" y="215" fill="#f4f4f5" font-family="monospace" font-size="13" font-weight="bold">$ node app.js</text>

  <path d="M 257 235 L 257 255 M 252 250 L 257 255 L 262 250" stroke="#f43f5e" stroke-width="2" fill="none"/>

  <rect x="50" y="260" width="415" height="85" rx="8" fill="#201015" stroke="#881337"/>
  <text x="65" y="280" fill="#fb7185" font-family="monospace" font-size="11" font-weight="bold">⚠️ Interceptor Shim (Bash Wrapper)</text>
  <text x="65" y="300" fill="#a1a1aa" font-family="monospace" font-size="11">Ejecutable en PATH: ~/.asdf/shims/node</text>
  <text x="65" y="325" fill="#71717a" font-family="monospace" font-size="10">Evalúa versiones → Llama sub-shell → Parsea .tool-versions</text>

  <path d="M 257 350 L 257 370 M 252 365 L 257 370 L 262 365" stroke="#f43f5e" stroke-width="2" fill="none"/>

  <rect x="50" y="375" width="415" height="55" rx="8" fill="#18181F" stroke="#27272a"/>
  <text x="65" y="395" fill="#71717a" font-family="monospace" font-size="11">Binario Real (Destino)</text>
  <text x="65" y="415" fill="#a1a1aa" font-family="monospace" font-size="12">/usr/local/Cellar/node/24/bin/node</text>

  <text x="50" y="460" fill="#9f1239" font-family="monospace" font-size="11">❌ Overhead acumulativo en scripts CI y terminal interactiva.</text>

  <rect x="515" y="120" width="455" height="360" rx="12" fill="#0c1822" stroke="#22D3EE" stroke-width="1.5"/>
  <circle cx="535" cy="146" r="4" fill="#22D3EE"/>
  <text x="548" y="150" fill="#22D3EE" font-family="monospace" font-size="13" font-weight="bold">2. mise (Rust Core Shimless)</text>
  <rect x="850" y="136" width="105" height="20" rx="4" fill="#A3E635" fill-opacity="0.15" stroke="#A3E635" stroke-opacity="0.3"/>
  <text x="858" y="150" fill="#A3E635" font-family="monospace" font-size="10">⚡ 0.01ms (Zero)</text>

  <rect x="535" y="175" width="415" height="75" rx="8" fill="#102230" stroke="#22D3EE" stroke-opacity="0.4"/>
  <text x="550" y="195" fill="#22D3EE" font-family="monospace" font-size="11" font-weight="bold">Hook de Shell al hacer `cd` (Rust Nativo)</text>
  <text x="550" y="215" fill="#e4e4e7" font-family="monospace" font-size="11">$PATH mutado instantáneamente al cambiar de carpeta:</text>
  <text x="550" y="235" fill="#A3E635" font-family="monospace" font-size="10">PATH="~/.local/share/mise/installs/node/24/bin:$PATH"</text>

  <path d="M 742 255 L 742 285 M 737 280 L 742 285 L 747 280" stroke="#A3E635" stroke-width="2.5" fill="none"/>
  <text x="755" y="274" fill="#A3E635" font-family="monospace" font-size="10" font-weight="bold">INVOCACIÓN DIRECTA</text>

  <rect x="535" y="290" width="415" height="110" rx="8" fill="#102518" stroke="#A3E635" stroke-opacity="0.6"/>
  <text x="550" y="315" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">✓ Ejecución Nativa Directa de Binario</text>
  <text x="550" y="340" fill="#ffffff" font-family="monospace" font-size="13" font-weight="bold">$ node app.js <tspan fill="#71717a">→ corre ejecutable directo</tspan></text>
  <text x="550" y="365" fill="#a1a1aa" font-family="monospace" font-size="11">Cero wrappers bash. Máximo rendimiento C/Rust.</text>
  <text x="550" y="385" fill="#22D3EE" font-family="monospace" font-size="10">Optimizado para compilaciones monorepo y CI ultrarrápido.</text>

  <text x="535" y="460" fill="#22D3EE" font-family="monospace" font-size="11">✓ Tu shell nunca se congela y los comandos corren sin latencia.</text>
</svg>"""
    },
    {
        "id": "mise-env-hierarchy",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="560" rx="16" fill="url(#bg-grad-2)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="150" height="26" rx="6" fill="#A3E635" fill-opacity="0.1" stroke="#A3E635" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#A3E635" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">ÁRBOL DE RESOLUCIÓN</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Orden de Precedencia de Entornos y Archivos de Configuración</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <line x1="60" y1="130" x2="60" y2="460" stroke="#22D3EE" stroke-width="3" stroke-dasharray="4 4"/>

  <rect x="90" y="120" width="880" height="70" rx="8" fill="#121217" stroke="#3f3f46"/>
  <circle cx="60" cy="155" r="10" fill="#18181b" stroke="#71717a" stroke-width="2"/>
  <text x="56" y="159" fill="#e4e4e7" font-family="monospace" font-size="11" font-weight="bold">1</text>
  <text x="110" y="145" fill="#ffffff" font-family="monospace" font-size="13" font-weight="bold">1. Configuración Global (~/.config/mise/config.toml)</text>
  <text x="110" y="165" fill="#a1a1aa" font-family="monospace" font-size="11">Herramientas base del sistema: node = "24", python = "3.13"</text>
  <rect x="830" y="132" width="125" height="22" rx="4" fill="#27272a" stroke="#52525b"/>
  <text x="840" y="147" fill="#a1a1aa" font-family="monospace" font-size="10">Base del Sistema</text>

  <rect x="90" y="205" width="880" height="70" rx="8" fill="#0e1620" stroke="#164e63"/>
  <circle cx="60" cy="240" r="10" fill="#082f49" stroke="#06b6d4" stroke-width="2"/>
  <text x="56" y="244" fill="#e4e4e7" font-family="monospace" font-size="11" font-weight="bold">2</text>
  <text x="110" y="230" fill="#22d3ee" font-family="monospace" font-size="13" font-weight="bold">2. Configuración de Workspace (~/work/.mise.toml)</text>
  <text x="110" y="250" fill="#a1a1aa" font-family="monospace" font-size="11">Heredada en subcarpetas de trabajo: AWS_PROFILE = "corp", terraform = "1.9"</text>
  <rect x="830" y="217" width="125" height="22" rx="4" fill="#083344" stroke="#0e7490"/>
  <text x="840" y="232" fill="#22d3ee" font-family="monospace" font-size="10">Cascada Jerárquica</text>

  <rect x="90" y="290" width="880" height="70" rx="8" fill="#0e1c12" stroke="#166534"/>
  <circle cx="60" cy="325" r="10" fill="#052e16" stroke="#22c55e" stroke-width="2"/>
  <text x="56" y="329" fill="#e4e4e7" font-family="monospace" font-size="11" font-weight="bold">3</text>
  <text x="110" y="315" fill="#a3e635" font-family="monospace" font-size="13" font-weight="bold">3. Configuración de Proyecto (./mise.toml)</text>
  <text x="110" y="335" fill="#a1a1aa" font-family="monospace" font-size="11">Overrides específicos del repo: node = "22.4.0", DATABASE_URL = "postgres://..."</text>
  <rect x="830" y="302" width="125" height="22" rx="4" fill="#052e16" stroke="#15803d"/>
  <text x="840" y="317" fill="#a3e635" font-family="monospace" font-size="10">Alta Prioridad</text>

  <rect x="90" y="375" width="880" height="70" rx="8" fill="#200e18" stroke="#831843"/>
  <circle cx="60" cy="410" r="10" fill="#4c0519" stroke="#f43f5e" stroke-width="2"/>
  <text x="56" y="414" fill="#e4e4e7" font-family="monospace" font-size="11" font-weight="bold">4</text>
  <text x="110" y="400" fill="#f472b6" font-family="monospace" font-size="13" font-weight="bold">4. Flags CLI y Variables de Sesión (MISE_NODE_VERSION=20 mise run)</text>
  <text x="110" y="420" fill="#a1a1aa" font-family="monospace" font-size="11">Precedencia absoluta: sobrescribe cualquier archivo previo.</text>
  <rect x="830" y="387" width="125" height="22" rx="4" fill="#4c0519" stroke="#be123c"/>
  <text x="840" y="402" fill="#f472b6" font-family="monospace" font-size="10">Máxima Prioridad</text>

  <text x="90" y="485" fill="#a1a1aa" font-family="monospace" font-size="11">💡 <tspan fill="#A3E635">Regla de oro:</tspan> El archivo más cercano al directorio de trabajo actual tiene precedencia sobre los superiores.</text>
</svg>"""
    },
    {
        "id": "mcp-architecture",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 580" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="580" rx="16" fill="url(#bg-grad-3)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="160" height="26" rx="6" fill="#F472B6" fill-opacity="0.1" stroke="#F472B6" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#F472B6" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">TOPOLOGÍA DEL SISTEMA</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Arquitectura Cliente-Servidor de Model Context Protocol (MCP)</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="120" width="280" height="400" rx="12" fill="#0d1822" stroke="#22D3EE" stroke-width="1.5"/>
  <text x="50" y="150" fill="#22D3EE" font-family="monospace" font-size="14" font-weight="bold">MCP HOST / CLIENT</text>
  <text x="50" y="170" fill="#a1a1aa" font-family="monospace" font-size="11">Claude Desktop / Claude Code</text>

  <rect x="50" y="195" width="240" height="90" rx="8" fill="#132330" stroke="#0e7490"/>
  <text x="65" y="220" fill="#ffffff" font-family="monospace" font-size="12" font-weight="bold">LLM Brain (Claude 3.5)</text>
  <text x="65" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Decide llamadas a herramientas</text>
  <text x="65" y="265" fill="#22d3ee" font-family="monospace" font-size="10">Interpreta resultados y contextos</text>

  <rect x="50" y="305" width="240" height="80" rx="8" fill="#132330" stroke="#0e7490"/>
  <text x="65" y="330" fill="#ffffff" font-family="monospace" font-size="12" font-weight="bold">Protocol Client</text>
  <text x="65" y="355" fill="#a1a1aa" font-family="monospace" font-size="10">Gestión de lifecycle y transporte</text>
  <text x="65" y="375" fill="#22d3ee" font-family="monospace" font-size="10">JSON-RPC 2.0 Parser</text>

  <rect x="330" y="120" width="280" height="400" rx="12" fill="#181318" stroke="#F472B6" stroke-width="1.5"/>
  <text x="350" y="150" fill="#F472B6" font-family="monospace" font-size="14" font-weight="bold">TRANSPORTE JSON-RPC</text>
  <text x="350" y="170" fill="#a1a1aa" font-family="monospace" font-size="11">Canales Seguros y Aislados</text>

  <rect x="350" y="195" width="240" height="90" rx="8" fill="#251220" stroke="#be185d"/>
  <text x="365" y="220" fill="#f472b6" font-family="monospace" font-size="12" font-weight="bold">stdio (Local)</text>
  <text x="365" y="245" fill="#ffffff" font-family="monospace" font-size="11">stdin / stdout pipes</text>
  <text x="365" y="268" fill="#fda4af" font-family="monospace" font-size="10">Ultra-seguro, procesos hijos</text>

  <rect x="350" y="305" width="240" height="80" rx="8" fill="#251220" stroke="#be185d"/>
  <text x="365" y="330" fill="#f472b6" font-family="monospace" font-size="12" font-weight="bold">SSE (Server-Sent Events)</text>
  <text x="365" y="355" fill="#ffffff" font-family="monospace" font-size="11">HTTP Streaming + POST</text>
  <text x="365" y="375" fill="#fda4af" font-family="monospace" font-size="10">Servicios remotos / Nube</text>

  <rect x="630" y="120" width="340" height="400" rx="12" fill="#0d1c12" stroke="#A3E635" stroke-width="1.5"/>
  <text x="650" y="150" fill="#A3E635" font-family="monospace" font-size="14" font-weight="bold">MCP SERVERS (3 CAPACIDADES)</text>
  <text x="650" y="170" fill="#a1a1aa" font-family="monospace" font-size="11">Herramientas y Contexto del Mundo Real</text>

  <rect x="650" y="195" width="300" height="60" rx="8" fill="#132818" stroke="#15803d"/>
  <text x="665" y="220" fill="#a3e635" font-family="monospace" font-size="12" font-weight="bold">1. Tools (Acciones)</text>
  <text x="665" y="240" fill="#d4d4d8" font-family="monospace" font-size="10">Ejecuta comandos CLI, queries SQL, APIs</text>

  <rect x="650" y="270" width="300" height="60" rx="8" fill="#132818" stroke="#15803d"/>
  <text x="665" y="295" fill="#a3e635" font-family="monospace" font-size="12" font-weight="bold">2. Resources (Datos pasivos)</text>
  <text x="665" y="315" fill="#d4d4d8" font-family="monospace" font-size="10">Archivos, schemas de BD, logs del sistema</text>

  <rect x="650" y="345" width="300" height="60" rx="8" fill="#132818" stroke="#15803d"/>
  <text x="665" y="370" fill="#a3e635" font-family="monospace" font-size="12" font-weight="bold">3. Prompts (Templates)</text>
  <text x="665" y="390" fill="#d4d4d8" font-family="monospace" font-size="10">Instrucciones estructuradas reutilizables</text>

  <text x="30" y="550" fill="#a1a1aa" font-family="monospace" font-size="11">✓ Estandarizado por Anthropic: conecta cualquier LLM con tus herramientas locales sin código propietario.</text>
</svg>"""
    },
    {
        "id": "mise-tasks",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 540" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-tasks" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="540" rx="16" fill="url(#bg-tasks)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="150" height="26" rx="6" fill="#22D3EE" fill-opacity="0.1" stroke="#22D3EE" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#22D3EE" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">PIPELINE DAG</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Árbol de Dependencias y Ejecución en Paralelo con mise tasks</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="210" width="200" height="90" rx="10" fill="#121217" stroke="#3f3f46" stroke-width="1.5"/>
  <text x="45" y="235" fill="#a1a1aa" font-family="monospace" font-size="11">FASE 0: INICIO</text>
  <text x="45" y="260" fill="#ffffff" font-family="monospace" font-size="14" font-weight="bold">mise run test</text>
  <text x="45" y="280" fill="#22D3EE" font-family="monospace" font-size="10">Resuelve el grafo DAG</text>

  <line x1="230" y1="255" x2="290" y2="175" stroke="#22D3EE" stroke-width="2"/>
  <line x1="230" y1="255" x2="290" y2="335" stroke="#22D3EE" stroke-width="2"/>

  <rect x="290" y="130" width="300" height="90" rx="10" fill="#0d1822" stroke="#22D3EE" stroke-width="1.5"/>
  <text x="305" y="155" fill="#22D3EE" font-family="monospace" font-size="11">PARALELO A (depends = [])</text>
  <text x="305" y="180" fill="#ffffff" font-family="monospace" font-size="14" font-weight="bold">task:lint:biome</text>
  <text x="305" y="200" fill="#a1a1aa" font-family="monospace" font-size="10">biome check ./src</text>

  <rect x="290" y="290" width="300" height="90" rx="10" fill="#0d1822" stroke="#22D3EE" stroke-width="1.5"/>
  <text x="305" y="315" fill="#22D3EE" font-family="monospace" font-size="11">PARALELO B (depends = [])</text>
  <text x="305" y="340" fill="#ffffff" font-family="monospace" font-size="14" font-weight="bold">task:typecheck:tsc</text>
  <text x="305" y="360" fill="#a1a1aa" font-family="monospace" font-size="10">tsc --noEmit</text>

  <line x1="590" y1="175" x2="670" y2="255" stroke="#A3E635" stroke-width="2"/>
  <line x1="590" y1="335" x2="670" y2="255" stroke="#A3E635" stroke-width="2"/>

  <rect x="670" y="185" width="290" height="140" rx="10" fill="#0e1f14" stroke="#A3E635" stroke-width="2"/>
  <text x="685" y="215" fill="#A3E635" font-family="monospace" font-size="11" font-weight="bold">FASE 2: CONVERGENCIA</text>
  <text x="685" y="240" fill="#ffffff" font-family="monospace" font-size="14" font-weight="bold">task:test:unit (vitest)</text>
  <text x="685" y="265" fill="#d4d4d8" font-family="monospace" font-size="11">depends = ["lint", "typecheck"]</text>
  <text x="685" y="295" fill="#A3E635" font-family="monospace" font-size="11">✓ Se ejecuta solo si A y B pasaron</text>

  <rect x="30" y="440" width="930" height="60" rx="8" fill="#121217" stroke="#27272a"/>
  <text x="45" y="475" fill="#A3E635" font-family="monospace" font-size="11">⚡ <tspan fill="#EDEDEF">Aceleración Multi-Core:</tspan> mise analiza el árbol topológico y aprovecha el 100% de los cores de tu CPU sin instalar Make ni scripts bash lentos.</text>
</svg>"""
    },
    {
        "id": "mise-cicd",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 540" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-cicd" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="540" rx="16" fill="url(#bg-cicd)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="150" height="26" rx="6" fill="#A3E635" fill-opacity="0.1" stroke="#A3E635" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#A3E635" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">SWIMLANE CI/CD</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Pipeline CI con jdx/mise-action y Caché de Herramientas</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="125" width="220" height="320" rx="10" fill="#121217" stroke="#3f3f46"/>
  <text x="45" y="155" fill="#a1a1aa" font-family="monospace" font-size="12" font-weight="bold">1. Runner Setup</text>
  <rect x="45" y="180" width="190" height="60" rx="6" fill="#18181F" stroke="#27272a"/>
  <text x="55" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">actions/checkout</text>
  <text x="55" y="225" fill="#71717a" font-family="monospace" font-size="10">Clona repo & .mise.toml</text>

  <rect x="270" y="125" width="220" height="320" rx="10" fill="#0d1c12" stroke="#A3E635"/>
  <text x="285" y="155" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">2. jdx/mise-action</text>
  <rect x="285" y="180" width="190" height="90" rx="6" fill="#132818" stroke="#15803d"/>
  <text x="295" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Auto-Install Tools</text>
  <text x="295" y="225" fill="#A3E635" font-family="monospace" font-size="10">Node 24 + Python 3.13</text>
  <text x="295" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Caché GitHub Actions</text>

  <rect x="510" y="125" width="220" height="320" rx="10" fill="#0d1822" stroke="#22D3EE"/>
  <text x="525" y="155" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="bold">3. mise run ci</text>
  <rect x="525" y="180" width="190" height="90" rx="6" fill="#102230" stroke="#0e7490"/>
  <text x="535" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Ejecuta Tasks</text>
  <text x="535" y="225" fill="#22D3EE" font-family="monospace" font-size="10">Lint + Tests en paralelo</text>
  <text x="535" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Mismo script que local</text>

  <rect x="750" y="125" width="220" height="320" rx="10" fill="#1c0f18" stroke="#F472B6"/>
  <text x="765" y="155" fill="#F472B6" font-family="monospace" font-size="12" font-weight="bold">4. Artifacts & Deploy</text>
  <rect x="765" y="180" width="190" height="90" rx="6" fill="#251220" stroke="#be185d"/>
  <text x="775" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Build & Release</text>
  <text x="775" y="225" fill="#F472B6" font-family="monospace" font-size="10">Despliegue a Pages / Edge</text>
  <text x="775" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Sin desfase de versiones</text>

  <text x="30" y="490" fill="#a1a1aa" font-family="monospace" font-size="11">✓ Idéntico en local y en la nube: La versión de Node/Python que corre en tu laptop es exactamente la misma que corre en GitHub Actions.</text>
</svg>"""
    },
    {
        "id": "docker-dev-flow",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-docker" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="560" rx="16" fill="url(#bg-docker)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="180" height="26" rx="6" fill="#22D3EE" fill-opacity="0.1" stroke="#22D3EE" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#22D3EE" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">ARQUITECTURA COMPOSE</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Red Local, Bind Mounts y Hot Reload en Docker</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="125" width="455" height="340" rx="12" fill="#121217" stroke="#3f3f46"/>
  <text x="50" y="155" fill="#EDEDEF" font-family="monospace" font-size="13" font-weight="bold">Host (Tu Máquina / Neovim / VS Code)</text>

  <rect x="50" y="180" width="415" height="70" rx="8" fill="#18181F" stroke="#27272a"/>
  <text x="65" y="205" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="bold">📁 Código Fuente Local (./src)</text>
  <text x="65" y="225" fill="#a1a1aa" font-family="monospace" font-size="10">Editado con tu IDE favorito con latencia cero.</text>

  <rect x="50" y="270" width="415" height="70" rx="8" fill="#18181F" stroke="#27272a"/>
  <text x="65" y="295" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">🚀 mise tasks / docker compose up</text>
  <text x="65" y="315" fill="#a1a1aa" font-family="monospace" font-size="10">Levanta App + Postgres + Redis en 2 segundos.</text>

  <rect x="515" y="125" width="455" height="340" rx="12" fill="#0d1822" stroke="#22D3EE" stroke-width="1.5"/>
  <text x="535" y="155" fill="#22D3EE" font-family="monospace" font-size="13" font-weight="bold">Docker Bridge Network (app-network)</text>

  <rect x="535" y="180" width="415" height="70" rx="8" fill="#102230" stroke="#0e7490"/>
  <text x="550" y="205" fill="#ffffff" font-family="monospace" font-size="12" font-weight="bold">Contenedor: Node / Bun Web App</text>
  <text x="550" y="225" fill="#22D3EE" font-family="monospace" font-size="10">Bind Mount: ./src:/app/src (Hot Reload Vite)</text>

  <rect x="535" y="270" width="415" height="70" rx="8" fill="#102230" stroke="#0e7490"/>
  <text x="550" y="295" fill="#ffffff" font-family="monospace" font-size="12" font-weight="bold">Contenedor: PostgreSQL 17</text>
  <text x="550" y="315" fill="#A3E635" font-family="monospace" font-size="10">Named Volume: pg_data:/var/lib/postgresql/data</text>

  <text x="30" y="505" fill="#22D3EE" font-family="monospace" font-size="11">✓ Hot-reload instantáneo: Modificas en tu máquina, se refleja de inmediato en el contenedor sin reconstruir la imagen.</text>
</svg>"""
    },
    {
        "id": "git-objects",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-git-obj" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="560" rx="16" fill="url(#bg-git-obj)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="170" height="26" rx="6" fill="#22D3EE" fill-opacity="0.1" stroke="#22D3EE" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#22D3EE" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">MODELO DE OBJETOS</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Estructura Interna de Git: Blobs, Trees, Commits, Refs &amp; Worktrees</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="120" width="455" height="100" rx="8" fill="#121217" stroke="#3f3f46"/>
  <text x="45" y="145" fill="#ffffff" font-family="monospace" font-size="12" font-weight="bold">1. Working Directory (Disco)</text>
  <text x="45" y="165" fill="#a1a1aa" font-family="monospace" font-size="11">Archivos modificados en tu editor local (src/index.ts)</text>
  <text x="45" y="195" fill="#71717a" font-family="monospace" font-size="10">Estado: Untracked / Modified</text>

  <rect x="515" y="120" width="455" height="100" rx="8" fill="#0d1822" stroke="#22D3EE"/>
  <text x="530" y="145" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="bold">2. Staging Area (.git/index)</text>
  <text x="530" y="165" fill="#d4d4d8" font-family="monospace" font-size="11">Snapshot preparado mediante `git add`</text>
  <text x="530" y="195" fill="#22D3EE" font-family="monospace" font-size="10">Calcula los hashes SHA y arma el árbol</text>

  <rect x="30" y="240" width="940" height="150" rx="10" fill="#0d1c12" stroke="#A3E635" stroke-width="1.5"/>
  <text x="45" y="265" fill="#A3E635" font-family="monospace" font-size="13" font-weight="bold">GIT OBJECT STORE (.git/objects/ - Base de datos inmutable direccionada por contenido)</text>
  
  <rect x="45" y="280" width="280" height="90" rx="6" fill="#102518" stroke="#15803d"/>
  <text x="60" y="305" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="bold">📄 BLOB</text>
  <text x="60" y="325" fill="#a1a1aa" font-family="monospace" font-size="10">Bytes del archivo comprimidos</text>
  <text x="60" y="345" fill="#71717a" font-family="monospace" font-size="9">hash: e69de29bb2d1...</text>

  <rect x="360" y="280" width="280" height="90" rx="6" fill="#102518" stroke="#15803d"/>
  <text x="375" y="305" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">🌳 TREE</text>
  <text x="375" y="325" fill="#a1a1aa" font-family="monospace" font-size="10">Directorios y permisos (chmod)</text>
  <text x="375" y="345" fill="#71717a" font-family="monospace" font-size="9">100644 blob e69d... index.ts</text>

  <rect x="675" y="280" width="280" height="90" rx="6" fill="#102518" stroke="#15803d"/>
  <text x="690" y="305" fill="#F472B6" font-family="monospace" font-size="12" font-weight="bold">📦 COMMIT</text>
  <text x="690" y="325" fill="#a1a1aa" font-family="monospace" font-size="10">Snapshot, Root Tree, Parent, Autor</text>
  <text x="690" y="345" fill="#71717a" font-family="monospace" font-size="9">tree d4e8... parent 9f2c...</text>

  <rect x="30" y="410" width="455" height="100" rx="8" fill="#121226" stroke="#4338ca"/>
  <text x="45" y="435" fill="#a5b4fc" font-family="monospace" font-size="12" font-weight="bold">🏷️ Refs &amp; HEAD (.git/refs/)</text>
  <text x="45" y="455" fill="#d4d4d8" font-family="monospace" font-size="11">Punteros ligeros a commits: HEAD → refs/heads/main</text>
  <text x="45" y="485" fill="#a5b4fc" font-family="monospace" font-size="10">Cambiar de rama solo actualiza 40 bytes de texto.</text>

  <rect x="515" y="410" width="455" height="100" rx="8" fill="#1c0f18" stroke="#F472B6"/>
  <text x="530" y="435" fill="#F472B6" font-family="monospace" font-size="12" font-weight="bold">🌲 Git Worktrees (git worktree add)</text>
  <text x="530" y="455" fill="#d4d4d8" font-family="monospace" font-size="11">Múltiples ramas activas simultáneamente en disco</text>
  <text x="530" y="485" fill="#F472B6" font-family="monospace" font-size="10">Comparten la misma base de datos .git sin duplicar descargas.</text>
</svg>"""
    },
    {
        "id": "lazygit-workflow",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-lazy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="560" rx="16" fill="url(#bg-lazy)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="170" height="26" rx="6" fill="#F472B6" fill-opacity="0.1" stroke="#F472B6" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#F472B6" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">SWIMLANE LAZYGIT</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Flujo de Trabajo Diario: De Staging a Rebase y Bisect con Lazygit</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="125" width="220" height="340" rx="10" fill="#0d1822" stroke="#22D3EE"/>
  <text x="45" y="155" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="bold">1. Files: Hunk Staging</text>
  <rect x="45" y="180" width="190" height="90" rx="6" fill="#102230" stroke="#0e7490"/>
  <text x="55" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Atajo: [Espacio] o [v]</text>
  <text x="55" y="225" fill="#22D3EE" font-family="monospace" font-size="10">Selecciona líneas exactas</text>
  <text x="55" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Cero código sucio</text>

  <rect x="270" y="125" width="220" height="340" rx="10" fill="#0d1c12" stroke="#A3E635"/>
  <text x="285" y="155" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">2. Commits Atómicos</text>
  <rect x="285" y="180" width="190" height="90" rx="6" fill="#132818" stroke="#15803d"/>
  <text x="295" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Atajo: [c] o [A]</text>
  <text x="295" y="225" fill="#A3E635" font-family="monospace" font-size="10">Mensajes convencionales</text>
  <text x="295" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Amend instantáneo</text>

  <rect x="510" y="125" width="220" height="340" rx="10" fill="#1c0f18" stroke="#F472B6"/>
  <text x="525" y="155" fill="#F472B6" font-family="monospace" font-size="12" font-weight="bold">3. Rebase &amp; Squash</text>
  <rect x="525" y="180" width="190" height="90" rx="6" fill="#251220" stroke="#be185d"/>
  <text x="535" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Atajo: [i] → [s] / [f]</text>
  <text x="535" y="225" fill="#F472B6" font-family="monospace" font-size="10">Squash &amp; fixup en 3s</text>
  <text x="535" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Limpia ramas antes de PR</text>

  <rect x="750" y="125" width="220" height="340" rx="10" fill="#121226" stroke="#4338ca"/>
  <text x="765" y="155" fill="#a5b4fc" font-family="monospace" font-size="12" font-weight="bold">4. Bisect &amp; Conflicts</text>
  <rect x="765" y="180" width="190" height="90" rx="6" fill="#181830" stroke="#3730a3"/>
  <text x="775" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Atajo: [b] / [z]</text>
  <text x="775" y="225" fill="#a5b4fc" font-family="monospace" font-size="10">Búsqueda binaria de bugs</text>
  <text x="775" y="245" fill="#a1a1aa" font-family="monospace" font-size="10">Diff visual side-by-side</text>

  <text x="30" y="505" fill="#A3E635" font-family="monospace" font-size="11">✓ Resultado: Historial limpio, commits atómicos y control total de Git sin salir de la terminal.</text>
</svg>"""
    },
    {
        "id": "rust-cli-architecture",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-rust" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="560" rx="16" fill="url(#bg-rust)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="180" height="26" rx="6" fill="#22D3EE" fill-opacity="0.1" stroke="#22D3EE" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#22D3EE" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">ARQUITECTURA CLI RUST</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Stack de Herramientas Modernas: mise + fzf, ripgrep, fd, bat, eza &amp; jq</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="120" width="940" height="90" rx="10" fill="#0c1822" stroke="#22D3EE" stroke-width="1.5"/>
  <text x="50" y="145" fill="#22D3EE" font-family="monospace" font-size="13" font-weight="bold">1. ORQUESTADOR DE HERRAMIENTAS: mise-en-place</text>
  <text x="50" y="165" fill="#d4d4d8" font-family="monospace" font-size="11">Descarga binarios precompilados de GitHub Releases y muta el $PATH en 0.01ms (Zero Shims)</text>
  <text x="50" y="190" fill="#A3E635" font-family="monospace" font-size="11">mise use -g fzf@latest ripgrep@latest fd@latest bat@latest eza@latest jq@latest</text>

  <rect x="30" y="230" width="295" height="120" rx="8" fill="#121217" stroke="#22D3EE"/>
  <text x="45" y="255" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="bold">🔍 fzf + ⚡ ripgrep</text>
  <text x="45" y="275" fill="#a1a1aa" font-family="monospace" font-size="10">Fuzzy Finder &amp; Búsqueda de texto</text>
  <text x="45" y="295" fill="#71717a" font-family="monospace" font-size="9">Motor SIMD y multihilo en Rust</text>
  <text x="45" y="325" fill="#22D3EE" font-family="monospace" font-size="10">history | fzf | rg pattern</text>

  <rect x="350" y="230" width="295" height="120" rx="8" fill="#121217" stroke="#A3E635"/>
  <text x="365" y="255" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">📁 fd + 📂 eza</text>
  <text x="365" y="275" fill="#a1a1aa" font-family="monospace" font-size="10">Navegación de archivos &amp; árbol</text>
  <text x="365" y="295" fill="#71717a" font-family="monospace" font-size="9">Nerd Fonts, Git Status y colores</text>
  <text x="365" y="325" fill="#A3E635" font-family="monospace" font-size="10">eza --icons --tree --git</text>

  <rect x="675" y="230" width="295" height="120" rx="8" fill="#121217" stroke="#F472B6"/>
  <text x="690" y="255" fill="#F472B6" font-family="monospace" font-size="12" font-weight="bold">🦇 bat + 📊 jq / jless</text>
  <text x="690" y="275" fill="#a1a1aa" font-family="monospace" font-size="10">Syntax Highlighting &amp; JSON Ninja</text>
  <text x="690" y="295" fill="#71717a" font-family="monospace" font-size="9">Visor interactivo y queries JSON</text>
  <text x="690" y="325" fill="#F472B6" font-family="monospace" font-size="10">curl api | jq .data | bat</text>

  <rect x="30" y="375" width="940" height="70" rx="8" fill="#101326" stroke="#4338ca"/>
  <text x="50" y="405" fill="#a5b4fc" font-family="monospace" font-size="12" font-weight="bold">🔗 PIPELINE UNIX NINJA COMPUESTO</text>
  <text x="50" y="428" fill="#ffffff" font-family="monospace" font-size="11">fzf --preview &apos;bat --color=always {}&apos; | xargs rg --line-number</text>

  <text x="30" y="480" fill="#A3E635" font-family="monospace" font-size="11">✓ Rendimiento nativo C/Rust: Máxima velocidad, consumo mínimo de memoria y respuesta instantánea.</text>
</svg>"""
    },
    {
        "id": "agent-loop-sequence",
        "svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 580" width="100%" height="100%">
  <defs>
    <linearGradient id="bg-agent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0A0B" />
      <stop offset="100%" stop-color="#121217" />
    </linearGradient>
  </defs>
  <rect width="1000" height="580" rx="16" fill="url(#bg-agent)" stroke="#232326" stroke-width="2"/>
  
  <rect x="30" y="25" width="170" height="26" rx="6" fill="#F472B6" fill-opacity="0.1" stroke="#F472B6" stroke-opacity="0.3"/>
  <text x="40" y="42" fill="#F472B6" font-family="monospace" font-size="11" font-weight="bold" letter-spacing="1">FLUJO DE SECUENCIA</text>
  <text x="30" y="80" fill="#EDEDEF" font-family="monospace" font-size="18" font-weight="bold">Secuencia del Agent Loop: Terminal ↔ LLM ↔ Protocolo MCP ↔ Tools Locales</text>
  <line x1="30" y1="100" x2="970" y2="100" stroke="#232326" stroke-width="1.5"/>

  <rect x="30" y="125" width="170" height="340" rx="10" fill="#0d1822" stroke="#22D3EE"/>
  <text x="45" y="155" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="bold">1. Developer</text>
  <rect x="45" y="180" width="140" height="90" rx="6" fill="#102230" stroke="#0e7490"/>
  <text x="55" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Prompt Inicial</text>
  <text x="55" y="225" fill="#22D3EE" font-family="monospace" font-size="10">agy "fix search"</text>
  <text x="55" y="245" fill="#a1a1aa" font-family="monospace" font-size="9">Objetivo en lenguaje</text>

  <rect x="220" y="125" width="170" height="340" rx="10" fill="#0d1c12" stroke="#A3E635"/>
  <text x="235" y="155" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">2. Agent Planner</text>
  <rect x="235" y="180" width="140" height="90" rx="6" fill="#132818" stroke="#15803d"/>
  <text x="245" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Plan &amp; Context</text>
  <text x="245" y="225" fill="#A3E635" font-family="monospace" font-size="10">DESIGN.md + Files</text>
  <text x="245" y="245" fill="#a1a1aa" font-family="monospace" font-size="9">Divide en subtareas</text>

  <rect x="410" y="125" width="170" height="340" rx="10" fill="#1c0f18" stroke="#F472B6"/>
  <text x="425" y="155" fill="#F472B6" font-family="monospace" font-size="12" font-weight="bold">3. LLM Engine</text>
  <rect x="425" y="180" width="140" height="90" rx="6" fill="#251220" stroke="#be185d"/>
  <text x="435" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Function Calling</text>
  <text x="435" y="225" fill="#F472B6" font-family="monospace" font-size="10">JSON-RPC 2.0</text>
  <text x="435" y="245" fill="#a1a1aa" font-family="monospace" font-size="9">Decide herramientas</text>

  <rect x="600" y="125" width="170" height="340" rx="10" fill="#121226" stroke="#4338ca"/>
  <text x="615" y="155" fill="#a5b4fc" font-family="monospace" font-size="12" font-weight="bold">4. MCP Local Tools</text>
  <rect x="615" y="180" width="140" height="90" rx="6" fill="#181830" stroke="#3730a3"/>
  <text x="625" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">Local Execution</text>
  <text x="625" y="225" fill="#a5b4fc" font-family="monospace" font-size="10">rg, git, test, fs</text>
  <text x="625" y="245" fill="#a1a1aa" font-family="monospace" font-size="9">Ejecuta en sandbox</text>

  <rect x="790" y="125" width="175" height="340" rx="10" fill="#0e1f14" stroke="#A3E635"/>
  <text x="805" y="155" fill="#A3E635" font-family="monospace" font-size="12" font-weight="bold">5. QA &amp; Commit</text>
  <rect x="805" y="180" width="145" height="90" rx="6" fill="#132818" stroke="#15803d"/>
  <text x="815" y="205" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">0 errors / 200 OK</text>
  <text x="815" y="225" fill="#A3E635" font-family="monospace" font-size="10">git commit auto</text>
  <text x="815" y="245" fill="#a1a1aa" font-family="monospace" font-size="9">Reporte al dev</text>

  <text x="30" y="505" fill="#22D3EE" font-family="monospace" font-size="11">✓ Bucle autónomo: El agente investiga, programa, ejecuta tests y verifica sin salir de tu terminal.</text>
</svg>"""
    }
]

os.makedirs("public/diagrams", exist_ok=True)

for d in DIAGRAMS:
    svg_path = os.path.join("public/diagrams", f"{d['id']}.svg")
    with open(svg_path, "w", encoding="utf-8") as f:
        f.write(d["svg"].strip())
    print(f"Generated SVG: {svg_path}")

print(f"\nAll {len(DIAGRAMS)} SVG diagrams generated successfully!")
