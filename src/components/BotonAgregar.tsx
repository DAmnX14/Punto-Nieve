import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import type { Producto } from '../types';

export function BotonAgregar({ producto, cantidad = 1, className = '', texto = 'Agregar', alAgregar }: { producto: Producto; cantidad?: number; className?: string; texto?: string; alAgregar?: () => void }) {
  const { agregar } = useCart();
  const toast = useToast();
  const [ok, setOk] = useState(false);

  if (!producto.disponible) {
    return (
      <button disabled className={`btn bg-nieve-100 text-nieve-500 ${className}`}>
        Sin stock
      </button>
    );
  }

  return (
    <button
      onClick={() => {
        agregar(producto.id, cantidad);
        toast(`${cantidad > 1 ? `${cantidad} × ` : ''}${producto.nombre} agregado al carrito`);
        setOk(true);
        setTimeout(() => setOk(false), 1400);
        alAgregar?.();
      }}
      className={`btn overflow-hidden ${ok ? 'bg-oro-400 text-nieve-950' : 'bg-nieve-800 text-crema-50 hover:bg-nieve-700'} ${className}`}
      aria-label={`Agregar ${producto.nombre} al carrito`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={ok ? 'ok' : 'add'}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="inline-flex items-center gap-2"
        >
          {ok ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {ok ? '¡Agregado!' : texto}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
