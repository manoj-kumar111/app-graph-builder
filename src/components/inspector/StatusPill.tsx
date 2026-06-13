import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { NodeStatus } from '@/types';

interface StatusPillProps {
  status: NodeStatus;
}

const STATUS_MAP: Record<
  NodeStatus,
  { variant: 'success' | 'warning' | 'destructive'; icon: React.ReactNode; label: string }
> = {
  Healthy: {
    variant: 'success',
    icon: <CheckCircle2 className="w-3 h-3" />,
    label: 'Healthy',
  },
  Degraded: {
    variant: 'warning',
    icon: <AlertTriangle className="w-3 h-3" />,
    label: 'Degraded',
  },
  Down: {
    variant: 'destructive',
    icon: <XCircle className="w-3 h-3" />,
    label: 'Down',
  },
};

export function StatusPill({ status }: StatusPillProps) {
  const { variant, icon, label } = STATUS_MAP[status];
  return (
    <Badge variant={variant} className="gap-1.5">
      {icon}
      {label}
    </Badge>
  );
}
