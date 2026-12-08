import type React from 'react';

export const RustCliArchitectureDiagram: React.FC = () => {
  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE] bg-[#22D3EE]/10 px-2.5 py-1 rounded-md border border-[#22D3EE]/20">
            Arquitectura CLI Rust
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Inyección Directa en PATH + Binarios Nativos
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Stack de Herramientas Modernas: mise + fzf, ripgrep, fd, bat, eza
          &amp; jq
        </h3>
      </div>

      {/* Grid Architecture */}
      <div className="space-y-4 font-mono text-xs">
        {/* Layer 1: mise Orchestrator */}
        <div className="rounded-xl border border-[#22D3EE]/40 bg-[#0c1822] p-4 shadow-[0_0_25px_-10px_rgba(34,211,238,0.15)]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-[#22D3EE] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE] animate-pulse" />
              1. ORQUESTADOR DE HERRAMIENTAS: mise-en-place
            </span>
            <span className="text-[10px] text-[#22D3EE] bg-[#22D3EE]/15 px-2 py-0.5 rounded border border-[#22D3EE]/30">
              Zero Shims / Rust Core
            </span>
          </div>
          <p className="text-[11px] text-zinc-300 mb-2">
            Descarga binarios precompilados de GitHub Releases y muta el{' '}
            <code className="text-[#22D3EE]">$PATH</code> en 0.01ms.
          </p>
          <div className="bg-[#081018] p-2 rounded border border-[#22D3EE]/20 text-[11px] text-[#A3E635]">
            <code>
              mise use -g fzf@latest ripgrep@latest fd@latest bat@latest
              eza@latest jq@latest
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

        {/* Layer 2: Tool Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Tool 1: fzf */}
          <div className="rounded-lg border border-[#22D3EE]/30 bg-[#121217] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#22D3EE] font-bold">🔍 fzf (Go/Rust)</span>
              <span className="text-[9px] text-zinc-500">Fuzzy Finder</span>
            </div>
            <p className="text-[10px] text-zinc-400 mb-2">
              Búsqueda difusa interactiva de archivos, historial y ramas git.
            </p>
            <div className="text-[9px] text-zinc-300 bg-black/40 p-1.5 rounded border border-zinc-800">
              <code>history | fzf</code>
            </div>
          </div>

          {/* Tool 2: ripgrep */}
          <div className="rounded-lg border border-[#A3E635]/30 bg-[#121217] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#A3E635] font-bold">⚡ ripgrep (rg)</span>
              <span className="text-[9px] text-zinc-500">Reemplaza grep</span>
            </div>
            <p className="text-[10px] text-zinc-400 mb-2">
              Búsqueda de expresiones regulares con SIMD y respeto a .gitignore.
            </p>
            <div className="text-[9px] text-zinc-300 bg-black/40 p-1.5 rounded border border-zinc-800">
              <code>rg &quot;pattern&quot; src/</code>
            </div>
          </div>

          {/* Tool 3: fd */}
          <div className="rounded-lg border border-[#F472B6]/30 bg-[#121217] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#F472B6] font-bold">📁 fd (Rust)</span>
              <span className="text-[9px] text-zinc-500">Reemplaza find</span>
            </div>
            <p className="text-[10px] text-zinc-400 mb-2">
              Búsqueda paralela y coloreada de archivos sin sintaxis arcaica.
            </p>
            <div className="text-[9px] text-zinc-300 bg-black/40 p-1.5 rounded border border-zinc-800">
              <code>fd -e tsx components</code>
            </div>
          </div>

          {/* Tool 4: bat */}
          <div className="rounded-lg border border-[#22D3EE]/30 bg-[#121217] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#22D3EE] font-bold">🦇 bat (Rust)</span>
              <span className="text-[9px] text-zinc-500">Reemplaza cat</span>
            </div>
            <p className="text-[10px] text-zinc-400 mb-2">
              Visor con syntax highlighting, números de línea e integración con
              Git.
            </p>
            <div className="text-[9px] text-zinc-300 bg-black/40 p-1.5 rounded border border-zinc-800">
              <code>bat --style=plain app.ts</code>
            </div>
          </div>

          {/* Tool 5: eza */}
          <div className="rounded-lg border border-[#A3E635]/30 bg-[#121217] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#A3E635] font-bold">📂 eza (Rust)</span>
              <span className="text-[9px] text-zinc-500">Reemplaza ls</span>
            </div>
            <p className="text-[10px] text-zinc-400 mb-2">
              Listado con iconos Nerd Fonts, permisos coloreados y árbol de
              archivos.
            </p>
            <div className="text-[9px] text-zinc-300 bg-black/40 p-1.5 rounded border border-zinc-800">
              <code>eza --icons --tree --git</code>
            </div>
          </div>

          {/* Tool 6: jq / jless */}
          <div className="rounded-lg border border-[#F472B6]/30 bg-[#121217] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#F472B6] font-bold">
                📊 jq (C) + jless
              </span>
              <span className="text-[9px] text-zinc-500">JSON Ninja</span>
            </div>
            <p className="text-[10px] text-zinc-400 mb-2">
              Transformación, filtrado y navegación interactiva de datos JSON.
            </p>
            <div className="text-[9px] text-zinc-300 bg-black/40 p-1.5 rounded border border-zinc-800">
              <code>curl api | jq .data</code>
            </div>
          </div>
        </div>

        {/* Layer 3: Pipeline Output */}
        <div className="p-3.5 rounded-lg border border-indigo-500/30 bg-[#101326] text-[11px] text-zinc-300 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            <strong>Pipeline UNIX Ninja:</strong>{' '}
            <code>
              fzf --preview &apos;bat --color=always {}&apos; | xargs rg
            </code>
          </span>
          <span className="text-[10px] text-indigo-300 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800/40">
            Velocidad Nativa C/Rust
          </span>
        </div>
      </div>
    </div>
  );
};
