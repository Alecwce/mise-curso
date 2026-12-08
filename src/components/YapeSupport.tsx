import { Check, Coffee, QrCode } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SUPPORT_OPTIONS, YAPE_NAME } from '@/lib/constants';

export const YapeSupport: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(1);
  const [copied, setCopied] = useState(false);

  const handleCopy = (amount: number) => {
    const textToCopy = `Apoyo voluntario S/${amount} para Dev Env Pro: Escanea el QR en mise-curso.pages.dev/#apoyar`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative flex flex-col items-center justify-between rounded-xl border border-[#F472B6]/40 bg-[#15151A] p-6 md:p-8 text-center shadow-[0_0_30px_rgba(244,114,182,0.1)]">
      <div className="absolute -top-3 right-6">
        <Badge variant="pink" className="flex items-center space-x-1">
          <Coffee className="h-3 w-3 mr-1" /> CAFECITO VOLUNTARIO
        </Badge>
      </div>

      <div className="w-full space-y-4">
        <h3 className="font-mono text-2xl font-bold text-white flex items-center justify-center gap-2">
          Invítame un café ☕
        </h3>

        <p className="text-xs md:text-sm text-[#9CA3AF] max-w-md mx-auto leading-relaxed">
          Si la guía te salvó el pellejo, el café corre por tu cuenta causa.
        </p>

        {/* Real Yape QR Image with Brand Watermark */}
        <div className="py-3 flex flex-col items-center justify-center">
          <div className="relative p-2 rounded-2xl bg-[#7C3AED]/20 border-2 border-[#7C3AED]/50 shadow-2xl">
            <img
              src="/yape-qr.png"
              alt={`Yape QR ${YAPE_NAME}`}
              className="w-52 h-52 md:w-56 md:h-56 rounded-xl object-contain bg-white p-1"
            />
            <span className="block mt-1 text-[9px] font-mono text-[#F472B6] opacity-80 uppercase tracking-widest">
              Dev Env Pro • {YAPE_NAME}
            </span>
          </div>
          <div className="mt-3 font-mono text-xs font-semibold text-[#EDEDEF]">
            Titular:{' '}
            <span className="text-[#F472B6] font-bold">{YAPE_NAME}</span>
          </div>
          <div className="text-[11px] font-mono text-[#9CA3AF] mt-0.5">
            Escanea el QR desde tu app Yape, causa.
          </div>
        </div>

        {/* Amount Selector Buttons */}
        <div className="pt-2 space-y-2">
          <span className="block text-xs font-mono text-[#9CA3AF]">
            Selecciona un monto de apoyo:
          </span>
          <div className="flex justify-center gap-3 font-mono">
            {SUPPORT_OPTIONS.map((amount) => {
              const isSelected = selectedAmount === amount;
              return (
                <button
                  key={amount}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amount);
                    handleCopy(amount);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#F472B6] text-black border-[#F472B6] shadow-[0_0_15px_rgba(244,114,182,0.4)] scale-105'
                      : 'bg-[#232326] text-[#EDEDEF] border-[#3F3F46] hover:border-[#F472B6] hover:text-[#F472B6]'
                  }`}
                >
                  S/{amount}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Copy / Action Button */}
      <div className="mt-6 w-full pt-4 border-t border-[#232326]">
        <Button
          variant="pink"
          className="w-full flex items-center justify-center cursor-pointer font-mono font-bold"
          onClick={() => handleCopy(selectedAmount)}
        >
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4 text-black" /> ¡Copiado al
              portapapeles!
            </>
          ) : (
            <>
              <QrCode className="mr-2 h-4 w-4" /> Copiar info Yape S/
              {selectedAmount}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
