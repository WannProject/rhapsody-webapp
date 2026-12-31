import type {
    InputHTMLAttributes,
    LabelHTMLAttributes,
    ReactNode,
    SelectHTMLAttributes,
    TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/lib/utils';

// Prototype `.in` control shared by input/select/textarea.
const control =
    'block w-full rounded-xl border-[1.5px] border-input bg-background px-3.5 text-[17px] font-medium text-foreground placeholder:text-muted-foreground';

export function RInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
    return <input className={cn(control, 'h-[50px]', className)} {...props} />;
}

export function RTextarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return <textarea className={cn(control, 'min-h-[66px] resize-none py-2.5', className)} {...props} />;
}

export function RSelect({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
    return <select className={cn(control, 'h-[50px]', className)} {...props} />;
}

export function RLabel({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
    return <label className={cn('mb-1.5 block font-semibold', className)} {...props} />;
}

/** Label + control + optional hint/error wrapper. */
export function Field({
    label,
    htmlFor,
    hint,
    error,
    children,
    className,
}: {
    label?: ReactNode;
    htmlFor?: string;
    hint?: ReactNode;
    error?: ReactNode;
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={className}>
            {label && (
                <RLabel htmlFor={htmlFor}>{label}</RLabel>
            )}
            {children}
            {hint && !error && <p className="mt-1.5 text-[15px] text-muted-foreground">{hint}</p>}
            {error && (
                <p className="mt-1.5 text-[15px] font-medium text-destructive" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}
