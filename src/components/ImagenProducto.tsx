import { useState } from 'react';
import type { Producto } from '../types';
import { asset } from '../lib/format';
import { useStore } from '../context/StoreContext';

const FONDOS = [
  'from-nieve-100 via-crema-100 to-oro-100',
  'from-caramelo-50 via-crema-100 to-oro-100',
  'from-oro-100 via-crema-50 to-nieve-100',
  'from-nieve-50 via-caramelo-50 to-crema-200',
];

/**
 * Muestra la foto real del producto. Mientras no haya foto cargada en productos.json,
 * muestra una ilustración provisoria de marca (nunca una imagen genérica de internet).
 */
export function ImagenProducto({ producto, className = '', grande = false, compacto = false }: { producto: Producto; className?: string; grande?: boolean; compacto?: boolean }) {
  const { categoriaPorId } = useStore();
  const [error, setError] = useState(false);
  const cat = categoriaPorId(producto.categoria);

  if (producto.imagen && !error) {
    return (
      <img
        src={asset(producto.imagen)}
        alt={producto.nombre}
        loading="lazy"
        decoding="async"
        onError={() => setError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  const idx = [...producto.id].reduce((a, c) => a + c.charCodeAt(0), 0) % FONDOS.length;
  return (
    <div
      role="img"
      aria-label={`${producto.nombre} (foto próximamente)`}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${FONDOS[idx]} ${className}`}
    >
      <div className="fondo-puntos absolute inset-0 opacity-60" />
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[10px] border-white/50" />
      <div className="absolute -bottom-14 -left-8 h-44 w-44 rounded-full border-[14px] border-oro-200/40" />
      <span className={`relative drop-shadow-[0_10px_14px_rgba(18,63,74,0.25)] ${grande ? 'text-8xl md:text-9xl' : compacto ? 'text-4xl' : 'text-6xl'}`} aria-hidden>
        {cat?.emoji ?? '🍰'}
      </span>
      {!compacto && (
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/80 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-nieve-600 backdrop-blur">
        Foto próximamente
      </span>
      )}
    </div>
  );
}
