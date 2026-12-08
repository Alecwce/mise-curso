import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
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
import { Badge } from '@/components/ui/badge';

export interface ModuleCardProps {
  slug: string;
  order: number;
  title: string;
  duration: string;
  icon: string;
  description: string;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Terminal,
  Zap,
  Wrench,
  FolderKey,
  ShieldCheck,
  Sparkles,
  Puzzle,
  Webhook,
  Lock,
  GitBranch,
  Code,
};

export const ModuleCard: React.FC<ModuleCardProps> = ({
  slug,
  order,
  title,
  duration,
  icon,
  description,
}) => {
  const IconComponent = ICON_MAP[icon] || Terminal;
  const shouldReduceMotion = useReducedMotion();
  const targetHref = slug.startsWith('/') ? slug : `/${slug}`;

  return (
    <motion.div
      whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#232326] bg-[#15151A] p-6 transition-all hover:border-[#22D3EE]/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] cursor-pointer"
    >
      <div className="space-y-4">
        {/* Module Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE]">
              <IconComponent className="h-5 w-5" />
            </span>
            <Badge variant="cyan">Módulo {order}</Badge>
          </div>

          <span className="flex items-center text-xs font-mono text-[#9CA3AF]">
            <Clock className="mr-1 h-3.5 w-3.5" />
            {duration}
          </span>
        </div>

        {/* Module Content */}
        <div>
          <h3 className="font-mono text-lg font-bold text-[#EDEDEF] group-hover:text-[#22D3EE] transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-xs md:text-sm text-[#9CA3AF] line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Module Footer Link */}
      <div className="mt-6 border-t border-[#232326] pt-4 flex items-center justify-between text-xs font-mono text-[#22D3EE]">
        <span className="font-semibold">Iniciar Módulo</span>
        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </div>

      <a
        href={targetHref}
        className="absolute inset-0 z-10"
        aria-label={`Ver lección ${title}`}
      >
        <span className="sr-only">Ir a {title}</span>
      </a>
    </motion.div>
  );
};
