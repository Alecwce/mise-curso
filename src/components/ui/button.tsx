import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'pink' | 'cyan' | 'lime';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'default', size = 'md', children, ...props },
    ref,
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center rounded-full font-mono text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

    const variants = {
      default:
        'bg-white text-black hover:bg-neutral-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]',
      outline:
        'border border-[#232326] bg-transparent text-[#EDEDEF] hover:border-[#22D3EE] hover:text-[#22D3EE]',
      ghost:
        'bg-transparent text-[#9CA3AF] hover:text-white hover:bg-[#15151A]',
      pink: 'bg-[#F472B6] text-black hover:bg-[#f259aa] hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(244,114,182,0.5)]',
      cyan: 'bg-[#22D3EE] text-black hover:bg-[#06b6d4] hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]',
      lime: 'bg-[#A3E635] text-black hover:bg-[#84cc16] hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(163,230,53,0.5)]',
    };

    const sizes = {
      sm: 'h-8 px-4 text-xs',
      md: 'h-10 px-6 text-sm',
      lg: 'h-12 px-8 text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
