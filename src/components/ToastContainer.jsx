import React from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { useBakery } from '../store/BakeryContext'

export function ToastContainer() {
  const { toasts } = useBakery()
  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-5 left-5 z-[60] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-sm font-medium animate-fade-up border ${
            toast.type === 'error'
              ? 'bg-[#FFF5F5] text-red-800 border-red-200'
              : 'bg-[#3B1E11] text-[#FFF6EE] border-[#5C3420]'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#E7B58C] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  )
}
