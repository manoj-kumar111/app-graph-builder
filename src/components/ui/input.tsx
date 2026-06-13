import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-8 w-full rounded-md bg-surface-300 px-3 py-1.5 text-sm text-white',
        'border border-surface-500/50 placeholder:text-surface-700',
        'transition-colors focus-visible:outline-none focus-visible:border-brand-500',
        'focus-visible:ring-1 focus-visible:ring-brand-500/30',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';

export { Input };
