import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import type { Producto } from '../types';
import { ImagenProducto } from './ImagenProducto';
import { BotonAgregar } from './BotonAgregar';
import { precio } from '../lib/format';
import { useStore } from '../context/StoreContext';
import { useUI } from '../context/UIContext';

export const COLOR_ETIQUETA: Record<string, string> = {
  Nuevo: 'bg-nieve-700 text-white',
  'Más vendido': 'bg-oro-400 text-nieve-950',
  Recomendado: 'bg-white text-nieve-800',
  Oferta: 'bg-caramelo-500 text-white',
};

export function TarjetaProducto({ producto }: { producto: Producto }) {
  const { categoriaPorId } = useStore();
  const { verProducto } = useUI();
  const cat = categoriaPorId(producto.categoria);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="group tarjeta flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-elev"
    >
      <button
        onClick={() => verProducto(producto.id)}
        className="relative aspect-[4/3] overflow-hidden text-left"
        aria-label={`Ver detalles de ${producto.nombre}`}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.06]">
          <ImagenProducto producto={producto} />
        </div>
        {producto.etiqueta && (
          <span className={`absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs ${COLOR_ETIQUETA[producto.etiqueta]}`}>
            {producto.etiqueta}
          </span>
        )}
        {!producto.disponible && (
          <span className="absolute inset-0 grid place-items-center bg-nieve-950/45 backdrop-blur-[2px]">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-nieve-800 sm:px-4 sm:py-1.5 sm:text-sm">Sin stock</span>
          </span>
        )}
        <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-nieve-800 shadow-sm transition sm:right-3 sm:top-3 sm:h-9 sm:w-9 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <Eye className="h-4 w-4" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        {cat && (
          <span className="hidden text-xs font-bold uppercase tracking-wider text-oro-600 sm:block">
            {cat.emoji} {cat.nombre}
          </span>
        )}
        <h3 className="text-[0.95rem] font-semibold leading-snug text-nieve-900 sm:mt-1.5 sm:text-xl">{producto.nombre}</h3>
        <p className="mt-2 hidden flex-1 text-sm leading-relaxed text-nieve-600 sm:line-clamp-2">{producto.descripcion}</p>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2 sm:mt-4 sm:pt-0">
          <span className={`font-display font-bold ${producto.precio == null ? 'text-sm text-nieve-600 sm:text-lg' : 'text-lg text-nieve-900 sm:text-2xl'}`}>
            {precio(producto.precio)}
          </span>
          {producto.precioAnterior && producto.precio != null && (
            <span className="text-sm text-nieve-400 line-through">{precio(producto.precioAnterior)}</span>
          )}
        </div>
        <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-[1fr_auto]">
          <BotonAgregar producto={producto} className="w-full px-3 py-2.5 text-sm group-hover:shadow-suave sm:px-4 sm:py-3 sm:text-[0.95rem]" />
          <button onClick={() => verProducto(producto.id)} className="btn-borde hidden px-4 py-3 sm:inline-flex" aria-label={`Ver detalles de ${producto.nombre}`}>
            Detalles
          </button>
        </div>
      </div>
    </motion.article>
  );
}
