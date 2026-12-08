import type React from 'react';

export const McpArchitectureDiagram: React.FC = () => {
  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#F472B6] bg-[#F472B6]/10 px-2.5 py-1 rounded-md border border-[#F472B6]/20">
            Topología del Sistema
          </span>
          <span className="text-xs font-mono text-zinc-400">
            JSON-RPC 2.0 Protocol
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Arquitectura Host ⟷ MCP Client ⟷ Transports ⟷ MCP Servers
        </h3>
      </div>

      {/* Diagram Canvas */}
      <div className="space-y-4">
        {/* Layer 1: Host Application */}
        <div className="rounded-xl border border-indigo-500/40 bg-[#0E1020] p-5 relative overflow-hidden shadow-[0_0_25px_-10px_rgba(99,102,241,0.2)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse" />
              <span className="font-mono text-xs font-bold text-indigo-200">
                1. APLICACIÓN HOST & LLM ENGINE
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-[10px] font-mono text-indigo-300 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/60">
                Claude Code / Antigravity / Cursor
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3 rounded bg-[#080A14] border border-indigo-900/40 text-zinc-300">
              <span className="text-indigo-400 font-semibold block mb-1">
                🧠 LLM Reasoner
              </span>
              <p className="text-[11px] text-zinc-400">
                Decide qué herramientas invocar y sintetiza el contexto
                devuelto.
              </p>
            </div>
            <div className="p-3 rounded bg-[#080A14] border border-indigo-900/40 text-zinc-300">
              <span className="text-indigo-400 font-semibold block mb-1">
                🛡️ Permission Gate
              </span>
              <p className="text-[11px] text-zinc-400">
                Solicita confirmación al usuario antes de ejecutar acciones de
                escritura.
              </p>
            </div>
          </div>
        </div>

        {/* Vertical Connector Arrow */}
        <div className="flex flex-col items-center justify-center -my-2 text-zinc-500 font-mono text-[10px]">
          <div className="w-0.5 h-4 bg-[#22D3EE]/50" />
          <span className="bg-[#15151A] px-2 py-0.5 rounded border border-[#232326] text-[#22D3EE]">
            Llamadas internas a la API de MCP
          </span>
          <div className="w-0.5 h-4 bg-[#22D3EE]/50" />
        </div>

        {/* Layer 2: MCP Client */}
        <div className="rounded-xl border border-[#22D3EE]/40 bg-[#0c1822] p-5 shadow-[0_0_20px_-10px_rgba(34,211,238,0.2)]">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs font-bold text-[#22D3EE] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]" />
              2. MCP CLIENT (Despachador JSON-RPC 2.0)
            </span>
            <span className="text-[10px] font-mono text-[#22D3EE] bg-[#22D3EE]/10 px-2 py-0.5 rounded border border-[#22D3EE]/30">
              Conexiones 1:1 persistentes
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs text-center">
            <div className="p-2.5 rounded bg-[#071018] border border-[#22D3EE]/20 text-zinc-300">
              <span className="text-[10px] text-zinc-400 block">
                Descubrimiento
              </span>
              <code className="text-[#22D3EE] text-[11px]">tools/list</code>
            </div>
            <div className="p-2.5 rounded bg-[#071018] border border-[#22D3EE]/20 text-zinc-300">
              <span className="text-[10px] text-zinc-400 block">Ejecución</span>
              <code className="text-[#22D3EE] text-[11px]">tools/call</code>
            </div>
            <div className="p-2.5 rounded bg-[#071018] border border-[#22D3EE]/20 text-zinc-300">
              <span className="text-[10px] text-zinc-400 block">Recursos</span>
              <code className="text-[#22D3EE] text-[11px]">resources/read</code>
            </div>
          </div>
        </div>

        {/* Transport Splitters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Transport 1: stdio */}
          <div className="rounded-lg border border-[#A3E635]/40 bg-[#0d160f] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-[#A3E635] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#A3E635]" />
                  Transport: stdio (Local IPC)
                </span>
                <span className="text-[9px] font-mono text-[#A3E635] bg-[#A3E635]/10 px-1.5 py-0.5 rounded">
                  Más Seguro
                </span>
              </div>
              <p className="text-xs text-zinc-400 mb-3 font-mono text-[11px]">
                Procesos hijos en tu máquina comunicándose por pipes estándar de
                stdin y stdout.
              </p>
            </div>

            {/* Target local servers */}
            <div className="space-y-2 font-mono text-xs">
              <div className="p-2 rounded bg-[#08100a] border border-[#A3E635]/20 flex items-center justify-between">
                <span className="text-zinc-200">📁 @mcp/server-filesystem</span>
                <span className="text-[10px] text-zinc-500">npx local</span>
              </div>
              <div className="p-2 rounded bg-[#08100a] border border-[#A3E635]/20 flex items-center justify-between">
                <span className="text-zinc-200">🐳 @mcp/server-docker</span>
                <span className="text-[10px] text-zinc-500">docker socket</span>
              </div>
            </div>
          </div>

          {/* Transport 2: SSE (HTTP) */}
          <div className="rounded-lg border border-[#F472B6]/40 bg-[#190e15] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-[#F472B6] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#F472B6]" />
                  Transport: SSE (Server-Sent Events)
                </span>
                <span className="text-[9px] font-mono text-[#F472B6] bg-[#F472B6]/10 px-1.5 py-0.5 rounded">
                  Cloud / Remoto
                </span>
              </div>
              <p className="text-xs text-zinc-400 mb-3 font-mono text-[11px]">
                Conexión persistente HTTP por streaming para herramientas
                remotas corporativas.
              </p>
            </div>

            {/* Target remote servers */}
            <div className="space-y-2 font-mono text-xs">
              <div className="p-2 rounded bg-[#10080e] border border-[#F472B6]/20 flex items-center justify-between">
                <span className="text-zinc-200">🐘 PostgreSQL Server</span>
                <span className="text-[10px] text-zinc-500">
                  http://api.dev/mcp
                </span>
              </div>
              <div className="p-2 rounded bg-[#10080e] border border-[#F472B6]/20 flex items-center justify-between">
                <span className="text-zinc-200">⚡ Custom API Service</span>
                <span className="text-[10px] text-zinc-500">
                  cloud endpoint
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
