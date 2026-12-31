import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Prototype `.kartu` — bordered card, column layout with gap. */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn('flex flex-col gap-3 rounded-[18px] border-[1.5px] border-border p-4', className)}
            {...props}
        />
    );
}

/** Prototype `.abu` — subtle grey panel. */
export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('rounded-[14px] bg-muted px-4 py-3.5', className)} {...props} />;
}

/** Prototype `.wajib` — emphasised framed notice (e.g. "Wajib DP 50%"). */
export function Notice({
    title,
    children,
    className,
}: {
    title?: ReactNode;
    children?: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('rounded-[14px] border-2 border-primary px-3.5 py-3 font-medium', className)}>
            {title && <b className="block text-[21px] leading-tight">{title}</b>}
            {children}
        </div>
    );
}

/** Prototype `.err` — inline error box. */
export function ErrorBox({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            role="alert"
            className={cn('rounded-xl border-2 border-primary px-3.5 py-2.5 font-semibold', className)}
            {...props}
        />
    );
}
