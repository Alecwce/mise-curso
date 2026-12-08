import { useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Terminal as TerminalIcon,
  XCircle,
} from 'lucide-react';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explain: string;
}

export interface QuizProps {
  questions: QuizQuestion[];
  title?: string;
}

export const Quiz: React.FC<QuizProps> = ({
  questions = [],
  title = 'Reto Ninja 🥷',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  if (!questions || questions.length === 0) {
    return null;
  }

  const currentQ = questions[currentIndex] || questions[0];
  const isCorrect =
    selectedOption !== null && selectedOption === currentQ.correct;

  // Mini Confetti particle physics on perfect score
  useEffect(() => {
    if (
      !isFinished ||
      correctAnswersCount !== questions.length ||
      shouldReduceMotion
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const colors = ['#A3E635', '#22D3EE', '#F472B6', '#FACC15', '#FFFFFF'];
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      rotation: number;
      vrot: number;
    }> = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 3,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * -6 - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 3,
        rotation: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 10,
      });
    }

    let animationFrameId: number;
    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // gravity
        p.rotation += p.vrot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      frame++;
      if (frame < 120) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isFinished, correctAnswersCount, questions.length, shouldReduceMotion]);

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQ.correct) {
      setCorrectAnswersCount((prev) => prev + 1);
    }
  };

  const handleRetryQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectAnswersCount(0);
    setIsFinished(false);
  };

  // Peruvian verdict message
  const getFeedbackMessage = () => {
    const total = questions.length;
    const ratio = correctAnswersCount / total;

    if (ratio === 1) {
      return {
        badge: 'NIVEL SENIOR NINJA',
        badgeVariant: 'lime' as const,
        title: '¡Asu mare causa, eres un Senior Ninja de la terminal! 🥷🔥',
        desc: 'Dominas los conceptos clave al 100% y sin renegar gratis. ¡A romperla en producción!',
      };
    }
    if (ratio >= 0.6) {
      return {
        badge: 'CASI PRO',
        badgeVariant: 'cyan' as const,
        title: '¡Bacán mano! Estás a un paso de ser invencible 💪',
        desc: 'Buen puntaje causita. Dale un repaso a los puntos flojos y le ganas a cualquier tech lead.',
      };
    }
    return {
      badge: 'EN APRENDIZAJE',
      badgeVariant: 'muted' as const,
      title: 'Tranquilo causita, nadie nace sabiendo ☕',
      desc: 'Vuelve a chequear la guía con calma, dale otra vuelta a los comandos y reintenta el reto.',
    };
  };

  const verdict = getFeedbackMessage();

  return (
    <div className="relative my-10 overflow-hidden rounded-2xl border border-[#232326] bg-[#0E0E12] font-mono shadow-2xl">
      {/* Canvas for Confetti */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      {/* Terminal Window Header Bar */}
      <div className="flex items-center justify-between border-b border-[#232326] bg-[#15151A] px-4 py-3 text-xs">
        <div className="flex items-center space-x-2">
          <TerminalIcon className="h-4 w-4 text-[#A3E635]" />
          <span className="font-bold text-white tracking-wide">{title}</span>
        </div>

        <div className="flex items-center space-x-2">
          {!isFinished ? (
            <Badge variant="cyan" className="text-[10px] py-0 px-2">
              Pregunta {currentIndex + 1}/{questions.length}
            </Badge>
          ) : (
            <Badge variant="lime" className="text-[10px] py-0 px-2">
              Resultados
            </Badge>
          )}
        </div>
      </div>

      {/* Quiz Body */}
      <div className="p-5 sm:p-7">
        {!isFinished ? (
          <div className="space-y-6">
            {/* Question Text */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                <span className="text-[#A3E635]">❯</span>
                <span className="text-[#22D3EE] font-bold">
                  reto --step={currentIndex + 1}
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                {currentQ.q}
              </h4>
            </div>

            {/* Options Buttons (Tap/Click Friendly) */}
            <div className="space-y-2.5">
              {currentQ.options.map((option, idx) => {
                const isThisSelected = selectedOption === idx;
                const isThisCorrect = idx === currentQ.correct;

                let buttonStyles =
                  'border-[#232326] bg-[#15151A] text-[#EDEDEF] hover:border-[#22D3EE]/50 hover:bg-[#1A1A22] active:scale-[0.99]';

                if (isAnswered) {
                  if (isThisCorrect) {
                    buttonStyles =
                      'border-[#A3E635] bg-[#A3E635]/15 text-[#A3E635] font-bold shadow-[0_0_20px_rgba(163,230,53,0.2)]';
                  } else if (isThisSelected) {
                    buttonStyles =
                      'border-amber-500 bg-amber-950/30 text-amber-200';
                  } else {
                    buttonStyles =
                      'border-[#1F1F23] bg-[#0A0A0B] text-[#6B7280] opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                    className={`w-full flex items-start text-left p-3.5 sm:p-4 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${buttonStyles}`}
                  >
                    <span className="mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0A0A0B] border border-white/10 text-xs font-bold text-[#22D3EE]">
                      [{idx + 1}]
                    </span>
                    <span className="flex-1 mt-0.5 leading-relaxed">
                      {option}
                    </span>
                    {isAnswered && isThisCorrect && (
                      <CheckCircle2 className="h-5 w-5 text-[#A3E635] shrink-0 ml-2 mt-0.5" />
                    )}
                    {isAnswered && isThisSelected && !isThisCorrect && (
                      <XCircle className="h-5 w-5 text-amber-400 shrink-0 ml-2 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer Feedback & Explanation Box */}
            {isAnswered && (
              <div
                className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed animate-fadeIn ${
                  isCorrect
                    ? 'bg-[#A3E635]/10 border-[#A3E635]/40 text-[#EDEDEF]'
                    : 'bg-amber-950/20 border-amber-500/40 text-amber-200'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isCorrect ? (
                    <Sparkles className="h-5 w-5 text-[#A3E635] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 flex-1">
                    <div className="font-bold">
                      {isCorrect ? '✅ ¡Bacán causa!' : '❌ Reniega no, mira:'}
                    </div>
                    <p className="text-xs text-[#D1D5DB]">{currentQ.explain}</p>
                  </div>
                </div>

                {/* Next Question / Retry Question CTA */}
                <div className="mt-4 flex justify-end gap-2 border-t border-white/10 pt-3">
                  {!isCorrect && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleRetryQuestion}
                      className="border-amber-500/40 text-amber-200 hover:bg-amber-500/10 cursor-pointer"
                    >
                      <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                      Reintentar pregunta
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant={isCorrect ? 'lime' : 'cyan'}
                    size="sm"
                    onClick={handleNext}
                    className="font-bold cursor-pointer"
                  >
                    <span>
                      {currentIndex + 1 < questions.length
                        ? 'Siguiente pregunta →'
                        : 'Ver resultado final 🚀'}
                    </span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Finished Final Score Screen */
          <div className="space-y-6 text-center py-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A3E635]/10 border border-[#A3E635]/30 text-[#A3E635]">
              <Award className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <Badge variant={verdict.badgeVariant} className="px-3 py-1">
                {verdict.badge}
              </Badge>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {verdict.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-md mx-auto leading-relaxed">
                {verdict.desc}
              </p>
            </div>

            {/* Score Numbers Card */}
            <div className="mx-auto max-w-xs rounded-xl border border-[#232326] bg-[#15151A] p-4 font-mono text-center">
              <div className="text-[11px] text-[#9CA3AF] uppercase tracking-wider">
                Puntaje Obtenido
              </div>
              <div className="mt-1 text-3xl font-extrabold text-[#A3E635]">
                {correctAnswersCount} / {questions.length}
              </div>
              <div className="text-[10px] text-[#22D3EE] mt-1 font-semibold">
                {Math.round((correctAnswersCount / questions.length) * 100)}% de
                efectividad
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="button"
                variant="lime"
                onClick={handleRestartQuiz}
                className="font-mono font-bold cursor-pointer px-6"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reiniciar Reto Ninja
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
