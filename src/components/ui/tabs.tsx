import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultTab?: string;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ items, defaultTab, className }) => {
  const [activeTab, setActiveTab] = React.useState<string>(
    defaultTab || items[0]?.id || '',
  );

  return (
    <div
      className={cn(
        'w-full rounded-xl border border-[#232326] bg-[#15151A] p-4',
        className,
      )}
    >
      <div
        className="flex space-x-2 border-b border-[#232326] pb-3"
        role="tablist"
      >
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'rounded-md px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer',
                isActive
                  ? 'bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                  : 'text-[#9CA3AF] hover:text-[#EDEDEF] hover:bg-[#0A0A0B]',
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="pt-4">
        {items.map((item) => (
          <div
            key={item.id}
            role="tabpanel"
            className={
              activeTab === item.id ? 'block animate-fade-in' : 'hidden'
            }
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
};
