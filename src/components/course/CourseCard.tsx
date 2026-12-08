import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code,
  FolderKey,
  GitBranch,
  Lock,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Wrench,
  Zap,
} from 'lucide-react';
import type React from 'react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import type { CourseItem, CourseModuleItem } from '@/lib/constants';

export interface CourseCardProps {
  course: CourseItem;
  modulesPreview?: CourseModuleItem[];
  index?: number;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Terminal,
  Zap,
  Wrench,
  FolderKey,
  ShieldCheck,
  Sparkles,
  GitBranch,
  Puzzle,
  Webhook,
  Lock,
  Code,
};

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  modulesPreview = [],
  index = 0,
}) => {
  const IconComponent = ICON_MAP[course.icon] || Terminal;
  const shouldReduceMotion = useReducedMotion();

  const [completedCount, setCompletedCount] = useState<number>(0);
  const [nextPendingSlug, setNextPendingSlug] = useState<string | null>(null);

  const isAvailable = course.status === 'disponible';
  const isProgress = course.status === 'en-progreso';
  const totalModules = course.modules || modulesPreview.length || 0;
  const previewList = modulesPreview.slice(0, 4);

  // Read progress from localStorage (dev-env-pro-progress)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('dev-env-pro-progress');
      if (stored) {
        const completedSlugs: string[] = JSON.parse(stored);
        if (Array.isArray(completedSlugs)) {
          const completedInThisCourse = completedSlugs.filter((slug) =>
            slug.startsWith(`${course.slug}/`),
          );
          setCompletedCount(completedInThisCourse.length);

          // Find first pending module in this course
          const pending = modulesPreview.find(
            (m) => !completedSlugs.includes(`${course.slug}/${m.slug}`),
          );
          if (pending) {
            setNextPendingSlug(pending.slug);
          }
        }
      }
    } catch {
      // Fail gracefully
    }
  }, [course.slug, modulesPreview]);

  const hasProgress = completedCount > 0 && totalModules > 0;
  const isFullyCompleted = hasProgress && completedCount >= totalModules;
  const progressPercent = hasProgress
    ? Math.min(Math.round((completedCount / totalModules) * 100), 100)
    : 0;

  // Determine target link
  let targetHref = `/guias/${course.slug}`;
  if (hasProgress && nextPendingSlug && !isFullyCompleted) {
    targetHref = `/guias/${course.slug}/${nextPendingSlug}`;
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        duration: 0.35,
        delay: (index % 6) * 0.08,
        ease: 'easeOut',
      }}
      whileHover={
        shouldReduceMotion || !isAvailable ? {} : { y: -4, scale: 1.01 }
      }
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#1F1F23] bg-[#0A0A0B] p-6 transition-all ${
        isAvailable
          ? 'hover:border-[#A3E635]/60 hover:shadow-[0_0_30px_rgba(163,230,53,0.12)] cursor-pointer'
          : 'opacity-65 cursor-not-allowed'
      }`}
    >
      <div className="space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#A3E635]/10 border border-[#A3E635]/30 text-[#A3E635]">
              <IconComponent className="h-5 w-5" />
            </span>
            {isFullyCompleted ? (
              <Badge variant="lime" className="flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> COMPLETADO
              </Badge>
            ) : isAvailable ? (
              <Badge variant="lime">100% GRATIS</Badge>
            ) : isProgress ? (
              <Badge variant="cyan">En Progreso</Badge>
            ) : (
              <Badge variant="muted">Próximamente</Badge>
            )}
          </div>

          {course.modules && (
            <span className="flex items-center text-xs font-mono text-[#9CA3AF]">
              <BookOpen className="mr-1 h-3.5 w-3.5 text-[#22D3EE]" />
              {course.modules} Módulos
            </span>
          )}
        </div>

        {/* Content */}
        <div>
          <h4 className="font-mono text-lg font-bold text-[#EDEDEF] group-hover:text-[#A3E635] transition-colors">
            {course.title}
          </h4>
          <p className="mt-2 text-xs md:text-sm text-[#9CA3AF] line-clamp-2 leading-relaxed">
            {course.desc}
          </p>
        </div>

        {/* Dynamic Mini Progress Bar if user has started this course */}
        {hasProgress && (
          <div className="rounded-lg border border-[#232326] bg-[#121217] p-2.5 font-mono text-[11px] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[#9CA3AF]">Tu progreso:</span>
              <span className="text-[#22D3EE] font-bold">
                {completedCount}/{totalModules} ({progressPercent}%)
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A0A0B]">
              <div
                className="h-full bg-gradient-to-r from-[#22D3EE] to-[#A3E635] rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Lesson Preview List */}
        {previewList.length > 0 && (
          <div className="my-4 border-t border-[#1F1F23] pt-3 space-y-2">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#9CA3AF] flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3 text-[#A3E635]" />
              Lecciones de la guía:
            </div>
            <ul className="space-y-1.5 font-mono">
              {previewList.map((mod) => (
                <li
                  key={mod.slug}
                  className="flex items-center justify-between text-[11px] text-[#9CA3AF] group-hover:text-[#EDEDEF] transition-colors"
                >
                  <span className="flex items-center truncate mr-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#22D3EE] mr-2 shrink-0"></span>
                    <span className="truncate">{mod.title}</span>
                  </span>
                  <span className="text-[10px] text-[#6B7280] font-mono shrink-0">
                    {mod.duration}
                  </span>
                </li>
              ))}
              {modulesPreview.length > 4 && (
                <li className="text-[10px] text-[#22D3EE] font-mono pt-1">
                  + {modulesPreview.length - 4} lecciones adicionales...
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 border-t border-[#1F1F23] pt-4 flex items-center justify-between text-xs font-mono">
        <span className="font-bold text-[#9CA3AF]">
          {course.modules ? `${course.modules} Lecciones` : 'Guía Libre'}
        </span>

        {isAvailable ? (
          hasProgress && !isFullyCompleted ? (
            <span className="flex items-center text-[#22D3EE] font-bold group-hover:translate-x-1 transition-transform">
              Continuar <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </span>
          ) : (
            <span className="flex items-center text-[#A3E635] font-bold group-hover:translate-x-1 transition-transform">
              Ver Guía <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </span>
          )
        ) : (
          <span className="text-[#9CA3AF]">Bloqueado</span>
        )}
      </div>

      {isAvailable && (
        <a
          href={targetHref}
          className="absolute inset-0 z-10"
          aria-label={`Ver guía ${course.title}`}
        >
          <span className="sr-only">Ir a la guía {course.title}</span>
        </a>
      )}
    </motion.div>
  );
};
