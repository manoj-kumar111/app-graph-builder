import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { PanelRight, Moon, Share2, Zap } from 'lucide-react';

export function TopBar() {
  const toggleMobilePanel = useAppStore((s) => s.toggleMobilePanel);
  const simulateError = useAppStore((s) => s.simulateError);
  const toggleSimulateError = useAppStore((s) => s.toggleSimulateError);
  const selectedAppId = useAppStore((s) => s.selectedAppId);

  const handleToggleError = async () => {
    try {
      await fetch('/api/toggle-error', { method: 'POST' });
    } catch {
      // ignore
    }
    toggleSimulateError();
  };

  return (
    <header className="h-12 flex items-center justify-between px-4 border-b border-surface-400/40 bg-surface-100/95 backdrop-blur-sm z-20 shrink-0">
      {/* Left: Brand + current app */}
      <div className="flex items-center gap-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-900/40">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-bold text-white tracking-tight hidden sm:block">
            Graph<span className="text-brand-400">Builder</span>
          </span>
        </div>

        <div className="hidden sm:block w-px h-5 bg-surface-500/50" />

        {/* Current app breadcrumb */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-brand-600/80 flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">S</span>
          </div>
          <span className="text-sm text-surface-800 max-w-[180px] truncate">
            {selectedAppId}
          </span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Error simulation toggle */}
        <Button
          id="toggle-error-btn"
          variant={simulateError ? 'destructive' : 'ghost'}
          size="sm"
          onClick={() => void handleToggleError()}
          title="Toggle API error simulation"
          className="text-xs"
        >
          {simulateError ? '⚠ Error ON' : 'Simulate Error'}
        </Button>

        {/* Placeholder actions */}
        <Button variant="ghost" size="icon" title="Share" id="share-btn">
          <Share2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Theme" id="theme-btn">
          <Moon className="w-4 h-4" />
        </Button>

        {/* Mobile panel toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={toggleMobilePanel}
          title="Open panel"
          id="mobile-panel-btn"
        >
          <PanelRight className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}
