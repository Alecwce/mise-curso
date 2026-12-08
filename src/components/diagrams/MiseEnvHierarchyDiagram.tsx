import type React from 'react';

export const MiseEnvHierarchyDiagram: React.FC = () => {
  const levels = [
    {
      level: '1. Configuración Global',
      file: '~/.config/mise/config.toml',
      badge: 'Base del Sistema',
      color: 'border-zinc-700 bg-[#121217]',
      badgeColor: 'text-zinc-400 bg-zinc-800/60 border-zinc-700',
      desc: 'Herramientas por defecto para cualquier carpeta de tu máquina.',
      snippet: 'node = "24"\npython = "3.13"',
    },
    {
      level: '2. Configuración de Workspace / Empresa',
      file: '~/work/.mise.toml',
      badge: 'Cascada Jerárquica',
      color: 'border-cyan-900/50 bg-[#0e1620]',
      badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/40',
      desc: 'Heredada automáticamente en todos los subdirectorios de trabajo.',
      snippet: 'AWS_PROFILE = "acme-corp"\nterraform = "1.9"',
    },
    {
      level: '3. Configuración del Proyecto',
      file: './mise.toml',
      badge: 'Prioridad Local',
      color: 'border-[#22D3EE]/40 bg-[#101c26]',
      badgeColor: 'text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/30',
      desc: 'Sobrescribe versiones y define variables de entorno del repo.',
      snippet: '[env]\nNODE_ENV = "development"\n_.file = ".env"',
    },
    {
      level: '4. Secretos y Credenciales Locales',
      file: './.env (No commiteado)',
      badge: 'Máxima Prioridad',
      color: 'border-[#F472B6]/40 bg-[#1c1018]',
      badgeColor: 'text-[#F472B6] bg-[#F472B6]/10 border-[#F472B6]/30',
      desc: 'API keys y contraseñas inyectadas en memoria al entrar al directorio.',
      snippet: 'DATABASE_URL="postgres://..."\nOPENAI_API_KEY="sk-..."',
    },
  ];

  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#A3E635] bg-[#A3E635]/10 px-2.5 py-1 rounded-md border border-[#A3E635]/20">
            Árbol de Resolución
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Jerarquía en Cascada
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Orden de Precedencia de Entornos y Archivos de Configuración
        </h3>
      </div>

      {/* Waterfall Tree */}
      <div className="relative space-y-4">
        {/* Left vertical connector line */}
        <div className="absolute left-6 top-8 bottom-28 w-0.5 bg-gradient-to-b from-zinc-700 via-[#22D3EE] to-[#A3E635] hidden sm:block pointer-events-none" />

        {levels.map((item, index) => (
          <div
            key={item.level}
            className={`relative rounded-lg border ${item.color} p-4 sm:ml-12 transition-all hover:translate-x-1`}
          >
            {/* Step marker dot */}
            <div className="absolute -left-12 top-5 hidden sm:flex w-6 h-6 rounded-full bg-[#0A0A0B] border-2 border-zinc-500 items-center justify-center font-mono text-[10px] text-zinc-300">
              {index + 1}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-zinc-100">
                  {item.level}
                </span>
                <code className="text-[11px] font-mono text-zinc-400 bg-black/40 px-1.5 py-0.5 rounded border border-zinc-800">
                  {item.file}
                </code>
              </div>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded border w-fit ${item.badgeColor}`}
              >
                {item.badge}
              </span>
            </div>

            <p className="text-xs text-zinc-400 mb-2.5">{item.desc}</p>

            {/* Code preview snippet */}
            <div className="rounded bg-[#08080A] p-2 border border-zinc-800/80 font-mono text-[11px] text-zinc-300 whitespace-pre">
              {item.snippet}
            </div>
          </div>
        ))}

        {/* Final Result Card */}
        <div className="relative rounded-lg border-2 border-[#A3E635]/50 bg-[#0c1810] p-4 sm:ml-12 shadow-[0_0_30px_-10px_rgba(163,230,53,0.2)]">
          <div className="absolute -left-12 top-5 hidden sm:flex w-6 h-6 rounded-full bg-[#A3E635] text-black font-bold items-center justify-center font-mono text-xs">
            ✓
          </div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-mono font-bold text-[#A3E635] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#A3E635] animate-ping" />
              Resultado Final: Contexto Activo de la Shell
            </span>
            <span className="text-[10px] font-mono text-[#A3E635] bg-[#A3E635]/15 px-2 py-0.5 rounded border border-[#A3E635]/40">
              Evaluado al hacer `cd`
            </span>
          </div>
          <p className="text-xs text-zinc-300 font-mono mt-1">
            Todas las variables y binarios son consolidados de menor a mayor
            prioridad. Las variables locales sobrescriben limpiamente a las
            globales.
          </p>
        </div>
      </div>
    </div>
  );
};
