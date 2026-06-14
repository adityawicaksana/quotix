import { useEffect, useRef } from 'react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!message) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(onDismiss, 3000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[1000] rounded-xl bg-foreground px-4 py-2.5 text-[13px] font-medium text-background shadow-[0_12px_32px_rgba(0,0,0,.18)] animate-fade-up"
    >
      {message}
    </div>
  );
}
