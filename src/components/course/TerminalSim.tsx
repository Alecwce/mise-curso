import { useReducedMotion } from 'framer-motion';
import {
  BatteryMedium,
  CheckCircle2,
  Play,
  RotateCcw,
  Smartphone,
  Terminal as TerminalIcon,
  Wifi,
} from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface TerminalStep {
  cmd: string;
  output?: string;
  note?: string;
}

export interface TerminalSimProps {
  where?: 'Termux' | 'Ubuntu' | 'Laptop';
  steps: TerminalStep[];
  title?: string;
}

export const TerminalSim: React.FC<TerminalSimProps> = ({
  where = 'Termux',
  steps = [],
  title = 'Simulador de Terminal',
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [executedSteps, setExecutedSteps] = useState<number[]>([]);
  const [typedCommand, setTypedCommand] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const currentStep = steps[currentStepIndex] || steps[0];
  const isFinished = executedSteps.length === steps.length && steps.length > 0;

  const badgeConfig = {
    Termux: {
      variant: 'lime' as const,
      label: '📱 Termux (Android)',
      promptUser: 'u0_a245@localhost',
      promptSymbol: '~/storage $',
      borderAccent: 'border-[#A3E635]/40',
      shadowGlow: 'shadow-[0_0_35px_rgba(163,230,53,0.12)]',
    },
    Ubuntu: {
      variant: 'cyan' as const,
      label: '🐧 Ubuntu Proot',
      promptUser: 'dev@ubuntu',
      promptSymbol: '➜ ~',
      borderAccent: 'border-[#22D3EE]/40',
      shadowGlow: 'shadow-[0_0_35px_rgba(34,211,238,0.12)]',
    },
    Laptop: {
      variant: 'pink' as const,
      label: '💻 Laptop Terminal',
      promptUser: 'alex@macbook',
      promptSymbol: 'my-project ❯',
      borderAccent: 'border-[#F472B6]/40',
      shadowGlow: 'shadow-[0_0_35px_rgba(244,114,182,0.12)]',
    },
  };

  const currentConfig = badgeConfig[where] || badgeConfig.Termux;

  // Handle typing animation when executing a step
  const executeCurrentStep = () => {
    if (isTyping || isFinished || !currentStep) return;

    if (shouldReduceMotion) {
      setTypedCommand(currentStep.cmd);
      setExecutedSteps((prev) => [...prev, currentStepIndex]);
      if (currentStepIndex + 1 < steps.length) {
        setCurrentStepIndex((prev) => prev + 1);
      }
      return;
    }

    setIsTyping(true);
    setTypedCommand('');
    const fullCmd = currentStep.cmd;
    let charIndex = 0;

    const interval = setInterval(() => {
      charIndex++;
      setTypedCommand(fullCmd.slice(0, charIndex));
      if (charIndex >= fullCmd.length) {
        clearInterval(interval);
        setIsTyping(false);
        setExecutedSteps((prev) => [...prev, currentStepIndex]);
        if (currentStepIndex + 1 < steps.length) {
          setCurrentStepIndex((prev) => prev + 1);
        }
      }
    }, 28);
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
    setExecutedSteps([]);
    setTypedCommand('');
    setIsTyping(false);
  };

  return (
    <div className="my-8 flex flex-col items-center">
      {/* Desktop/Tablet Mobile Phone Frame Container */}
      <div
        className={`w-full max-w-md rounded-3xl border-2 ${currentConfig.borderAccent} bg-[#0A0A0B] p-2.5 sm:p-3.5 shadow-2xl ${currentConfig.shadowGlow} transition-all`}
      >
        {/* Smartphone Top Notch & Hardware Speaker Bar */}
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#1F1F23] bg-[#121217] rounded-t-2xl text-[10px] font-mono text-[#9CA3AF]">
          <div className="flex items-center space-x-1.5">
            <span className="font-bold text-white">12:00</span>
            <span className="opacity-75">PM</span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="h-1.5 w-12 rounded-full bg-[#232326]"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-[#232326]"></div>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <Wifi className="h-3 w-3 text-[#A3E635]" />
            <BatteryMedium className="h-3.5 w-3.5 text-[#22D3EE]" />
          </div>
        </div>

        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between border-b border-[#232326] bg-[#15151A] px-3.5 py-2.5 text-xs font-mono">
          <div className="flex items-center space-x-2">
            <TerminalIcon className="h-3.5 w-3.5 text-[#A3E635]" />
            <span className="font-bold text-white text-[11px] truncate">
              {title}
            </span>
          </div>
          <Badge
            variant={currentConfig.variant}
            className="text-[10px] py-0 px-2"
          >
            {currentConfig.label}
          </Badge>
        </div>

        {/* Terminal Screen / Output Body */}
        <div className="min-h-[220px] max-h-[340px] overflow-y-auto bg-[#070709] p-3.5 sm:p-4 font-mono text-xs text-[#EDEDEF] space-y-3.5">
          {/* Welcome Prompt */}
          <div className="text-[10px] text-[#6B7280] border-b border-[#1F1F23]/60 pb-2">
            Termux 0.118.1 • Android Linux arm64 • Tap para ejecutar
          </div>

          {/* History of executed steps */}
          {steps.map((step, idx) => {
            const hasExecuted = executedSteps.includes(idx);
            const isCurrentlyTypingThis = isTyping && idx === currentStepIndex;

            if (!hasExecuted && !isCurrentlyTypingThis) return null;

            return (
              <div key={idx} className="space-y-1.5 animate-fadeIn">
                {/* Command Line */}
                <div className="flex items-start flex-wrap gap-1">
                  <span className="text-[#A3E635] font-semibold shrink-0">
                    {currentConfig.promptSymbol}
                  </span>
                  <span className="text-white font-bold">
                    {isCurrentlyTypingThis ? typedCommand : step.cmd}
                  </span>
                  {isCurrentlyTypingThis && (
                    <span className="inline-block h-3.5 w-1.5 bg-[#22D3EE] animate-pulse"></span>
                  )}
                </div>

                {/* Command Output */}
                {hasExecuted && step.output && (
                  <pre className="whitespace-pre-wrap rounded-md bg-[#101015] p-2.5 text-[11px] leading-relaxed text-[#22D3EE] border border-[#232326]">
                    {step.output}
                  </pre>
                )}

                {/* Educational Step Note */}
                {hasExecuted && step.note && (
                  <div className="flex items-start gap-1.5 rounded-md bg-[#A3E635]/10 border border-[#A3E635]/30 p-2 text-[11px] text-[#EDEDEF]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#A3E635] shrink-0 mt-0.5" />
                    <span>{step.note}</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Current Active Waiting Prompt */}
          {!isFinished && !isTyping && (
            <div className="flex items-center space-x-1 pt-1">
              <span className="text-[#A3E635] font-semibold">
                {currentConfig.promptSymbol}
              </span>
              <span className="text-[#9CA3AF] italic text-[11px]">
                {currentStep?.cmd}
              </span>
              <span className="inline-block h-3.5 w-1.5 bg-[#A3E635] animate-pulse"></span>
            </div>
          )}

          {/* Finished Message */}
          {isFinished && (
            <div className="pt-2 text-center text-xs text-[#A3E635] font-bold bg-[#A3E635]/10 rounded-lg p-2 border border-[#A3E635]/30">
              🎉 ¡Comandos completados al 100% en tu terminal móvil!
            </div>
          )}
        </div>

        {/* Step Controller / Interactive TAP Bar (Touch-first) */}
        <div className="mt-2 border-t border-[#1F1F23] bg-[#121217] p-3 rounded-b-2xl flex items-center justify-between gap-2 font-mono">
          <div className="flex items-center space-x-1 text-[11px] text-[#9CA3AF]">
            <span className="text-white font-bold">
              Paso {Math.min(executedSteps.length + 1, steps.length)}/
              {steps.length}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {executedSteps.length > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="h-8 px-2.5 text-xs text-[#9CA3AF] hover:text-white border-[#232326] cursor-pointer"
                title="Reiniciar simulador"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                <span>Reiniciar</span>
              </Button>
            )}

            {!isFinished ? (
              <Button
                type="button"
                variant="lime"
                size="sm"
                onClick={executeCurrentStep}
                disabled={isTyping}
                className="h-8 px-3.5 text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>
                  {isTyping ? 'Escribiendo...' : '▶ Ejecutar comando'}
                </span>
              </Button>
            ) : (
              <Button
                type="button"
                variant="cyan"
                size="sm"
                onClick={handleReset}
                className="h-8 px-3 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                <span>Correr de nuevo</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Frame Subtitle */}
      <span className="mt-2 flex items-center gap-1 text-[11px] font-mono text-[#6B7280]">
        <Smartphone className="h-3 w-3 text-[#A3E635]" />
        Vista simulada: interactúa con toques en pantalla
      </span>
    </div>
  );
};
