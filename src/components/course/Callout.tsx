import { AlertTriangle, Copy, Info, Lightbulb } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface CalloutProps {
  type?: 'warning' | 'tip' | 'info';
  title?: string;
  copyCode?: string;
  children: React.ReactNode;
  className?: string;
}

export const Callout: React.FC<CalloutProps> = ({
  type = 'warning',
  title,
  copyCode,
  children,
  className,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!copyCode) return;
    navigator.clipboard.writeText(copyCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const configs = {
    warning: {
      bg: 'bg-amber-950/20 border-amber-500/40 text-amber-200',
      icon: <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" />,
      defaultTitle: 'Error Común o Advertencia Ninja',
    },
    tip: {
      bg: 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200',
      icon: <Lightbulb className="h-5 w-5 text-[#A3E635] shrink-0" />,
      defaultTitle: 'Tip de Pro Dev',
    },
    info: {
      bg: 'bg-cyan-950/20 border-cyan-500/40 text-cyan-200',
      icon: <Info className="h-5 w-5 text-[#22D3EE] shrink-0" />,
      defaultTitle: 'Nota Técnica',
    },
  };

  const config = configs[type];

  return (
    <div
      className={cn(
        'relative my-6 flex items-start space-x-3.5 rounded-xl border p-4 font-sans text-sm shadow-md',
        config.bg,
        className,
      )}
      role="alert"
    >
      {config.icon}
      <div className="space-y-1 flex-1 pr-8">
        <h5 className="font-mono text-sm font-bold tracking-wide">
          {title || config.defaultTitle}
        </h5>
        <div className="text-xs md:text-sm leading-relaxed opacity-90">
          {children}
        </div>
      </div>

      {copyCode && (
        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-3 right-3 flex items-center space-x-1 rounded-md border border-white/20 bg-black/40 px-2 py-1 text-[11px] font-mono text-white transition-all hover:bg-black/70 cursor-pointer"
          title="Copiar código"
        >
          {copied ? (
            <span className="flex items-center text-[#A3E635] font-bold">
              ¡Copiado! ✅
            </span>
          ) : (
            <>
              <Copy className="h-3 w-3 opacity-75" />
              <span>Copiar</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};
