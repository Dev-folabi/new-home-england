'use client'

import { ButtonHTMLAttributes, forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean
  loadingText?: string
  variant?: 'primary' | 'secondary' | 'gold' | 'ghost'
}

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  (
    {
      children,
      isLoading = false,
      loadingText = 'Loading...',
      variant = 'primary',
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      gold: 'btn-gold',
      ghost: 'btn-ghost',
    }

    return (
      <button
        ref={ref}
        className={cn(
          variantStyles[variant],
          'flex items-center justify-center gap-2',
          isLoading && 'opacity-80 cursor-not-allowed',
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{loadingText}</span>
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)

LoadingButton.displayName = 'LoadingButton'
