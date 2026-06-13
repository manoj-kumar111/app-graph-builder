import type { Node } from '@xyflow/react';
import { useAppStore } from '@/store/useAppStore';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { AppSelector } from './AppSelector';
import { NodeInspector } from '@/components/inspector/NodeInspector';
import { Separator } from './Separator';
import type { ServiceNodeData } from '@/types';

interface MobileDrawerProps {
  nodes?: Node<ServiceNodeData>[];
}

export function MobileDrawer({ nodes = [] }: MobileDrawerProps) {
  const isMobilePanelOpen = useAppStore((s) => s.isMobilePanelOpen);
  const setMobilePanelOpen = useAppStore((s) => s.setMobilePanelOpen);
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);

  return (
    <Dialog open={isMobilePanelOpen} onOpenChange={setMobilePanelOpen}>
      <DialogContent aria-label="Side panel">
        <DialogHeader>
          <DialogTitle>App Graph Builder</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col h-full overflow-y-auto pb-6">
          <AppSelector />
          <Separator />
          <div className="flex-1 px-3 py-3">
            <h3 className="text-xs font-semibold text-surface-800 uppercase tracking-wider mb-3">Inspector</h3>
            <NodeInspector
              nodeId={selectedNodeId}
              nodes={nodes.map((n) => ({ id: n.id, data: n.data }))}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
