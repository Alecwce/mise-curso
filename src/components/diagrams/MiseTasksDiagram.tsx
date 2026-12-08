import type React from 'react';

export const MiseTasksDiagram: React.FC = () => {
  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#A3E635] bg-[#A3E635]/10 px-2.5 py-1 rounded-md border border-[#A3E635]/20">
            Pipeline DAG
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Task Runner Paralelo en Rust
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Árbol de Dependencias y Ejecución de Tareas en `mise`
        </h3>
      </div>

      {/* DAG Flowchart Layout */}
      <div className="space-y-4 font-mono text-xs">
        {/* Trigger Node */}
        <div className="flex justify-center">
          <div className="rounded-lg border border-[#22D3EE]/50 bg-[#0c1822] px-5 py-3 text-center shadow-[0_0_20px_-8px_rgba(34,211,238,0.25)]">
            <span className="text-[10px] text-zinc-400 block uppercase">
              Comando Disparador
            </span>
            <code className="text-[#22D3EE] font-bold text-sm">
              $ mise run test
            </code>
          </div>
        </div>

        {/* Down Arrow */}
        <div className="flex justify-center text-zinc-600">
          <svg
            aria-hidden="true"
            className="w-4 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>

        {/* Phase 1: Pre-requisites (Clean) */}
        <div className="rounded-lg border border-zinc-800 bg-[#121216] p-4 text-center">
          <div className="flex items-center justify-between mb-1">
            <span className="text-zinc-400 text-[10px] uppercase">
              Fase 1: Preparación
            </span>
            <span className="text-[9px] text-zinc-400 bg-zinc-800/60 px-1.5 py-0.5 rounded">
              Paso 1
            </span>
          </div>
          <div className="font-bold text-zinc-200">
            [tasks.clean]{' '}
            <span className="text-zinc-500 font-normal">→ rm -rf dist/</span>
          </div>
        </div>

        {/* Down Arrow Split into Parallel Tasks */}
        <div className="flex flex-col items-center text-zinc-600">
          <div className="w-0.5 h-3 bg-zinc-700" />
          <span className="text-[9px] bg-[#181820] text-[#A3E635] px-2 py-0.5 rounded border border-zinc-700 my-1">
            depends = [&quot;clean&quot;] resuelto → Ejecución Paralela
          </span>
          <div className="w-0.5 h-3 bg-zinc-700" />
        </div>

        {/* Phase 2: Parallel Tasks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Parallel Task A */}
          <div className="rounded-lg border border-[#22D3EE]/30 bg-[#0e1720] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#22D3EE] font-bold">
                ⚡ [tasks.build:client]
              </span>
              <span className="text-[9px] text-[#22D3EE] bg-[#22D3EE]/10 px-1.5 py-0.5 rounded">
                Paralelo
              </span>
            </div>
            <code className="text-zinc-300 text-[11px] block bg-black/40 p-1.5 rounded border border-zinc-800">
              run = &quot;astro build&quot;
            </code>
            <p className="text-[10px] text-zinc-400 mt-2">
              Compila frontend y bundle de producción en memoria.
            </p>
          </div>

          {/* Parallel Task B */}
          <div className="rounded-lg border border-[#F472B6]/30 bg-[#1c0f18] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#F472B6] font-bold">
                ⚡ [tasks.lint:check]
              </span>
              <span className="text-[9px] text-[#F472B6] bg-[#F472B6]/10 px-1.5 py-0.5 rounded">
                Paralelo
              </span>
            </div>
            <code className="text-zinc-300 text-[11px] block bg-black/40 p-1.5 rounded border border-zinc-800">
              run = &quot;biome check ./src&quot;
            </code>
            <p className="text-[10px] text-zinc-400 mt-2">
              Valida tipados y estilo sin esperar que termine el build.
            </p>
          </div>
        </div>

        {/* Converge Arrow */}
        <div className="flex justify-center text-zinc-600">
          <svg
            aria-hidden="true"
            className="w-4 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>

        {/* Phase 3: Final Target Task */}
        <div className="rounded-lg border-2 border-[#A3E635]/50 bg-[#0c1810] p-4 shadow-[0_0_25px_-8px_rgba(163,230,53,0.2)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#A3E635] font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#A3E635] animate-ping" />
              🎯 [tasks.test]
            </span>
            <span className="text-[10px] text-[#A3E635] bg-[#A3E635]/15 px-2 py-0.5 rounded border border-[#A3E635]/30 font-bold">
              Meta Final
            </span>
          </div>
          <code className="text-zinc-100 text-[11px] block bg-black/50 p-2 rounded border border-[#A3E635]/20">
            depends = [&quot;build:client&quot;, &quot;lint:check&quot;] → run =
            &quot;vitest run&quot;
          </code>
          <p className="text-[11px] text-zinc-300 mt-2">
            ✓ Ejecuta los tests sobre el build verificado. Si algún paso previo
            falla, el pipeline se detiene inmediatamente.
          </p>
        </div>
      </div>
    </div>
  );
};
