import clsx from 'clsx'
import type {ComponentPropsWithoutRef} from 'react'

const variantStyles = {
    // A black stencil sticker with a pink shadow; it lifts on hover and presses flat when clicked.
    primary:
        'border-[3px] border-ink bg-ink font-display text-sticker-yellow shadow-[4px_4px_0_#ff5d8f] hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#ff5d8f] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:transform-none',
    secondary:
        'bg-zinc-50 font-medium text-zinc-900 hover:bg-zinc-100 active:bg-zinc-100 active:text-zinc-900/60 dark:bg-zinc-800/50 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:active:bg-zinc-800/50 dark:active:text-zinc-50/70',
}

type ButtonProps = {variant?: keyof typeof variantStyles} & (
    | ComponentPropsWithoutRef<'a'>
    | (ComponentPropsWithoutRef<'button'> & {href?: undefined})
)

export function Button({variant = 'primary', className, ...props}: ButtonProps) {
    className = clsx(
        'inline-flex items-center gap-2 justify-center rounded-md py-2 px-3 text-sm outline-offset-2 transition active:transition-none',
        variantStyles[variant],
        className
    )

    return typeof props.href === 'undefined' ? (
        <button className={className} {...(props as ComponentPropsWithoutRef<'button'>)} />
    ) : (
        <a download className={className} {...(props as ComponentPropsWithoutRef<'a'>)} />
    )
}
