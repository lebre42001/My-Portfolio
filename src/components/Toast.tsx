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
      className="no-print fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-[#323D4D] bg-[#151B24] px-4 py-3 text-sm text-[#E6EDF3] shadow-xl shadow-black/40"
    >
      <Check className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
      <span className="leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 rounded p-1 text-[#919BA6] transition-colors hover:bg-[#232B36] hover:text-[#E6EDF3] cursor-pointer shrink-0"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
