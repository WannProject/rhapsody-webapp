import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Field, RInput } from './field';

// Password input with a show/hide ("Lihat"/"Tutup") toggle, wrapped in a Field.
export function PasswordField({
    id,
    name,
    label,
    error,
    hint,
    autoComplete = 'current-password',
    autoFocus,
    tabIndex,
    placeholder,
    className,
}: {
    id: string;
    name?: string;
    label: string;
    error?: string;
    hint?: string;
    autoComplete?: string;
    autoFocus?: boolean;
    tabIndex?: number;
    placeholder?: string;
    className?: string;
}) {
    const [show, setShow] = useState(false);

    return (
        <Field label={label} htmlFor={id} error={error} hint={hint}>
            <div className="relative">
                <RInput
                    id={id}
                    name={name ?? id}
                    type={show ? 'text' : 'password'}
                    required
                    autoFocus={autoFocus}
                    tabIndex={tabIndex}
                    autoComplete={autoComplete}
                    placeholder={placeholder ?? label}
                    className={cn('pr-[76px]', className)}
                />
                <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    className="absolute right-1 top-[3px] h-11 px-2.5 text-[15px] font-semibold"
                >
                    {show ? 'Tutup' : 'Lihat'}
                </button>
            </div>
        </Field>
    );
}
