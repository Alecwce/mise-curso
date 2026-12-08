import type React from 'react';
import { Tabs } from '@/components/ui/tabs';

export const DevToolsTabs: React.FC = () => {
  return (
    <Tabs
      items={[
        {
          id: 'node',
          label: 'Node.js / Bun',
          content: (
            <div className="space-y-2 text-xs md:text-sm">
              <p className="text-[#9CA3AF]">
                Instala Node y Bun en un solo tiro para tu API:
              </p>
              <pre className="bg-[#0A0A0B] p-3 rounded-lg text-[#22D3EE] font-mono">
                mise use node@26 bun@latest
              </pre>
            </div>
          ),
        },
        {
          id: 'python',
          label: 'Python / UV',
          content: (
            <div className="space-y-2 text-xs md:text-sm">
              <p className="text-[#9CA3AF]">
                Configura Python para Data Science o backend:
              </p>
              <pre className="bg-[#0A0A0B] p-3 rounded-lg text-[#A3E635] font-mono">
                mise use python@3.13 uv@latest
              </pre>
            </div>
          ),
        },
        {
          id: 'go',
          label: 'Go / Rust',
          content: (
            <div className="space-y-2 text-xs md:text-sm">
              <p className="text-[#9CA3AF]">
                Entornos de alto rendimiento sin complicaciones:
              </p>
              <pre className="bg-[#0A0A0B] p-3 rounded-lg text-[#F472B6] font-mono">
                mise use go@1.23 rust@stable
              </pre>
            </div>
          ),
        },
      ]}
    />
  );
};
