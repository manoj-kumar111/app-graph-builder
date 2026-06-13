import { useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { StatusPill } from './StatusPill';
import type { ServiceNodeData, NodeStatus } from '@/types';

interface ConfigTabProps {
  data: ServiceNodeData;
  onUpdate: (patch: Partial<ServiceNodeData>) => void;
}

const STATUS_OPTIONS: NodeStatus[] = ['Healthy', 'Degraded', 'Down'];

export function ConfigTab({ data, onUpdate }: ConfigTabProps) {
  const handleSliderChange = useCallback(
    (values: number[]) => {
      const val = values[0];
      if (val !== undefined) onUpdate({ cpuValue: val });
    },
    [onUpdate],
  );

  const handleNumericInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Math.min(100, Math.max(0, Number(e.target.value)));
      onUpdate({ cpuValue: val });
    },
    [onUpdate],
  );

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Node Name */}
      <div>
        <label htmlFor="node-name" className="text-xs text-surface-800 block mb-1.5 font-medium">
          Node Name
        </label>
        <Input
          id="node-name"
          value={data.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          placeholder="Service name"
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="node-description" className="text-xs text-surface-800 block mb-1.5 font-medium">
          Description
        </label>
        <Textarea
          id="node-description"
          value={data.description ?? ''}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Optional description…"
          rows={2}
        />
      </div>

      {/* Status */}
      <div>
        <label className="text-xs text-surface-800 block mb-2 font-medium">Status</label>
        <div className="flex gap-2 flex-wrap">
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              id={`status-${s.toLowerCase()}`}
              onClick={() => onUpdate({ status: s })}
              className="focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-full"
            >
              <StatusPill status={s} />
            </button>
          ))}
        </div>
        <p className="text-[10px] text-surface-700 mt-1.5">Current: <strong className="text-white">{data.status}</strong></p>
      </div>

      {/* Region */}
      <div>
        <label htmlFor="node-region" className="text-xs text-surface-800 block mb-1.5 font-medium">
          Region
        </label>
        <Input
          id="node-region"
          value={data.region}
          onChange={(e) => onUpdate({ region: e.target.value })}
          placeholder="us-east-1"
        />
      </div>

      {/* CPU Slider + numeric input (synced) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="cpu-input" className="text-xs text-surface-800 font-medium">
            CPU Usage (%)
          </label>
          <input
            id="cpu-input"
            type="number"
            min={0}
            max={100}
            value={data.cpuValue}
            onChange={handleNumericInput}
            className="w-16 h-7 rounded-md bg-surface-300 border border-surface-500/50 text-white text-xs text-center
              focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 transition-colors"
          />
        </div>
        <Slider
          id="cpu-slider"
          min={0}
          max={100}
          step={1}
          value={[data.cpuValue]}
          onValueChange={handleSliderChange}
        />
        <div className="flex justify-between text-[10px] text-surface-700 mt-1">
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
      </div>
    </div>
  );
}
