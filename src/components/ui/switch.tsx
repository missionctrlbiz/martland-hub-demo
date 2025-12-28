import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'aria-checked'> {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
    ({ checked = false, onCheckedChange, className, disabled, ...props }, ref) => {
        return (
            <button
                ref={ref}
                type="button"
                role="switch"
                aria-checked={checked ? "true" : "false"}
                aria-label={props['aria-label'] || 'Toggle switch'}
                onClick={() => !disabled && onCheckedChange?.(!checked)}
                disabled={disabled}
                className={cn(
                    'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                    checked ? 'bg-primary' : 'bg-muted',
                    disabled && 'opacity-50 cursor-not-allowed',
                    className
                )}
                {...props}
            >
                <span
                    className={cn(
                        'inline-block h-5 w-5 transform rounded-full bg-background shadow transition-transform',
                        checked ? 'translate-x-5' : 'translate-x-1'
                    )}
                />
            </button>
        );
    });
Switch.displayName = 'Switch';