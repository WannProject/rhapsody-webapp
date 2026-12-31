import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Prototype `.li` — tappable list row with a left stack and a right-aligned slot. */
export function ListItem({
    left,
    right,
    className,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { left: ReactNode; right?: ReactNode }) {
    return (
        <button
            className={cn(
                'flex w-full justify-between gap-3 border-b border-border py-3 text-left',
                className,
            )}
            {...props}
        >
            <span className="min-w-0">{left}</span>
            {right != null && <span className="shrink-0 text-right">{right}</span>}
        </button>
    );
}
