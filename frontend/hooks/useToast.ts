// hooks/useToast.ts
'use client'

import { useContext } from 'react'
import { ToastContext } from '@/components/ui/ToastProvider'

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

/**
 * Hook to trigger toast notifications
 * Usage: const { showToast } = useToast()
 * showToast({ message: 'Success!', type: 'success' })
 */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}