import type React from 'react';

export const DockerDevFlowDiagram: React.FC = () => {
  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE] bg-[#22D3EE]/10 px-2.5 py-1 rounded-md border border-[#22D3EE]/20">
            Arquitectura Docker Compose
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Hot-Reload & Volúmenes Aislados
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Flujo de Datos y Conexión de Red en Entorno Local con Docker Compose
        </h3>
      </div>

      {/* Architecture Canvas */}
      <div className="space-y-4 font-mono text-xs">
        {/* Layer 1: Host Machine */}
        <div className="rounded-lg border border-zinc-800 bg-[#121217] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-zinc-200 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
              HOST MACHINE (Tu Laptop / Linux)
            </span>
            <span className="text-[10px] text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">
              Código Fuente Local
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-[#0A0A0E] p-2.5 rounded border border-zinc-800">
              <span className="text-zinc-500 text-[10px] block">
                Editor / IDE
              </span>
              <span className="text-zinc-200 font-semibold">
                VS Code / Neovim
              </span>
              <span className="text-zinc-400 text-[10px] block mt-1">
                Edición directa con guardado automático.
              </span>
            </div>
            <div className="bg-[#0A0A0E] p-2.5 rounded border border-zinc-800">
              <span className="text-zinc-500 text-[10px] block">
                Navegador Local
              </span>
              <code className="text-[#22D3EE]">http://localhost:4321</code>
              <span className="text-zinc-400 text-[10px] block mt-1">
                Recibe hot reload al instante.
              </span>
            </div>
          </div>
        </div>

        {/* Volume & Port Mount Connectors */}
        <div className="flex items-center justify-around text-zinc-500 text-[10px] px-4">
          <div className="flex items-center gap-1 text-[#22D3EE]">
            <span>↕</span> <code>volumes: .:/app</code> (Sync en vivo)
          </div>
          <div className="flex items-center gap-1 text-[#A3E635]">
            <span>↕</span> <code>ports: 4321:4321</code> (Host Binding)
          </div>
        </div>

        {/* Layer 2: Docker Engine & Containers */}
        <div className="rounded-xl border border-[#22D3EE]/40 bg-[#0B141D] p-5 shadow-[0_0_25px_-10px_rgba(34,211,238,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-[#22D3EE] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE] animate-pulse" />
              DOCKER COMPOSE NETWORK (`app_network`)
            </span>
            <span className="text-[10px] text-[#A3E635] bg-[#A3E635]/10 px-2 py-0.5 rounded border border-[#A3E635]/30">
              Red Puente Aislada
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Service 1: App Node.js */}
            <div className="rounded-lg border border-[#22D3EE]/30 bg-[#0d1c28] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[#22D3EE] font-bold">
                  🐳 app (Node/Astro)
                </span>
                <span className="text-[9px] text-[#22D3EE] bg-[#22D3EE]/10 px-1.5 py-0.5 rounded">
                  Dev Container
                </span>
              </div>
              <p className="text-[10px] text-zinc-300 mb-2">
                Ejecuta servidor de desarrollo con watch sobre el volumen
                montado.
              </p>
              <div className="text-[9px] text-zinc-400 bg-black/40 p-1.5 rounded border border-zinc-800">
                DATABASE_URL=postgresql://db:5432
              </div>
            </div>

            {/* Service 2: PostgreSQL */}
            <div className="rounded-lg border border-indigo-500/30 bg-[#101428] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-indigo-300 font-bold">
                  🐘 db (Postgres 16)
                </span>
                <span className="text-[9px] text-indigo-400 bg-indigo-950 px-1.5 py-0.5 rounded">
                  Puerto 5432
                </span>
              </div>
              <p className="text-[10px] text-zinc-300 mb-2">
                Persiste tablas en volumen nombrado independiente de reinicios.
              </p>
              <div className="text-[9px] text-indigo-300/80 bg-black/40 p-1.5 rounded border border-zinc-800">
                volume: postgres_data
              </div>
            </div>

            {/* Service 3: Redis Cache */}
            <div className="rounded-lg border border-rose-500/30 bg-[#201015] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-rose-300 font-bold">
                  ⚡ cache (Redis 7)
                </span>
                <span className="text-[9px] text-rose-400 bg-rose-950 px-1.5 py-0.5 rounded">
                  Puerto 6379
                </span>
              </div>
              <p className="text-[10px] text-zinc-300 mb-2">
                Almacén en memoria ultra rápido para sesiones y caché temporal.
              </p>
              <div className="text-[9px] text-rose-300/80 bg-black/40 p-1.5 rounded border border-zinc-800">
                in-memory key/value
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tip */}
        <div className="p-3 rounded-lg border border-zinc-800 bg-[#0E0E12] text-[11px] text-zinc-400 flex items-center justify-between">
          <span>
            ✓ La red interna permite que `app` se conecte a `db` por hostname
            sin exponer puertos al exterior.
          </span>
        </div>
      </div>
    </div>
  );
};
