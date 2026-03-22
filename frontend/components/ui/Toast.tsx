
'use client'

import { Toast } from '@/hooks/useToast'

export interface ToastProps {
  toast: Toast
  onClose: () => void
}

export function Toast({ toast, onClose }: ToastProps) {
  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  }

  const icon = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
  }

  return (
    <div
      className={`${bgColor[toast.type]} text-white px-4 py-3 rounded-lg shadow-lg animate-slide-in flex justify-between items-center`}
    >
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold">{icon[toast.type]}</span>
        <span>{toast.message}</span>
      </div>
      <button onClick={onClose} className="ml-4 text-lg font-bold hover:opacity-80">
        ×
      </button>
    </div>
  )
}