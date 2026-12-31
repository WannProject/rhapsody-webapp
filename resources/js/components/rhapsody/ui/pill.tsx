import type { ButtonHTMLAttributes, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type PillProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    pressed?: boolean;
    /** `chip` = filled grey resting state used inside a horizontal Chips scroller. */
    tone?: 'default' | 'chip';
};

/** Prototype `.p` toggle pill (uses aria-pressed for selected state). */
export function Pill({ className, pressed, tone = 'default', type = 'button', ...props }: PillProps) {
    return (
        <button
            type={type}
            aria-pressed={pressed}
            className={cn(
                'min-h-[44px] rounded-xl border-[1.5px] px-2.5 py-1 text-[15px] font-semibold transition-colors',
                tone === 'chip'
                    ? 'shrink-0 border-muted bg-muted'
                    : 'border-[#c2c2be] bg-background',
                pressed && 'border-primary bg-primary text-primary-foreground',
                className,
            )}
            {...props}
        />
    );
}

/** Prototype `.chips` — horizontally scrollable pill strip. */
export function Chips({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn('flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', className)}
            {...props}
        />
    );
}
