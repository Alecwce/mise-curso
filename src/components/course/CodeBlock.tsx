import { Code, Copy } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface CodeBlockProps {
  code?: string;
  lang?: string;
  filename?: string;
  children?: React.ReactNode;
  className?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  lang = 'toml',
  filename,
  children,
  className,
}) => {
  const [copied, setCopied] = useState(false);
  const codeContent = code || (typeof children === 'string' ? children : '');

  const handleCopy = () => {
    if (codeContent) {
      navigator.clipboard.writeText(codeContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className={cn(
        'my-6 overflow-hidden rounded-xl border border-[#232326] bg-[#0A0A0B] font-mono text-sm shadow-lg',
        className,
      )}
    >
      {/* Code Header */}
      <div className="flex items-center justify-between border-b border-[#232326] bg-[#15151A] px-4 py-2.5">
        <div className="flex items-center space-x-2 text-xs text-[#9CA3AF]">
          <Code className="h-3.5 w-3.5 text-[#22D3EE]" />
          <span className="font-semibold text-[#EDEDEF]">
            {filename || `file.${lang}`}
          </span>
          <span className="rounded bg-[#232326] px-1.5 py-0.5 uppercase text-[10px] text-[#22D3EE]">
            {lang}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center rounded bg-[#232326] px-2.5 py-1 text-xs text-[#9CA3AF] hover:text-[#EDEDEF] transition-colors cursor-pointer"
          title="Copiar código"
          aria-label="Copiar código"
        >
          {copied ? (
            <span className="flex items-center text-[#A3E635] font-bold">
              ¡Copiado! ✅
            </span>
          ) : (
            <span className="flex items-center">
              <Copy className="mr-1 h-3.5 w-3.5" /> Copiar
            </span>
          )}
        </button>
      </div>

      {/* Code Output */}
      <div className="p-4 overflow-x-auto text-xs md:text-sm leading-relaxed text-[#EDEDEF]">
        <pre className="font-mono">
          <code>{codeContent}</code>
        </pre>
      </div>
    </div>
  );
};
