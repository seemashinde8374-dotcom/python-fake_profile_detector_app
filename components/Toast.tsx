import React, { useEffect } from 'react';
import { CheckCircleIcon, InfoIcon, XMarkIcon } from './icons';

interface ToastProps {
  toast: {
    message: string;
    type: 'success' | 'info';
  } | null;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000); // Auto-dismiss after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) {
    return null;
  }

  const isSuccess = toast.type === 'success';
  const bgColor = isSuccess ? 'bg-emerald-600' : 'bg-sky-600';
  const Icon = isSuccess ? CheckCircleIcon : InfoIcon;

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center w-full max-w-xs p-4 text-white ${bgColor} rounded-lg shadow-lg transition-transform transform-gpu animate-fade-in`}
      role="alert"
    >
      <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg">
        <Icon className="w-6 h-6" />
      </div>
      <div className="ms-3 text-sm font-normal">{toast.message}</div>
      <button
        type="button"
        className="ms-auto -mx-1.5 -my-1.5 bg-white/20 text-white hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center h-8 w-8"
        aria-label="Close"
        onClick={onClose}
      >
        <span className="sr-only">Close</span>
        <XMarkIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Toast;
