import type React from 'react';

export const MisePathDiagram: React.FC = () => {
  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#232326] pb-4 mb-6">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE] bg-[#22D3EE]/10 px-2.5 py-1 rounded-md border border-[#22D3EE]/20">
            Arquitectura de Ejecución
          </span>
          <h3 className="text-lg font-bold text-[#EDEDEF] mt-2 font-mono">
            mise (Inyección Directa en PATH) vs Shims Tradicionales
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span> Legacy
          </span>
          <span className="flex items-center gap-1.5 text-[#A3E635]">
            <span className="w-2 h-2 rounded-full bg-[#A3E635]"></span> mise
            (0.01ms)
          </span>
        </div>
      </div>

      {/* Grid Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Legacy Shims */}
        <div className="rounded-lg border border-rose-950/60 bg-[#121114] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-semibold text-rose-400">
                1. Gestores Tradicionales (nvm / asdf)
              </span>
              <span className="text-[10px] font-mono text-rose-300/80 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                +80ms overhead
              </span>
            </div>

            {/* Steps */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-md bg-[#18181F] border border-zinc-800/80 text-zinc-300">
                <span className="text-zinc-500 text-[11px] block mb-1">
                  Terminal Shell
                </span>
                <code className="text-zinc-100">$ node app.js</code>
              </div>

              {/* Arrow */}
              <div className="flex justify-center text-rose-500/70">
                <svg
                  aria-hidden="true"
                  className="w-4 h-4"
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

              <div className="p-3 rounded-md bg-rose-950/20 border border-rose-900/40 text-rose-200">
                <span className="text-rose-400/80 text-[10px] uppercase font-bold block mb-1">
                  ⚠️ Interceptor Shim (Bash Wrapper)
                </span>
                <p className="text-[11px] text-zinc-400 mb-1.5">
                  El ejecutable en PATH es un script intermedio (
                  <code className="text-rose-300">~/.asdf/shims/node</code>).
                </p>
                <div className="text-[10px] text-zinc-500 bg-[#0E0E11] p-1.5 rounded border border-zinc-800">
                  Evalúa versiones → Llama sub-shell → Busca `.tool-versions`
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center text-rose-500/70">
                <svg
                  aria-hidden="true"
                  className="w-4 h-4"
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

              <div className="p-3 rounded-md bg-[#18181F] border border-zinc-800 text-zinc-400">
                <span className="text-zinc-500 text-[11px] block mb-1">
                  Binario Real (Destino)
                </span>
                <code className="text-zinc-300 text-[11px]">
                  /usr/local/Cellar/node/24/bin/node
                </code>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-rose-950/50 text-[11px] text-zinc-400">
            ❌ Cada invocación de comando ejecuta un wrapper bash extra,
            ralentizando scripts y CI.
          </div>
        </div>

        {/* Right Column: mise Native PATH Injection */}
        <div className="rounded-lg border border-[#22D3EE]/40 bg-[#10151C] p-5 flex flex-col justify-between relative overflow-hidden shadow-[0_0_25px_-10px_rgba(34,211,238,0.15)]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#22D3EE]/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-semibold text-[#22D3EE] flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse"></span>
                2. mise (Rust Core Shimless)
              </span>
              <span className="text-[10px] font-mono text-[#A3E635] bg-[#A3E635]/10 px-2 py-0.5 rounded border border-[#A3E635]/30">
                ⚡ 0.01ms (Zero Overhead)
              </span>
            </div>

            {/* Steps */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-md bg-[#151D28] border border-[#22D3EE]/30 text-zinc-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[#22D3EE] text-[11px]">
                    Hook de Shell al hacer `cd`
                  </span>
                  <span className="text-[9px] text-[#A3E635] bg-[#A3E635]/10 px-1 rounded">
                    Nativo en Rust
                  </span>
                </div>
                <p className="text-[11px] text-zinc-300">
                  <code className="text-[#A3E635]">$PATH</code> se muta al
                  instante:
                </p>
                <div className="mt-1.5 text-[10px] text-zinc-400 bg-[#0B0F15] p-1.5 rounded border border-[#22D3EE]/20 overflow-x-auto">
                  PATH=&quot;~/.local/share/mise/installs/node/24/bin:$PATH&quot;
                </div>
              </div>

              {/* Direct Fast Arrow */}
              <div className="flex items-center justify-center gap-2 text-[#A3E635]">
                <div className="h-px bg-gradient-to-r from-transparent via-[#A3E635] to-transparent w-16" />
                <span className="text-[10px] uppercase font-bold tracking-wider">
                  Invocación Directa
                </span>
                <div className="h-px bg-gradient-to-r from-transparent via-[#A3E635] to-transparent w-16" />
              </div>

              <div className="p-3 rounded-md bg-[#151D28] border border-[#A3E635]/40 text-zinc-200 shadow-[0_0_15px_-5px_rgba(163,230,53,0.15)]">
                <span className="text-[#A3E635] text-[11px] block font-bold mb-1">
                  ✓ Ejecución Nativa de Binario
                </span>
                <code className="text-zinc-100 text-[11px] block">
                  $ node app.js{' '}
                  <span className="text-zinc-500">
                    → corre el binario real directo
                  </span>
                </code>
                <div className="mt-1 text-[10px] text-zinc-400">
                  Cero procesos bash intermedios. Rendimiento nativo C/Rust.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#22D3EE]/20 text-[11px] text-[#22D3EE]/90">
            ✓ Tu terminal nunca se congela y tus scripts de build corren a
            velocidad máxima.
          </div>
        </div>
      </div>
    </div>
  );
};
