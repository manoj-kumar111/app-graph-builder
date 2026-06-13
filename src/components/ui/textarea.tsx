import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'flex min-h-[60px] w-full rounded-md bg-surface-300 px-3 py-2 text-sm text-white',
        'border border-surface-500/50 placeholder:text-surface-700',
        'transition-colors focus-visible:outline-none focus-visible:border-brand-500',
        'focus-visible:ring-1 focus-visible:ring-brand-500/30',
        'disabled:cursor-not-allowed disabled:opacity-50 resize-none',
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = 'Textarea';

export { Textarea };
