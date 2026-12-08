import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Terminal as TerminalIcon } from 'lucide-react';
import type React from 'react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface TerminalProps {
  initialCommand?: string;
  outputLines?: string[];
  className?: string;
}

export const Terminal: React.FC<TerminalProps> = ({
  initialCommand = 'mise use node@26',
  outputLines = [
    'mise node@26.7.0 ✓ installed',
    'mise python@3.13.0 ✓ installed',
    'mise env updated -> NODE_ENV=development',
    'ready for dev ops 🚀',
  ],
  className,
}) => {
  const [typedText, setTypedText] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedText(initialCommand);
      setShowOutput(true);
      return;
    }

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx <= initialCommand.length) {
        setTypedText(initialCommand.slice(0, currentIdx));
        currentIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowOutput(true), 300);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [initialCommand, shouldReduceMotion]);

  const handleCopy = () => {
    navigator.clipboard.writeText(initialCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-xl border border-[#232326] bg-[#0A0A0B] shadow-2xl font-mono text-sm',
        className,
      )}
    >
      {/* Terminal Window Header (Warp style) */}
      <div className="flex items-center justify-between border-b border-[#232326] bg-[#15151A] px-4 py-3">
        <div className="flex items-center space-x-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-3 flex items-center text-xs text-[#9CA3AF]">
            <TerminalIcon className="mr-1.5 h-3.5 w-3.5 text-[#22D3EE]" />
            mise-terminal ~ zsh
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center rounded-md bg-[#232326] px-2.5 py-1 text-xs text-[#9CA3AF] hover:text-[#EDEDEF] transition-colors cursor-pointer"
          title="Copiar comando"
          aria-label="Copiar comando"
        >
          {copied ? (
            <>
              <Check className="mr-1 h-3.5 w-3.5 text-[#A3E635]" /> Copiado
            </>
          ) : (
            <>
              <Copy className="mr-1 h-3.5 w-3.5" /> Copiar
            </>
          )}
        </button>
      </div>

      {/* Terminal Content Body */}
      <div className="p-5 font-mono text-xs md:text-sm space-y-3">
        <div className="flex items-center space-x-2">
          <span className="text-[#F472B6]">~/my-project</span>
          <span className="text-[#22D3EE]">❯</span>
          <span className="text-[#EDEDEF]">{typedText}</span>
          <motion.span
            animate={
              shouldReduceMotion ? { opacity: 1 } : { opacity: [0, 1, 0] }
            }
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block h-4 w-2 bg-[#22D3EE]"
          />
        </div>

        {showOutput && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-1.5 pt-1 text-[#9CA3AF]"
          >
            {outputLines.map((line) => (
              <div key={line} className="flex items-start">
                {line.includes('✓') ? (
                  <span className="text-[#A3E635]">{line}</span>
                ) : line.includes('NODE_ENV') ? (
                  <span className="text-[#22D3EE]">{line}</span>
                ) : (
                  <span>{line}</span>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
