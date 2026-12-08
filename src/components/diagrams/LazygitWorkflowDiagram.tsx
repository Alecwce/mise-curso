import type React from 'react';

export const LazygitWorkflowDiagram: React.FC = () => {
  const steps = [
    {
      step: '1. Files Panel: Staging Interactivo por Hunks',
      key: 'Espacio / v',
      color: 'border-[#22D3EE]/30 bg-[#0c1822]',
      badgeColor: 'text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/30',
      command:
        'lazygit → Panel 1 (Files) → Presiona [v] para modo línea o [Espacio] por bloque',
      desc: 'Selecciona solo los cambios que quieres commitear línea por línea sin dejar código sucio en el commit.',
    },
    {
      step: '2. Commits Panel: Commits Atómicos y Claros',
      key: 'c / A',
      color: 'border-[#A3E635]/30 bg-[#0c1810]',
      badgeColor: 'text-[#A3E635] bg-[#A3E635]/15 border-[#A3E635]/30',
      command:
        'Panel 3 (Commits) → Presiona [c] para commit o [A] para amend inmediato',
      desc: 'Escribe mensajes convencionales estructurados (feat:, fix:, refactor:) sin salir de tu terminal.',
    },
    {
      step: '3. Branches Panel: Interactive Rebase & Squash',
      key: 'i / s / f',
      color: 'border-[#F472B6]/30 bg-[#1c0f18]',
      badgeColor: 'text-[#F472B6] bg-[#F472B6]/10 border-[#F472B6]/30',
      command:
        'Panel 2 (Branches) → Presiona [i] en commit base → [s] squash, [f] fixup, [d] drop',
      desc: 'Limpia el historial de tu rama antes de enviar el Pull Request en 5 segundos sin escribir comandos manuales de git rebase -i.',
    },
    {
      step: '4. Bisect & Resolución Visual de Conflictos',
      key: 'b / z',
      color: 'border-indigo-500/30 bg-[#101326]',
      badgeColor: 'text-indigo-300 bg-indigo-950/80 border-indigo-800/50',
      command:
        'Presiona [b] para marcar Git Bisect (Good/Bad) o resuelve conflictos con diff side-by-side',
      desc: 'Encuentra el commit exacto que introdujo un bug mediante búsqueda binaria automática.',
    },
  ];

  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#F472B6] bg-[#F472B6]/10 px-2.5 py-1 rounded-md border border-[#F472B6]/20">
            Swimlane Lazygit
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Productividad 10x en Terminal
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Flujo de Trabajo Diario: De Staging a Rebase y Bisect con Lazygit
        </h3>
      </div>

      {/* Steps List */}
      <div className="space-y-4 font-mono text-xs">
        {steps.map((item, index) => (
          <div
            key={item.step}
            className={`rounded-lg border ${item.color} p-4 transition-all hover:translate-x-1`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-black/60 border border-zinc-700 flex items-center justify-center text-[10px] text-zinc-300">
                  {index + 1}
                </span>
                <span className="text-xs font-bold text-zinc-100">
                  {item.step}
                </span>
              </div>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded border w-fit ${item.badgeColor}`}
              >
                Atajo: {item.key}
              </span>
            </div>

            <div className="bg-[#08080A] p-2 rounded border border-zinc-800/80 mb-2">
              <code className="text-zinc-300 text-[11px]">{item.command}</code>
            </div>

            <p className="text-[11px] text-zinc-400">{item.desc}</p>
          </div>
        ))}

        {/* Bottom Banner */}
        <div className="p-3.5 rounded-lg border-2 border-[#A3E635]/40 bg-[#0c1810] text-[11px] text-zinc-300 flex items-center justify-between shadow-[0_0_20px_-8px_rgba(163,230,53,0.15)]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#A3E635] animate-ping" />
            <strong>Resultado:</strong> Historial de Git limpio, commits
            atómicos y cero miedo al rebase.
          </span>
          <span className="text-[10px] text-[#A3E635] bg-[#A3E635]/15 px-2 py-0.5 rounded border border-[#A3E635]/30">
            Senior Flow
          </span>
        </div>
      </div>
    </div>
  );
};
