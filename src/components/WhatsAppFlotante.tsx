import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { linkWhatsApp } from '../lib/whatsapp';
import { WhatsApp } from './IconosRedes';

/** Botón flotante de WhatsApp. Se oculta mientras el carrito o el checkout están abiertos para no tapar acciones. */
export function WhatsAppFlotante() {
  const { config } = useStore();
  const { abierto, checkoutAbierto } = useCart();
  if (abierto || checkoutAbierto) return null;
  return (
    <motion.a
      href={linkWhatsApp(config.whatsapp.numero, config.whatsapp.mensajeConsulta)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#1FAF5A] p-3.5 text-white shadow-elev transition hover:bg-[#189a4e] md:bottom-8 md:right-8"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1FAF5A]/40 [animation-duration:2.5s]" />
      <WhatsApp className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-[10rem] group-hover:pr-1 md:inline">¿Consultas?</span>
    </motion.a>
  );
}
