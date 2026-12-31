import { cva  } from 'class-variance-authority';
import type {VariantProps} from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// Prototype `.b` button and its variants (.g ghost, .t text, .d dashed, .w white).
export const rButton = cva(
    'flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-[14px] border-[1.5px] px-4 py-2 text-[17px] font-bold no-underline transition-colors disabled:cursor-default',
    {
        variants: {
            variant: {
                solid: 'border-primary bg-primary text-primary-foreground disabled:border-border disabled:bg-border disabled:text-muted-foreground',
                ghost: 'border-primary bg-background text-primary disabled:border-border disabled:bg-border disabled:text-muted-foreground',
                text: 'min-h-[44px] border-transparent bg-transparent underline underline-offset-4',
                dashed: 'border-dashed border-primary bg-background text-primary',
                white: 'border-white bg-white text-primary',
            },
        },
        defaultVariants: { variant: 'solid' },
    },
);

export type RButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
    VariantProps<typeof rButton> & { asChild?: boolean };

export function RButton({ className, variant, asChild, ...props }: RButtonProps) {
    const Comp = asChild ? Slot : 'button';

    return <Comp className={cn(rButton({ variant }), className)} {...props} />;
}
