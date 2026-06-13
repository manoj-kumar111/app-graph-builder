import { GitBranch, Database, Package, Leaf, Layers, BarChart3, Network } from 'lucide-react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'github', icon: <Network className="w-5 h-5" />, label: 'Network' },
  { id: 'database', icon: <Database className="w-5 h-5" />, label: 'Database', active: true },
  { id: 'packages', icon: <Package className="w-5 h-5" />, label: 'Packages' },
  { id: 'leaf', icon: <Leaf className="w-5 h-5" />, label: 'Environment' },
  { id: 'layers', icon: <Layers className="w-5 h-5" />, label: 'Layers' },
  { id: 'metrics', icon: <BarChart3 className="w-5 h-5" />, label: 'Metrics' },
  { id: 'graph', icon: <GitBranch className="w-5 h-5" />, label: 'Graph' },
];

function NavButton({ item }: { item: NavItem }) {
  return (
    <Tooltip.Provider delayDuration={200}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            id={`nav-${item.id}`}
            className={cn(
              'w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
              item.active
                ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30'
                : 'text-surface-700 hover:bg-surface-300 hover:text-white',
            )}
          >
            {item.icon}
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="right"
            className="z-50 bg-surface-300 text-white text-xs px-2.5 py-1.5 rounded-lg border border-surface-500/50 shadow-xl"
          >
            {item.label}
            <Tooltip.Arrow className="fill-surface-300" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export function LeftRail() {
  return (
    <nav
      className="w-14 flex flex-col items-center py-3 gap-2 border-r border-surface-400/40 bg-surface-100/95 backdrop-blur-sm z-10 shrink-0"
      aria-label="Primary navigation"
    >
      {NAV_ITEMS.map((item) => (
        <NavButton key={item.id} item={item} />
      ))}
    </nav>
  );
}
