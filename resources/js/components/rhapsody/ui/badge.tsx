import type { ButtonHTMLAttributes, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type CapTone = 'default' | 'solid' | 'outline';

/** Prototype `.cap` — small status caption/badge. */
export function Cap({
    tone = 'default',
    className,
    ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: CapTone }) {
    return (
        <span
            className={cn(
                'inline-block whitespace-nowrap rounded-lg px-2.5 py-[3px] text-[14px] font-semibold',
                tone === 'default' && 'bg-chip text-primary',
                tone === 'solid' && 'bg-primary text-primary-foreground',
                tone === 'outline' && 'bg-background shadow-[inset_0_0_0_1.5px_#8a8a87]',
                className,
            )}
            {...props}
        />
    );
}

type TileTone = 'hijau' | 'biru' | 'hitam';

/** Prototype `.jadi` — large status tile (e.g. "now playing" / "up next"). */
export function StatusTile({
    tone,
    className,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone: TileTone }) {
    return (
        <button
            className={cn(
                'block w-full rounded-2xl px-4 pb-4 pt-3.5 text-left',
                tone === 'hijau' && 'bg-success text-success-foreground',
                tone === 'biru' && 'bg-info text-info-foreground',
                tone === 'hitam' && 'bg-primary text-primary-foreground',
                className,
            )}
            {...props}
        />
    );
}
