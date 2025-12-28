"use client";

import * as React from 'react';
import { useToastStore } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function Toaster() {
    const { toasts, remove } = useToastStore();

    React.useEffect(() => {
        if (toasts.length === 0) return;
        const timers = toasts.map((t) => setTimeout(() => remove(t.id), 3500));
        return () => timers.forEach(clearTimeout);
    }, [toasts, remove]);

    return (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[200] space-y-2 w-full max-w-md px-4">
            {toasts.map((t) => (
                <div
                    key={t.id}
                    className={cn(
                        'rounded-lg border bg-background p-4 shadow-xl',
                        t.variant === 'destructive' && 'border-destructive text-destructive-foreground',
                        t.variant === 'success' && 'border-green-600'
                    )}
                >
                    {t.title && <div className="font-semibold mb-1">{t.title}</div>}
                    {t.description && (
                        <div className="text-sm text-muted-foreground">{t.description}</div>
                    )}
                </div>
            ))}
        </div>
    );
}
