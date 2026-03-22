// components/ui/ToastProvider.tsx
'use client'

import React, { createContext, useState, useCallback } from 'react'
import { Toast, ToastType } from '@/hooks/useToast'
import { Toast as ToastComponent } from './Toast'

export interface ToastContextType {
  showToast: (config: { message: string; type: ToastType; duration?: number }) => void
  removeToast: (id: string) => void
  toasts: Toast[]
}

export const ToastContext = createContext<ToastContextType | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback(
    ({ message, type, duration = 5000 }: { message: string; type: ToastType; duration?: number }) => {
      const id = Date.now().toString()
      const newToast: Toast = { id, message, type, duration }

      setToasts((prev) => [...prev, newToast])

      // Auto-remove after duration
      if (duration > 0) {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }, duration)
      }
    },
    []
  )

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ showToast, removeToast, toasts }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
        {toasts.map((toast) => (
          <ToastComponent key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}