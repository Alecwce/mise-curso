import { describe, it, expect } from 'vitest';
import { cn } from '../src/lib/utils';

describe('cn utility function', () => {
  it('should merge class names correctly', () => {
    const result = cn('bg-black', 'text-white');
    expect(result).toBe('bg-black text-white');
  });

  it('should resolve tailwind class conflicts correctly', () => {
    const result = cn('px-2', 'px-4', 'text-red-500', 'text-blue-500');
    expect(result).toBe('px-4 text-blue-500');
  });

  it('should handle conditional class names', () => {
    const isTrue = true;
    const isFalse = false;
    const result = cn('base', isTrue && 'active', isFalse && 'disabled');
    expect(result).toBe('base active');
  });
});
