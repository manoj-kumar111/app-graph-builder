import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'outline';
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-brand-500/20 text-brand-300 border border-brand-500/30',
  success: 'bg-status-healthy/15 text-status-healthy border border-status-healthy/30',
  warning: 'bg-status-degraded/15 text-status-degraded border border-status-degraded/30',
  destructive: 'bg-status-down/15 text-status-down border border-status-down/30',
  outline: 'border border-surface-500 text-surface-800',
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  ),
);
Badge.displayName = 'Badge';

export { Badge };
