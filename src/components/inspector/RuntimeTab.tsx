import { useCallback } from 'react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import type { ServiceNodeData } from '@/types';

interface RuntimeTabProps {
  data: ServiceNodeData;
  onUpdate: (patch: Partial<ServiceNodeData>) => void;
}

interface MetricRowProps {
  id: string;
  label: string;
  value: number;
  unit?: string;
  color: string;
  onChange: (val: number) => void;
}

function MetricRow({ id, label, value, unit = '%', color, onChange }: MetricRowProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={`${id}-input`} className="text-xs text-surface-800 font-medium">
          {label}
        </label>
        <div className="flex items-center gap-1">
          <input
            id={`${id}-input`}
            type="number"
            min={0}
            max={100}
            value={value}
            onChange={(e) => onChange(Math.min(100, Math.max(0, Number(e.target.value))))}
            className="w-14 h-6 rounded bg-surface-300 border border-surface-500/50 text-white text-xs text-center
              focus:outline-none focus:border-brand-500 transition-colors"
          />
          <span className="text-[10px] text-surface-700">{unit}</span>
        </div>
      </div>
      <Slider
        id={`${id}-slider`}
        min={0}
        max={100}
        step={1}
        value={[value]}
        onValueChange={([v]) => { if (v !== undefined) onChange(v); }}
        trackClassName="h-1"
        thumbClassName="h-3 w-3"
        style={{ '--slider-color': color } as React.CSSProperties}
      />
    </div>
  );
}

export function RuntimeTab({ data, onUpdate }: RuntimeTabProps) {
  const handleMemory = useCallback(
    (val: number) => onUpdate({ memoryValue: val }),
    [onUpdate],
  );
  const handleDisk = useCallback(
    (val: number) => onUpdate({ diskValue: val }),
    [onUpdate],
  );

  const getColor = (val: number) => {
    if (val < 40) return '#22c55e';
    if (val < 70) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Runtime metrics */}
      <div className="space-y-4">
        <p className="text-xs font-semibold text-white uppercase tracking-wider">Resource Metrics</p>
        <MetricRow
          id="memory"
          label="Memory Usage"
          value={data.memoryValue}
          onChange={handleMemory}
          color={getColor(data.memoryValue)}
        />
        <MetricRow
          id="disk"
          label="Disk Usage"
          value={data.diskValue}
          onChange={handleDisk}
          color={getColor(data.diskValue)}
        />
      </div>

      {/* Cost info */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-white uppercase tracking-wider">Cost</p>
        <div className="flex items-center justify-between">
          <label htmlFor="cost-input" className="text-xs text-surface-800">Cost per Hour</label>
          <Input
            id="cost-input"
            value={data.costPerHr}
            onChange={(e) => onUpdate({ costPerHr: e.target.value })}
            className="w-24 h-7 text-xs text-right"
          />
        </div>
      </div>

      {/* Runtime info grid */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-white uppercase tracking-wider">Info</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Node Type', value: data.nodeType },
            { label: 'Region', value: data.region },
            { label: 'CPU', value: `${data.cpuValue}%` },
            { label: 'Status', value: data.status },
          ].map(({ label, value }) => (
            <div key={label} className="bg-surface-300/60 rounded-lg p-2.5 border border-surface-500/30">
              <p className="text-[10px] text-surface-700 mb-0.5">{label}</p>
              <p className="text-xs text-white font-medium capitalize">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
