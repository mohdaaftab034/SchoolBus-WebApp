'use client'

import * as React from 'react'
import type { ReactNode } from 'react'

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  void props
  return <>{children}</>
}
