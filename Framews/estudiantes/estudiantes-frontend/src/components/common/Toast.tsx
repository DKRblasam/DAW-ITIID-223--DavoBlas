import { useEffect, useState } from "react";

export type ToastType = "success" | "error" | "info";

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastProps {
  toast: ToastItem;
  onRemove: (id: number) => void;
}

export function Toast({ toast, onRemove }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Entrada con micro-delay para que la animación sea visible
    const show = setTimeout(() => setVisible(true), 10);
    // Salida: empezar fade-out antes de remover
    const hide = setTimeout(() => setVisible(false), 2800);
    const remove = setTimeout(() => onRemove(toast.id), 3300);

    return () => {
      clearTimeout(show);
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, [toast.id, onRemove]);

  return (
    <div
      className={`toast toast--${toast.type} ${visible ? "toast--visible" : ""}`}
      role="alert"
      aria-live="assertive"
    >
      <span className="toast__icon">
        {toast.type === "success" && "✓"}
        {toast.type === "error" && "✕"}
        {toast.type === "info" && "i"}
      </span>
      <span className="toast__message">{toast.message}</span>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onRemove: (id: number) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="toast-container" aria-label="Notificaciones">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  );
}
