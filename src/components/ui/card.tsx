import * as React from 'react';
import { cn } from '@/lib/utils';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
    <div className={cn('rounded-xl border bg-card text-card-foreground shadow-sm', className)} {...props} />
);
