import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';

const ToastContext = createContext({ showToast: (_message: string) => {} });

export function SakugaToastProvider({ children }: { children: React.ReactNode }) {
  const toastRef = useRef<HTMLElement & { show: (message: string) => void }>(null);
  const showToast = useCallback((next: string) => {
    toastRef.current?.show(next);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {React.createElement('sakuga-toast', { ref: toastRef, style: { position: 'fixed', right: 24, bottom: 24, zIndex: 100 } })}
    </ToastContext.Provider>
  );
}

export const useSakugaToast = () => useContext(ToastContext);

export function SakugaActionButton({ children, onClick, variant = 'primary' }: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}) {
  return React.createElement('sakuga-button', { variant, onClick }, children);
}

export function SakugaInputControl({ id, label, placeholder, value, onChange }: {
  id: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const inputRef = useRef<HTMLElement & { value: string }>(null);
  useEffect(() => { if (inputRef.current && inputRef.current.value !== value) inputRef.current.value = value; }, [value]);
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const handleInput = () => onChange(input.value);
    input.addEventListener('input', handleInput);
    return () => input.removeEventListener('input', handleInput);
  }, [onChange]);
  return React.createElement('sakuga-input', { ref: inputRef, id, label, placeholder, value });
}
