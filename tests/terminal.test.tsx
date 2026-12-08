import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Terminal } from '../src/components/course/Terminal';

describe('Terminal component', () => {
  it('renders terminal window header and elements', () => {
    render(<Terminal initialCommand="mise use node@26" />);
    expect(screen.getByText(/mise-terminal ~ zsh/i)).toBeDefined();
    expect(screen.getByTitle('Copiar comando')).toBeDefined();
  });
});
