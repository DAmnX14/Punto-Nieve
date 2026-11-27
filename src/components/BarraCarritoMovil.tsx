import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { precio } from '../lib/format';

/** Acceso rápido al carrito en celulares: aparece abajo cuando hay productos, al lado del botón de WhatsApp. */
export function BarraCarritoMovil() {
  const { cantidadTotal, total, soloConsulta, abierto, checkoutAbierto, setAbierto, pulso } = useCart();
  const visible = cantidadTotal > 0 && !abierto && !checkoutAbierto;
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          onClick={() => setAbierto(true)}
          className="fixed bottom-5 left-4 right-[5.5rem] z-40 flex items-center gap-3 rounded-full bg-nieve-800 py-2.5 pl-2.5 pr-4 text-left text-crema-50 shadow-elev md:hidden"
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        >
          <motion.span key={pulso} animate={{ scale: [1.25, 1] }} className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-oro-400 text-nieve-950">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-frutilla-500 px-1 text-[0.65rem] font-bold text-white">{cantidadTotal}</span>
          </motion.span>
          <span className="flex-1 leading-tight">
            <span className="block text-xs text-nieve-100/80">Ver carrito</span>
            <span className="block font-display text-lg font-bold">{soloConsulta ? 'Precio a consultar' : precio(total)}</span>
          </span>
          <ChevronRight className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
