import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

/** An anchor that drifts toward the cursor. See useMagnetic for the guards. */
export function MagneticLink({
  children,
  strength,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; strength?: number }) {
  const ref = useMagnetic<HTMLAnchorElement>(strength)
  return (
    <a ref={ref} {...props}>
      {children}
    </a>
  )
}
