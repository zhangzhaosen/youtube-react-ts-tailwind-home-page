import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"
import { twMerge } from "tailwind-merge"

export const buttonStyles = cva(["", "transition-colors"],
  {
    variants: {
      variant: {
        default: ['bg-secondary', 'hover:bg-secondary-hover', 'text-secondary-text'],
        ghost: ['hover:bg-gray-100'],
        dark: ["bg-secondary-dark", "hover:bg-secondary-dark-hover", "text-secondary"]
      },
      size: {
        default: ["rounded-md", "p-2",],
        icon: ["rounded-full", "w-10", "h-10", "flex", "items-center", "justify-center", "p-2.5"]
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }

  }
)

type ButtonProps = VariantProps<typeof buttonStyles> &
  ComponentProps<'button'>
export default function Button({ variant: varient, size, className, ...props }: ButtonProps) {
  return <button {...props} className={twMerge(buttonStyles({ variant: varient, size }), className)} />
}