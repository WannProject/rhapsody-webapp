import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/** Prototype `.layar` — a full screen column. */
export function Screen({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('flex flex-1 flex-col', className)} {...props} />;
}

/** Prototype `.isi` — padded scrolling body with vertical rhythm. */
export function Isi({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('flex flex-1 flex-col gap-3.5 p-5', className)} {...props} />;
}

/** Prototype `.bawah` — bottom-anchored action stack. */
export function Bawah({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('mt-auto flex flex-col gap-2.5 pt-2', className)} {...props} />;
}
