import type React from 'react';

export const AgentLoopSequenceDiagram: React.FC = () => {
  const steps = [
    {
      actor: '1. Developer Terminal',
      badge: 'Prompt Inicial',
      badgeColor: 'text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/30',
      boxColor: 'border-[#22D3EE]/30 bg-[#0c1822]',
      title: 'Instrucción o Tarea de Alto Nivel',
      desc: 'El dev escribe en lenguaje natural: "Implementa el buscador con Pagefind y corre los tests".',
      code: '$ agy "implementa búsqueda con Pagefind y verifica tests"',
    },
    {
      actor: '2. Agent Host & Planner',
      badge: 'Planificación & Contexto',
      badgeColor: 'text-[#A3E635] bg-[#A3E635]/15 border-[#A3E635]/30',
      boxColor: 'border-[#A3E635]/30 bg-[#0c1810]',
      title: 'Análisis de Codebase & Grafo de Subagentes',
      desc: 'El agente analiza el repositorio, carga reglas de DESIGN.md y divide la tarea en pasos atómicos.',
      code: 'load_context(files, skills, terminal_history) → formulate_plan()',
    },
    {
      actor: '3. LLM Reasoning Core',
      badge: 'Inferencia & Function Calling',
      badgeColor: 'text-[#F472B6] bg-[#F472B6]/10 border-[#F472B6]/30',
      boxColor: 'border-[#F472B6]/30 bg-[#1c0f18]',
      title: 'Generación de Tool Calls (JSON-RPC 2.0)',
      desc: 'El LLM decide qué herramienta invocar: buscar código, editar archivos o correr comandos de terminal.',
      code: '{"tool": "run_command", "args": {"CommandLine": "pnpm run check"}}',
    },
    {
      actor: '4. MCP Servers & Local Tools',
      badge: 'Ejecución Local',
      badgeColor: 'text-indigo-300 bg-indigo-950/80 border-indigo-800/50',
      boxColor: 'border-indigo-500/30 bg-[#101326]',
      title: 'Ejecución en Sandbox y Sistema de Archivos',
      desc: 'Herramientas locales (ripgrep, git, node, playwright) ejecutan la acción y devuelven el stdout/stderr.',
      code: 'exec(ripgrep) → modify(SearchModal.tsx) → test(vitest) → 200 OK',
    },
    {
      actor: '5. Human-in-the-Loop & Feedback',
      badge: 'Cierre Atómico',
      badgeColor: 'text-[#A3E635] bg-[#A3E635]/15 border-[#A3E635]/30',
      boxColor: 'border-[#A3E635]/40 bg-[#0e1f14]',
      title: 'Validación de QA y Commit Automático',
      desc: 'El agente verifica que los tests pasen (0 errores), toma screenshots de validación y reporta al desarrollador.',
      code: '✓ 0 errors, 4/4 tests passed → git commit -m "feat: pagefind search"',
    },
  ];

  return (
    <div className="my-8 rounded-xl border border-[#232326] bg-[#0A0A0B] p-6 shadow-2xl">
      {/* Header */}
      <div className="border-b border-[#232326] pb-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#F472B6] bg-[#F472B6]/10 px-2.5 py-1 rounded-md border border-[#F472B6]/20">
            Flujo de Secuencia
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Ciclo de Ejecución Autónomo en Terminal
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#EDEDEF] font-mono">
          Secuencia del Agent Loop: Terminal ↔ LLM ↔ Protocolo MCP ↔
          Herramientas Locales
        </h3>
      </div>

      {/* Steps List */}
      <div className="space-y-4 font-mono text-xs">
        {steps.map((item, index) => (
          <div
            key={item.actor}
            className={`rounded-lg border ${item.boxColor} p-4 transition-all hover:translate-x-1`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-black/60 border border-zinc-700 flex items-center justify-center text-[10px] text-zinc-300">
                  {index + 1}
                </span>
                <span className="text-xs font-bold text-zinc-100">
                  {item.actor}
                </span>
              </div>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded border w-fit ${item.badgeColor}`}
              >
                {item.badge}
              </span>
            </div>

            <div className="bg-[#08080A] p-2 rounded border border-zinc-800/80 mb-2">
              <code className="text-zinc-300 text-[11px]">{item.code}</code>
            </div>

            <p className="text-[11px] text-zinc-400">{item.desc}</p>
          </div>
        ))}

        {/* Bottom Status */}
        <div className="p-3.5 rounded-lg border-2 border-[#22D3EE]/40 bg-[#0c1822] text-[11px] text-zinc-300 flex items-center justify-between shadow-[0_0_20px_-8px_rgba(34,211,238,0.15)]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-ping" />
            <strong>Resultado:</strong> El agente investiga, programa, ejecuta
            tests y verifica sin salir de tu terminal.
          </span>
          <span className="text-[10px] text-[#22D3EE] bg-[#22D3EE]/15 px-2 py-0.5 rounded border border-[#22D3EE]/30">
            Autonomous Coding
          </span>
        </div>
      </div>
    </div>
  );
};
