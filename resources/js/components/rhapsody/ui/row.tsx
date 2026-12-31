import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Prototype `.baris` — space-between flex row. */
export function Baris({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('flex items-center justify-between gap-3', className)} {...props} />;
}

/** Prototype `.r` — label/value row with a hairline underline. */
export function Row({
    label,
    children,
    className,
}: {
    label: ReactNode;
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('flex justify-between gap-4 border-b border-border py-2.5', className)}>
            <span className="shrink-0 text-muted-foreground">{label}</span>
            <span className="break-words text-right font-semibold">{children}</span>
        </div>
    );
}
