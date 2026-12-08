import type * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'cyan' | 'lime' | 'pink' | 'muted';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'cyan',
  children,
  ...props
}) => {
  const variants = {
    cyan: 'bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30',
    lime: 'bg-[#A3E635]/15 text-[#A3E635] border border-[#A3E635]/30',
    pink: 'bg-[#F472B6]/15 text-[#F472B6] border border-[#F472B6]/30',
    muted: 'bg-[#232326] text-[#9CA3AF] border border-[#232326]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
};
