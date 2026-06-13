import { useCallback } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { StatusPill } from './StatusPill';
import { ConfigTab } from './ConfigTab';
import { RuntimeTab } from './RuntimeTab';
import { useAppStore } from '@/store/useAppStore';
import { Server, Database, Globe2, MousePointer2 } from 'lucide-react';
import type { ServiceNodeData } from '@/types';

interface NodeInspectorProps {
  nodeId: string | null;
  nodes: Array<{ id: string; data: ServiceNodeData }>;
}

const NODE_TYPE_ICON: Record<string, React.ReactNode> = {
  service: <Server className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  gateway: <Globe2 className="w-4 h-4" />,
};

export function NodeInspector({ nodeId, nodes }: NodeInspectorProps) {
  const activeTab = useAppStore((s) => s.activeInspectorTab);
  const setActiveTab = useAppStore((s) => s.setActiveInspectorTab);

  const selectedNode = nodes.find((n) => n.id === nodeId);

  const updateNodeData = useCallback((patch: Partial<ServiceNodeData>) => {
    if (!nodeId) return;
    const fn = (window as unknown as { __updateNodeData?: (id: string, p: Partial<ServiceNodeData>) => void }).__updateNodeData;
    fn?.(nodeId, patch);
  }, [nodeId]);

  if (!selectedNode) {
    return (
      <div className="flex flex-col items-center justify-center h-[200px] gap-3 text-center px-4">
        <div className="w-10 h-10 rounded-xl bg-surface-300 flex items-center justify-center">
          <MousePointer2 className="w-5 h-5 text-surface-700" />
        </div>
        <div>
          <p className="text-sm text-white font-medium">No node selected</p>
          <p className="text-xs text-surface-700 mt-0.5">Click any node on the canvas to inspect it</p>
        </div>
      </div>
    );
  }

  const { data } = selectedNode;

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      {/* Inspector header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
            {NODE_TYPE_ICON[data.nodeType] ?? <Server className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">{data.label}</p>
            <p className="text-[10px] text-surface-700 capitalize">{data.nodeType} · {data.region}</p>
          </div>
        </div>
        <StatusPill status={data.status} />
      </div>

      {/* Description if present */}
      {data.description && (
        <p className="text-xs text-surface-800 leading-relaxed bg-surface-300/40 rounded-lg px-3 py-2 border border-surface-500/20">
          {data.description}
        </p>
      )}

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as 'config' | 'runtime')}
      >
        <TabsList>
          <TabsTrigger value="config" id="tab-config">Config</TabsTrigger>
          <TabsTrigger value="runtime" id="tab-runtime">Runtime</TabsTrigger>
        </TabsList>

        <TabsContent value="config">
          <ConfigTab data={data} onUpdate={updateNodeData} />
        </TabsContent>

        <TabsContent value="runtime">
          <RuntimeTab data={data} onUpdate={updateNodeData} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
