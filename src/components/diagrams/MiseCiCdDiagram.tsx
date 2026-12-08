import type React from 'react';

export const MiseCiCdDiagram: React.FC = () => {
  const steps = [
    {
      actor: '1. Desarrollador (Local)',
      badge: 'Git Push',
      badgeColor: 'text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/30',
      action: 'git push origin main',
      detail:
        'El archivo mise.toml garantiza versiones exactas (Node 24, Python 3.13, etc.) fijadas en el repositorio.',
    },
    {
      actor: '2. GitHub Actions Runner',
      badge: 'jdx/mise-action',
      badgeColor: 'text-[#A3E635] bg-[#A3E635]/10 border-[#A3E635]/30',
      action: 'uses: jdx/mise-action@v2',
      detail:
        'Restaura automáticamente la caché de binarios sin compilar ni descargar Node/Rust desde cero en cada job.',
    },
    {
      actor: '3. Ejecución de Pipeline',
      badge: 'mise run check',
      badgeColor: 'text-[#F472B6] bg-[#F472B6]/10 border-[#F472B6]/30',
      action: 'mise run lint && mise run test && mise run build',
      detail:
        'Corre exactamente las mismas tareas declaradas en el mise.toml local, evitando el clásico "en mi máquina sí funciona".',
    },
    {
      actor: '4. Deploy a Producción',
      badge: 'Cloudflare Pages / Edge',
      badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/40',
      action: 'wrangler pages deploy dist',
      detail:
        'Artefactos compilados y verificados desplegados en < 30 segundos con 100% de reproducibilidad.',
    },
  ];

  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE] bg-[#22D3EE]/10 px-2.5 py-1 rounded-md border border-[#22D3EE]/20">
            Swimlane CI/CD
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Reproducibilidad Total
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Flujo de Integración Continua con `mise` y GitHub Actions
        </h3>
      </div>

      {/* Sequence Swimlane */}
      <div className="space-y-4 font-mono text-xs">
        {steps.map((step, index) => (
          <div
            key={step.actor}
            className="rounded-lg border border-zinc-800 bg-[#121217] p-4 transition-all hover:border-[#22D3EE]/40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-zinc-200 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] text-[#A3E635]">
                  {index + 1}
                </span>
                {step.actor}
              </span>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded border w-fit ${step.badgeColor}`}
              >
                {step.badge}
              </span>
            </div>

            <div className="bg-[#08080A] p-2 rounded border border-zinc-800/80 mb-2">
              <code className="text-[#22D3EE] text-[11px]">{step.action}</code>
            </div>

            <p className="text-[11px] text-zinc-400">{step.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
