import { useAppStore } from '@/store/useAppStore';
import { useGraph } from '@/hooks/useApi';
import { AppSelector } from './AppSelector';
import { NodeInspector } from '@/components/inspector/NodeInspector';
import { Separator } from './Separator';
import type { ServiceNodeData } from '@/types';
import type { Node } from '@xyflow/react';

interface RightPanelProps {
  /** Nodes currently on the canvas — passed so inspector can read data */
  nodes?: Node<ServiceNodeData>[];
}

export function RightPanel({ nodes = [] }: RightPanelProps) {
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const { data } = useGraph(selectedAppId);

  // Merge canvas nodes (may have unsaved edits) with API data
  const inspectorNodes = nodes.length > 0
    ? nodes
    : (data?.nodes ?? []) as Node<ServiceNodeData>[];

  return (
    <aside
      className="w-[280px] flex flex-col shrink-0 border-l border-surface-400/40 bg-surface-200/95 backdrop-blur-sm overflow-y-auto"
      aria-label="Right panel"
    >
      {/* App Selector section */}
      <AppSelector />

      <Separator />

      {/* Node Inspector section */}
      <div className="flex-1 flex flex-col px-3 py-3 gap-3 overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-surface-800 uppercase tracking-wider">
            {selectedNodeId ? 'Node Inspector' : 'Inspector'}
          </h3>
          {selectedNodeId && (
            <span className="text-[10px] text-brand-400 font-mono">{selectedNodeId}</span>
          )}
        </div>
        <NodeInspector
          nodeId={selectedNodeId}
          nodes={inspectorNodes.map((n) => ({ id: n.id, data: n.data }))}
        />
      </div>
    </aside>
  );
}
