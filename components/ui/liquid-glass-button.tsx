"use client"

import * as React from "react"
import { Slot, Slottable } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-primary-foreground hover:bg-destructive/90",
        cool: "dark:inset-shadow-2xs dark:inset-shadow-white/10 bg-linear-to-t border border-b-2 border-zinc-950/40 from-primary to-primary/85 shadow-md shadow-primary/20 ring-1 ring-inset ring-white/25 transition-[filter] duration-200 hover:brightness-110 active:brightness-90 dark:border-x-0 text-primary-foreground dark:border-t-0 dark:border-primary/50 dark:ring-white/5",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  },
)
Button.displayName = "Button"

const liquidbuttonVariants = cva(
  "inline-flex items-center justify-center cursor-pointer gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-transparent motion-safe:hover:scale-105 duration-300 transition text-primary",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 text-xs gap-1.5 px-4 has-[>svg]:px-4",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        xl: "h-12 rounded-md px-8 has-[>svg]:px-6",
        xxl: "h-14 rounded-md px-10 has-[>svg]:px-8",
        icon: "size-9",
      },
    },
    defaultVariants: { variant: "default", size: "xxl" },
  },
)

function LiquidButton({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof liquidbuttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"
  const filterId = `container-glass-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`

  return (
    <Comp
      data-slot="button"
      className={cn("liquid-glass", liquidbuttonVariants({ variant, size, className }))}
      {...props}
    >
      <span
        aria-hidden="true"
        className="liquid-glass-backdrop"
        style={{ backdropFilter: `blur(8px) url("#${filterId}")` }}
      />
      <span
        aria-hidden="true"
        className="liquid-glass-rim"
      />
      {asChild ? <Slottable>{children}</Slottable> : <span>{children}</span>}
      <GlassFilter id={filterId} />
    </Comp>
  )
}

function GlassFilter({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" className="liquid-glass-filter size-0" width="0" height="0">
      <defs>
        <filter id={id} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}

const colorVariants = {
  default: {
    outer: "from-black to-[#A0A0A0]",
    inner: "from-[#FAFAFA] via-[#3E3E3E] to-[#E5E5E5]",
    button: "from-[#B9B9B9] to-[#969696] text-white [text-shadow:_0_-1px_0_rgb(80_80_80_/_100%)]",
  },
  primary: {
    outer: "from-black to-[#A0A0A0]",
    inner: "from-primary via-secondary to-muted",
    button: "from-primary to-primary/40 text-white [text-shadow:_0_-1px_0_rgb(30_58_138_/_100%)]",
  },
  success: {
    outer: "from-[#005A43] to-[#7CCB9B]",
    inner: "from-[#E5F8F0] via-[#00352F] to-[#D1F0E6]",
    button: "from-[#9ADBC8] to-[#3E8F7C] text-[#FFF7F0] [text-shadow:_0_-1px_0_rgb(6_78_59_/_100%)]",
  },
  error: {
    outer: "from-[#5A0000] to-[#FFAEB0]",
    inner: "from-[#FFDEDE] via-[#680002] to-[#FFE9E9]",
    button: "from-[#F08D8F] to-[#A45253] text-[#FFF7F0] [text-shadow:_0_-1px_0_rgb(146_64_14_/_100%)]",
  },
  gold: {
    outer: "from-[#917100] to-[#EAD98F]",
    inner: "from-[#FFFDDD] via-[#856807] to-[#FFF1B3]",
    button: "from-[#FFEBA1] to-[#9B873F] text-[#FFFDE5] [text-shadow:_0_-1px_0_rgb(178_140_2_/_100%)]",
  },
  bronze: {
    outer: "from-[#864813] to-[#E9B486]",
    inner: "from-[#EDC5A1] via-[#5F2D01] to-[#FFDEC1]",
    button: "from-[#FFE3C9] to-[#A36F3D] text-[#FFF7F0] [text-shadow:_0_-1px_0_rgb(124_45_18_/_100%)]",
  },
}

interface MetalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof colorVariants
}

const metalTransition = "motion-safe:transition-all motion-safe:duration-[250ms] motion-safe:ease-[cubic-bezier(0.1,0.4,0.2,1)]"

const MetalButton = React.forwardRef<HTMLButtonElement, MetalButtonProps>(
  ({ children = "Button", className, variant = "default", ...props }, ref) => {
    const colors = colorVariants[variant]

    return (
      <span className={cn("relative inline-flex rounded-md bg-linear-to-b p-[1.25px] shadow-[0_3px_8px_rgba(0,0,0,0.08)] has-[button:hover:enabled]:shadow-[0_4px_12px_rgba(0,0,0,0.12)] motion-safe:has-[button:active:enabled]:translate-y-[2.5px] motion-safe:has-[button:active:enabled]:scale-[0.99]", metalTransition, colors.outer)}>
        <span aria-hidden="true" className={cn("absolute inset-px rounded-lg bg-linear-to-b", colors.inner)} />
        <button
          ref={ref}
          className={cn("group relative m-px inline-flex h-11 cursor-pointer items-center justify-center overflow-hidden rounded-md bg-linear-to-b px-6 py-2 text-sm leading-none font-semibold hover:enabled:brightness-[1.02] motion-safe:active:enabled:scale-[0.97] focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-50", metalTransition, colors.button, className)}
          {...props}
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-neutral-100 to-transparent opacity-0 group-active:group-enabled:opacity-20 motion-safe:transition-opacity" />
          {children}
        </button>
      </span>
    )
  },
)
MetalButton.displayName = "MetalButton"

export { Button, buttonVariants, LiquidButton, liquidbuttonVariants, MetalButton }
