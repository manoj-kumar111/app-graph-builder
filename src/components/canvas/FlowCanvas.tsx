import { useCallback, useEffect, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
  type OnConnect,
  type NodeMouseHandler,
  type Node,
  type Edge,
  type ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ServiceNode } from './ServiceNode';
import { useAppStore } from '@/store/useAppStore';
import { useGraph } from '@/hooks/useApi';
import type { ServiceNodeData } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle, RefreshCw, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQueryClient } from '@tanstack/react-query';
import { AddNodeModal } from './AddNodeModal';

type SNode = Node<ServiceNodeData>;
type SEdge = Edge;

const nodeTypes = { serviceNode: ServiceNode } as const;

interface FlowCanvasProps {
  onNodesChange?: (nodes: SNode[]) => void;
}

export function FlowCanvas({ onNodesChange: notifyParent }: FlowCanvasProps) {
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedNodeId = useAppStore((s) => s.setSelectedNodeId);
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useGraph(selectedAppId);

  const [nodes, setNodes, onNodesChange] = useNodesState<SNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<SEdge>([]);

  const rfInstance = useRef<ReactFlowInstance<SNode, SEdge> | null>(null);

  // Sync graph data from API into ReactFlow state
  useEffect(() => {
    if (data) {
      setNodes(data.nodes as SNode[]);
      setEdges(data.edges as SEdge[]);
    }
  }, [data, setNodes, setEdges]);

  // Fit view when new graph data loads
  useEffect(() => {
    if (data && rfInstance.current) {
      setTimeout(() => {
        rfInstance.current?.fitView({ padding: 0.15, duration: 600 });
      }, 100);
    }
  }, [data]);

  const onConnect: OnConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          { ...params, animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
          eds,
        ),
      ),
    [setEdges],
  );

  const onNodeClick: NodeMouseHandler<SNode> = useCallback(
    (_event, node) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId],
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedNodeId) {
        setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId));
        setEdges((eds) => eds.filter((e) => e.source !== selectedNodeId && e.target !== selectedNodeId));
        setSelectedNodeId(null);
      }
      if (event.key === 'f' || event.key === 'F') {
        rfInstance.current?.fitView({ padding: 0.15, duration: 400 });
      }
    },
    [selectedNodeId, setNodes, setEdges, setSelectedNodeId],
  );

  const handleFitView = useCallback(() => {
    rfInstance.current?.fitView({ padding: 0.15, duration: 400 });
  }, []);

  const handleRefresh = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: ['graph', selectedAppId] });
  }, [queryClient, selectedAppId]);

  const handleAddNode = useCallback(
    (label: string, nodeType: 'service' | 'database' | 'gateway') => {
      const newId = `node-${Date.now()}`;
      const newNode: SNode = {
        id: newId,
        type: 'serviceNode',
        position: {
          x: 100 + Math.random() * 300,
          y: 100 + Math.random() * 200,
        },
        data: {
          label,
          description: '',
          status: 'Healthy',
          nodeType,
          cpuValue: 20,
          memoryValue: 30,
          diskValue: 25,
          region: 'us-east-1',
          costPerHr: '$0.01',
        },
      };
      setNodes((nds) => [...nds, newNode]);
    },
    [setNodes],
  );

  const updateNodeData = useCallback(
    (nodeId: string, patch: Partial<ServiceNodeData>) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId ? ({ ...n, data: { ...n.data, ...patch } } as SNode) : n,
        ),
      );
    },
    [setNodes],
  );

  // Expose updateNodeData globally so inspector can call it without prop drilling
  useEffect(() => {
    (window as unknown as { __updateNodeData: typeof updateNodeData }).__updateNodeData =
      updateNodeData;
  }, [updateNodeData]);

  // Notify parent whenever nodes change so inspector reads live state
  useEffect(() => {
    notifyParent?.(nodes);
  }, [nodes, notifyParent]);

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 bg-surface-100 h-full">
        <div className="grid grid-cols-2 gap-4 w-[480px]">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[160px] rounded-xl" />
          ))}
        </div>
        <p className="text-sm text-surface-700 animate-pulse">Loading graph…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 bg-surface-100 h-full">
        <div className="flex flex-col items-center gap-3 p-8 rounded-2xl border border-status-down/20 bg-status-down/5">
          <AlertTriangle className="w-10 h-10 text-status-down" />
          <p className="text-white font-semibold">Failed to load graph</p>
          <p className="text-sm text-surface-700 text-center max-w-[240px]">
            {error instanceof Error ? error.message : 'Unknown error'}
          </p>
          <Button variant="outline" size="sm" onClick={handleRefresh} className="mt-2 gap-2">
            <RefreshCw className="w-4 h-4" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex-1 relative bg-surface-100 outline-none h-full"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      {/* Canvas top-right controls */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
        <AddNodeModal onAdd={handleAddNode} />
        <Button variant="secondary" size="sm" onClick={handleFitView} title="Fit view (F)">
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="text-xs">Fit</span>
        </Button>
        <Button variant="secondary" size="sm" onClick={handleRefresh} title="Refresh graph">
          <RefreshCw className="w-3.5 h-3.5" />
        </Button>
      </div>

      <ReactFlow<SNode, SEdge>
        nodes={nodes.map((n) => ({ ...n, selected: n.id === selectedNodeId }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        onInit={(instance) => {
          rfInstance.current = instance;
        }}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        deleteKeyCode={null}
        className="!bg-surface-100"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1.5}
          color="#3f3f4640"
        />
        <Controls className="!bg-surface-200 !border-surface-400/50 [&>button]:!bg-surface-200 [&>button]:!border-surface-400/50 [&>button]:!text-white [&>button:hover]:!bg-surface-300" />
        <MiniMap
          className="!bg-surface-200 !border-surface-400/50 !rounded-xl !bottom-10 !left-14"
          nodeColor="#6366f1"
          maskColor="rgba(18,18,21,0.8)"
          position="bottom-left"
        />
      </ReactFlow>

      {/* Keyboard hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <span className="text-[10px] text-surface-600 bg-surface-200/80 backdrop-blur px-3 py-1 rounded-full border border-surface-400/30">
          Click to select · Del to remove · F to fit · Drag to move
        </span>
      </div>
    </div>
  );
}
