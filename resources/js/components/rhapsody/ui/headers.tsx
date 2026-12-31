import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from './icon';

/** Prototype `.atas` — dark top bar with an optional back button + subtitle + title. */
export function ScreenHeader({
    title,
    subtitle,
    onBack,
    back,
    right,
    className,
}: {
    title: ReactNode;
    subtitle?: ReactNode;
    /** Client-side back (wizard steps). */
    onBack?: () => void;
    /** Custom back control (e.g. an Inertia <Link>). Overrides onBack when set. */
    back?: ReactNode;
    right?: ReactNode;
    className?: string;
}) {
    return (
        <header
            className={cn(
                'flex items-center gap-1 bg-primary py-4 pl-2 pr-5 text-primary-foreground',
                className,
            )}
        >
            {back ??
                (onBack && (
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Kembali"
                        className="flex h-11 w-11 shrink-0 items-center justify-center"
                    >
                        <Icon name="kiri" />
                    </button>
                ))}
            <div className="flex-1">
                {subtitle && <small className="block text-[14px] text-primary-foreground/80">{subtitle}</small>}
                <h1 className="font-display text-[20px]">{title}</h1>
            </div>
            {right}
        </header>
    );
}

/** Prototype `.kepala` — dark section header block (no back button). */
export function PageHead({
    title,
    children,
    className,
}: {
    title: ReactNode;
    children?: ReactNode;
    className?: string;
}) {
    return (
        <header className={cn('bg-primary px-5 py-5 text-primary-foreground', className)}>
            <h1 className="font-display text-[23px]">{title}</h1>
            {children}
        </header>
    );
}

/** Prototype `.n` — small count badge (unread etc.). */
export function NavBadge({ children }: { children: ReactNode }) {
    return (
        <span className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-destructive px-1.5 text-[13px] font-bold text-destructive-foreground">
            {children}
        </span>
    );
}
