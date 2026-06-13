import { useState, useCallback } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { NodeType } from '@/types';

interface AddNodeModalProps {
  onAdd: (label: string, nodeType: NodeType) => void;
}

const NODE_TYPES: { value: NodeType; label: string; emoji: string }[] = [
  { value: 'service', label: 'Service', emoji: '⚙️' },
  { value: 'database', label: 'Database', emoji: '🗄️' },
  { value: 'gateway', label: 'Gateway', emoji: '🌐' },
];

export function AddNodeModal({ onAdd }: AddNodeModalProps) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [nodeType, setNodeType] = useState<NodeType>('service');

  const handleAdd = useCallback(() => {
    if (!label.trim()) return;
    onAdd(label.trim(), nodeType);
    setLabel('');
    setNodeType('service');
    setOpen(false);
  }, [label, nodeType, onAdd]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <Button variant="default" size="sm" id="add-node-btn" title="Add a new service node (Ctrl+N)">
          <Plus className="w-3.5 h-3.5" />
          <span className="text-xs">Add Node</span>
        </Button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[340px] bg-surface-200 border border-surface-400/60 rounded-2xl p-6 shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
          <DialogPrimitive.Title className="text-sm font-semibold text-white mb-4">
            Add New Node
          </DialogPrimitive.Title>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-surface-800 block mb-1.5">Node Label</label>
              <Input
                id="new-node-label"
                placeholder="e.g. Auth Service"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                autoFocus
              />
            </div>

            <div>
              <label className="text-xs text-surface-800 block mb-1.5">Node Type</label>
              <div className="flex gap-2">
                {NODE_TYPES.map(({ value, label: l, emoji }) => (
                  <button
                    key={value}
                    onClick={() => setNodeType(value)}
                    className={cn(
                      'flex-1 flex flex-col items-center gap-1 py-2 rounded-lg border text-xs transition-all',
                      nodeType === value
                        ? 'border-brand-500 bg-brand-500/10 text-white'
                        : 'border-surface-500/50 bg-surface-300 text-surface-800 hover:border-surface-500',
                    )}
                  >
                    <span className="text-base">{emoji}</span>
                    <span>{l}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <DialogPrimitive.Close asChild>
                <Button variant="ghost" size="sm">Cancel</Button>
              </DialogPrimitive.Close>
              <Button size="sm" onClick={handleAdd} disabled={!label.trim()} id="confirm-add-node-btn">
                Add Node
              </Button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
