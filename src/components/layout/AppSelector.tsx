import { useState } from 'react';
import { ChevronRight, Search, Plus } from 'lucide-react';
import { useApps } from '@/hooks/useApi';
import { useAppStore } from '@/store/useAppStore';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { App } from '@/types';

const APP_COLORS: Record<string, string> = {
  'supertokens-golang': 'from-violet-600 to-violet-800',
  'supertokens-java': 'from-pink-600 to-pink-800',
  'supertokens-python': 'from-orange-500 to-orange-700',
  'supertokens-ruby': 'from-violet-500 to-violet-700',
  'supertokens-go': 'from-cyan-600 to-cyan-800',
};

function AppItem({ app, selected, onSelect }: { app: App; selected: boolean; onSelect: () => void }) {
  const gradient = APP_COLORS[app.id] ?? 'from-brand-600 to-brand-800';
  return (
    <button
      id={`app-${app.id}`}
      onClick={onSelect}
      className={cn(
        'w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
        selected
          ? 'bg-surface-300 text-white'
          : 'text-surface-800 hover:bg-surface-300/60 hover:text-white',
      )}
    >
      <div className="flex items-center gap-2.5">
        <div
          className={cn(
            'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br shrink-0',
            gradient,
          )}
        >
          {app.icon}
        </div>
        <span className="text-sm truncate max-w-[140px]">{app.name}</span>
      </div>
      <ChevronRight className={cn('w-4 h-4 shrink-0 transition-transform', selected && 'text-brand-400')} />
    </button>
  );
}

function AppListSkeleton() {
  return (
    <div className="space-y-1 px-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <Skeleton key={i} className="h-10 w-full rounded-lg" />
      ))}
    </div>
  );
}

export function AppSelector() {
  const [search, setSearch] = useState('');
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedAppId = useAppStore((s) => s.setSelectedAppId);

  const { data, isLoading, isError } = useApps();

  const apps: App[] = data?.apps ?? [];
  const filtered = search
    ? apps.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()))
    : apps;

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="px-3 pt-3">
        <h2 className="text-sm font-semibold text-white">Application</h2>
      </div>

      {/* Search */}
      <div className="px-3 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-surface-700" />
          <input
            id="app-search"
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-8 pl-8 pr-3 rounded-lg bg-surface-300/60 border border-surface-500/40 text-sm text-white placeholder:text-surface-700 focus:outline-none focus:border-brand-500 transition-colors"
          />
        </div>
        <button
          id="add-app-btn"
          className="w-8 h-8 rounded-lg bg-brand-600 hover:bg-brand-500 transition-colors flex items-center justify-center shrink-0"
          title="Add application"
        >
          <Plus className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* App list */}
      <div className="flex flex-col gap-0.5 px-2">
        {isLoading && <AppListSkeleton />}
        {isError && (
          <p className="text-xs text-status-down text-center py-4">Failed to load apps</p>
        )}
        {!isLoading && !isError && filtered.map((app) => (
          <AppItem
            key={app.id}
            app={app}
            selected={app.id === selectedAppId}
            onSelect={() => setSelectedAppId(app.id)}
          />
        ))}
        {!isLoading && !isError && filtered.length === 0 && (
          <p className="text-xs text-surface-700 text-center py-4">No apps found</p>
        )}
      </div>
    </div>
  );
}
