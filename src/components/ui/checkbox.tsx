import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CheckboxProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, onCheckedChange, checked, defaultChecked, ...props }, ref) => {
        return (
            <input
                ref={ref}
                type="checkbox"
                checked={checked}
                defaultChecked={defaultChecked}
                onChange={(e) => onCheckedChange?.(e.target.checked)}
                className={cn(
                    'h-4 w-4 rounded border border-input text-primary focus:ring-primary',
                    className
                )}
                {...props}
            />
        );
    }
);
Checkbox.displayName = 'Checkbox';
