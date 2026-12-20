import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const ICON_MAP = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const COLOR_MAP = {
  success: 'border-emerald-500 text-emerald-700 bg-white',
  error: 'border-red-500 text-red-700 bg-white',
  info: 'border-[#007185] text-[#007185] bg-white',
};

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-[calc(100%-2.5rem)]"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = ICON_MAP[toast.type] || Info;
        const colorClass = COLOR_MAP[toast.type] || COLOR_MAP.info;
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-lg border-l-4 px-4 py-3 shadow-lg ring-1 ring-black/5 transition-all ${colorClass}`}
          >
            <Icon className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium text-[#0f1111] flex-1">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-gray-400 hover:text-gray-700 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
