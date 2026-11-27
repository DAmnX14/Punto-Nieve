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
  Oferta: 'bg-frutilla-500 text-white',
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
          <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${COLOR_ETIQUETA[producto.etiqueta]}`}>
            {producto.etiqueta}
          </span>
        )}
        {!producto.disponible && (
          <span className="absolute inset-0 grid place-items-center bg-nieve-950/45 backdrop-blur-[2px]">
            <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-nieve-800">Sin stock por ahora</span>
          </span>
        )}
        <span className="absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-white/90 text-nieve-800 opacity-0 shadow-sm transition group-hover:translate-y-0 group-hover:opacity-100">
          <Eye className="h-4 w-4" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        {cat && (
          <span className="text-xs font-bold uppercase tracking-wider text-oro-600">
            {cat.emoji} {cat.nombre}
          </span>
        )}
        <h3 className="mt-1.5 text-xl font-semibold leading-snug text-nieve-900">{producto.nombre}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-nieve-600">{producto.descripcion}</p>
        <div className="mt-4 flex items-baseline gap-2">
          <span className={`font-display text-2xl font-bold ${producto.precio == null ? "text-lg text-nieve-600" : "text-nieve-900"}`}>
            {precio(producto.precio)}
          </span>
          {producto.precioAnterior && producto.precio != null && (
            <span className="text-sm text-nieve-400 line-through">{precio(producto.precioAnterior)}</span>
          )}
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <BotonAgregar producto={producto} className="w-full px-4 py-3 group-hover:shadow-suave" />
          <button onClick={() => verProducto(producto.id)} className="btn-borde px-4 py-3" aria-label={`Ver detalles de ${producto.nombre}`}>
            Detalles
          </button>
        </div>
      </div>
    </motion.article>
  );
}
