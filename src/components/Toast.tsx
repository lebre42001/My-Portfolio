import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export default function Toast({ message, onDismiss }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-4 left-4 right-4 z-50 flex items-center gap-3 rounded-lg border border-[#323D4D] bg-[#151B24] px-4 py-3 text-sm text-[#E6EDF3] shadow-xl shadow-black/40 sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-sm"
    >
      <Check className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
      <span className="min-w-0 flex-1 leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 rounded p-1 text-[#A3AEB9] transition-colors hover:bg-[#232B36] hover:text-[#E6EDF3] cursor-pointer shrink-0"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
