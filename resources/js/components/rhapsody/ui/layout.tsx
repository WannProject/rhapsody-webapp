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

/** Prototype `.bawah` — action stack pinned to the bottom on phones (thumb reach);
    on desktop it sits just below the content instead of leaving a tall gap. */
export function Bawah({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('mt-auto flex flex-col gap-2.5 pt-2 lg:mt-8', className)} {...props} />;
}
