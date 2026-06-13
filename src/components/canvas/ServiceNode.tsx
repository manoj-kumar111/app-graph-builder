import { memo, useCallback } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps, Node } from '@xyflow/react';
import {
  Cpu, HardDrive, MemoryStick, Globe2, Settings,
  CheckCircle2, AlertTriangle, XCircle, Database, Server,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ServiceNodeData, NodeStatus, NodeType } from '@/types';

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  NodeStatus,
  { label: string; color: string; icon: React.ReactNode; dotColor: string }
> = {
  Healthy: {
    label: 'Success',
    color: 'text-status-healthy bg-status-healthy/10 border-status-healthy/30',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    dotColor: 'bg-status-healthy',
  },
  Degraded: {
    label: 'Degraded',
    color: 'text-status-degraded bg-status-degraded/10 border-status-degraded/30',
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
    dotColor: 'bg-status-degraded',
  },
  Down: {
    label: 'Error',
    color: 'text-status-down bg-status-down/10 border-status-down/30',
    icon: <XCircle className="w-3.5 h-3.5" />,
    dotColor: 'bg-status-down',
  },
};

const NODE_ICON: Record<NodeType, React.ReactNode> = {
  service: <Server className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  gateway: <Globe2 className="w-4 h-4" />,
};

// ─── Mini Slider Bar ──────────────────────────────────────────────────────────

function MiniSlider({ value, color = '#6366f1' }: { value: number; color?: string }) {
  return (
    <div className="h-1 w-full rounded-full bg-surface-400 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${String(value)}%`, background: `linear-gradient(90deg, ${color}, ${color}cc)` }}
      />
    </div>
  );
}

// ─── Service Node ─────────────────────────────────────────────────────────────

export type ServiceNodeType = Node<ServiceNodeData>;

function ServiceNodeComponent({ data, selected }: NodeProps<ServiceNodeType>) {
  const nodeData = data as ServiceNodeData;
  const status = STATUS_CONFIG[nodeData.status];
  const nodeIcon = NODE_ICON[nodeData.nodeType];

  const getSliderColor = useCallback((val: number): string => {
    if (val < 40) return '#22c55e';
    if (val < 70) return '#f59e0b';
    return '#ef4444';
  }, []);

  return (
    <div
      className={cn(
        'w-[220px] rounded-xl border bg-surface-200/95 backdrop-blur-sm shadow-2xl',
        'transition-all duration-200',
        selected
          ? 'border-brand-500 shadow-brand-500/20 shadow-lg ring-1 ring-brand-500/30'
          : 'border-surface-400/60 hover:border-surface-500',
      )}
    >
      {/* Handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-brand-500 !border-2 !border-surface-100 !-top-1"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-brand-500 !border-2 !border-surface-100 !-bottom-1"
      />

      {/* Header */}
      <div className="px-3 pt-3 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-surface-300 flex items-center justify-center text-brand-400">
            {nodeIcon}
          </div>
          <span className="text-sm font-semibold text-white truncate max-w-[100px]">
            {nodeData.label}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-status-healthy font-mono bg-status-healthy/10 border border-status-healthy/20 rounded px-1.5 py-0.5">
            {nodeData.costPerHr}/HR
          </span>
          <button
            className="text-surface-700 hover:text-white transition-colors p-0.5 rounded"
            onClick={(e) => e.stopPropagation()}
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Resource metrics */}
      <div className="px-3 pb-2">
        <div className="flex gap-1 mb-1.5">
          {[
            { icon: <Cpu className="w-3 h-3" />, label: 'CPU', active: true },
            { icon: <MemoryStick className="w-3 h-3" />, label: 'Memory', active: false },
            { icon: <HardDrive className="w-3 h-3" />, label: 'Disk', active: false },
            { icon: <Globe2 className="w-3 h-3" />, label: 'Region', active: false },
          ].map(({ icon, label, active }) => (
            <div
              key={label}
              className={cn(
                'flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border',
                active
                  ? 'bg-white/10 text-white border-surface-500/60'
                  : 'text-surface-700 border-surface-500/40 bg-surface-300/60',
              )}
            >
              {icon}
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="space-y-1">
          <MiniSlider value={nodeData.cpuValue} color={getSliderColor(nodeData.cpuValue)} />
          <div className="flex justify-between text-[10px] text-surface-700">
            <span>0.02</span>
            <span>0.05 GB</span>
            <span>10.00 GB</span>
            <span>1</span>
          </div>
          <div className="flex justify-between items-center mt-0.5">
            <MiniSlider value={nodeData.cpuValue} color={getSliderColor(nodeData.cpuValue)} />
            <span className="text-[10px] text-surface-800 ml-2 min-w-[28px] text-right">
              {(nodeData.cpuValue / 100 * 0.02 + 0.02).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-3 pb-3 flex items-center justify-between">
        <span
          className={cn(
            'inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border',
            status.color,
          )}
        >
          {status.icon}
          {status.label}
        </span>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-surface-600 leading-none">amazon</span>
          <span className="text-xs font-bold text-[#FF9900]">aws</span>
        </div>
      </div>
    </div>
  );
}

export const ServiceNode = memo(ServiceNodeComponent);
