import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

let bloqueos = 0;
export function useBloquearScroll(activo: boolean) {
  useEffect(() => {
    if (!activo) return;
    bloqueos++;
    const ancho = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${ancho}px`;
    return () => {
      bloqueos--;
      if (bloqueos === 0) {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    };
  }, [activo]);
}

export function useEscape(activo: boolean, cerrar: () => void) {
  useEffect(() => {
    if (!activo) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && cerrar();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [activo, cerrar]);
}

/** Diálogo accesible. En celular se presenta como hoja inferior. */
export function Modal({
  abierto,
  cerrar,
  titulo,
  children,
  ancho = 'max-w-2xl',
  pie,
}: {
  abierto: boolean;
  cerrar: () => void;
  titulo: ReactNode;
  children: ReactNode;
  ancho?: string;
  pie?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useBloquearScroll(abierto);
  useEscape(abierto, cerrar);
  useEffect(() => {
    if (abierto) setTimeout(() => ref.current?.focus(), 50);
  }, [abierto]);

  return (
    <AnimatePresence>
      {abierto && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-nieve-950/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cerrar}
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className={`relative flex max-h-[94dvh] w-full ${ancho} flex-col overflow-hidden rounded-t-4xl bg-crema-50 shadow-elev outline-none sm:rounded-4xl`}
          >
            <div className="flex items-center justify-between gap-4 border-b border-nieve-100 px-5 py-4 sm:px-7">
              <div className="min-w-0 font-display text-xl font-semibold text-nieve-900 sm:text-2xl">{titulo}</div>
              <button onClick={cerrar} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-nieve-700 shadow-sm transition hover:rotate-90 hover:bg-nieve-50" aria-label="Cerrar">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">{children}</div>
            {pie && <div className="safe-bottom border-t border-nieve-100 bg-white/70 px-5 pt-4 backdrop-blur sm:px-7">{pie}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
