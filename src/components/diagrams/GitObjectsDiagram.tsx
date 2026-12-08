import type React from 'react';

export const GitObjectsDiagram: React.FC = () => {
  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE] bg-[#22D3EE]/10 px-2.5 py-1 rounded-md border border-[#22D3EE]/20">
            Modelo de Objetos
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Base de Datos Inmutable (Content-Addressable)
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Estructura Interna de Git: Blobs, Trees, Commits, Refs & Worktrees
        </h3>
      </div>

      {/* Main Architecture Grid */}
      <div className="space-y-4 font-mono text-xs">
        {/* Layer 1: Working Tree & Index */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-zinc-800 bg-[#121217] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-zinc-200">
                1. Working Directory
              </span>
              <span className="text-[9px] text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">
                Archivos en Disco
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 mb-2">
              Tu código editable en tiempo real.
            </p>
            <div className="bg-[#0A0A0E] p-2 rounded border border-zinc-800 text-[11px] text-zinc-300">
              <code>src/index.ts</code> (modificado)
            </div>
          </div>

          <div className="rounded-lg border border-[#22D3EE]/30 bg-[#0e1720] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-[#22D3EE]">
                2. Staging Area (Index)
              </span>
              <span className="text-[9px] text-[#22D3EE] bg-[#22D3EE]/10 px-1.5 py-0.5 rounded">
                .git/index
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 mb-2">
              Snapshot temporal previo al commit (
              <code className="text-[#22D3EE]">git add</code>).
            </p>
            <div className="bg-[#081018] p-2 rounded border border-[#22D3EE]/20 text-[11px] text-[#22D3EE]">
              prepara los hashes SHA de los objetos
            </div>
          </div>
        </div>

        {/* Arrow to Object Store */}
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

        {/* Layer 2: Object Database (.git/objects) */}
        <div className="rounded-xl border border-[#A3E635]/40 bg-[#0c1810] p-5 shadow-[0_0_25px_-10px_rgba(163,230,53,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-[#A3E635] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A3E635] animate-pulse" />
              GIT OBJECT STORE (`.git/objects/` direccionado por contenido SHA)
            </span>
            <span className="text-[10px] text-[#A3E635] bg-[#A3E635]/15 px-2 py-0.5 rounded border border-[#A3E635]/30">
              Inmutable
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Blob */}
            <div className="rounded-lg border border-[#22D3EE]/30 bg-[#0b1822] p-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[#22D3EE] font-bold">📄 BLOB</span>
                <span className="text-[9px] text-zinc-500">Contenido puro</span>
              </div>
              <p className="text-[10px] text-zinc-300 mb-2">
                Guarda los bytes del archivo comprimidos en zlib, sin metadatos
                ni nombre.
              </p>
              <div className="text-[9px] text-zinc-400 bg-black/40 p-1.5 rounded border border-zinc-800">
                hash: e69de29bb2d1...
              </div>
            </div>

            {/* Tree */}
            <div className="rounded-lg border border-[#A3E635]/30 bg-[#0e1f14] p-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[#A3E635] font-bold">🌳 TREE</span>
                <span className="text-[9px] text-zinc-500">Directorios</span>
              </div>
              <p className="text-[10px] text-zinc-300 mb-2">
                Mapea nombres de archivos, permisos (100644) y punteros a Blobs
                o Sub-Trees.
              </p>
              <div className="text-[9px] text-zinc-400 bg-black/40 p-1.5 rounded border border-zinc-800">
                tree 100644 blob e69d... index.ts
              </div>
            </div>

            {/* Commit */}
            <div className="rounded-lg border border-[#F472B6]/30 bg-[#1c0e16] p-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[#F472B6] font-bold">📦 COMMIT</span>
                <span className="text-[9px] text-zinc-500">Snapshot</span>
              </div>
              <p className="text-[10px] text-zinc-300 mb-2">
                Apunta al Root Tree, parent commit, autor, firma PGP y mensaje.
              </p>
              <div className="text-[9px] text-zinc-400 bg-black/40 p-1.5 rounded border border-zinc-800">
                tree d4e8... parent 9f2c...
              </div>
            </div>
          </div>
        </div>

        {/* Layer 3: Refs & Worktrees */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Refs */}
          <div className="rounded-lg border border-indigo-500/30 bg-[#101326] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-indigo-300 font-bold">
                🏷️ Refs & HEAD (`.git/refs/`)
              </span>
              <span className="text-[9px] text-indigo-400 bg-indigo-950 px-1.5 py-0.5 rounded">
                Punteros Ligeros
              </span>
            </div>
            <p className="text-[11px] text-zinc-300 mb-2">
              Las ramas (
              <code className="text-indigo-300">refs/heads/main</code>) son
              simples archivos de texto que guardan el hash de 40 caracteres del
              último commit.
            </p>
            <div className="bg-[#090b16] p-2 rounded border border-indigo-900/40 text-[11px] text-zinc-400">
              <code>HEAD → ref: refs/heads/main → commit 886ee52a</code>
            </div>
          </div>

          {/* Worktrees */}
          <div className="rounded-lg border border-[#F472B6]/30 bg-[#1c0f17] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#F472B6] font-bold">
                🌲 Git Worktrees (`git worktree add`)
              </span>
              <span className="text-[9px] text-[#F472B6] bg-[#F472B6]/10 px-1.5 py-0.5 rounded">
                Multi-Branch
              </span>
            </div>
            <p className="text-[11px] text-zinc-300 mb-2">
              Permite tener múltiples ramas activas en carpetas separadas
              simultáneamente compartiendo la misma base de datos `.git`.
            </p>
            <div className="bg-[#12080e] p-2 rounded border border-[#F472B6]/20 text-[11px] text-[#F472B6]">
              <code>git worktree add ../hotfix-login hotfix/v2</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
