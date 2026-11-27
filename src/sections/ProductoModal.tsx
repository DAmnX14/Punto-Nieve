import { useEffect, useState } from 'react';
import { Minus, Plus, CheckCircle2, XCircle } from 'lucide-react';
import { Modal } from '../components/Modal';
import { ImagenProducto } from '../components/ImagenProducto';
import { BotonAgregar } from '../components/BotonAgregar';
import { COLOR_ETIQUETA } from '../components/TarjetaProducto';
import { useStore } from '../context/StoreContext';
import { useUI } from '../context/UIContext';
import { useCart } from '../context/CartContext';
import { asset, precio } from '../lib/format';

export function ProductoModal() {
  const { productoPorId, categoriaPorId } = useStore();
  const { productoAbierto, verProducto } = useUI();
  const { setAbierto } = useCart();
  const p = productoAbierto ? productoPorId(productoAbierto) : undefined;
  const [cantidad, setCantidad] = useState(1);
  const [foto, setFoto] = useState(0);

  useEffect(() => {
    setCantidad(1);
    setFoto(0);
  }, [productoAbierto]);

  const cerrar = () => verProducto(null);
  const cat = p ? categoriaPorId(p.categoria) : undefined;
  const galeria = p ? [p.imagen, ...(p.imagenes ?? [])].filter(Boolean) : [];

  return (
    <Modal abierto={!!p} cerrar={cerrar} titulo={p?.nombre ?? ''} ancho="max-w-4xl">
      {p && (
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-card">
              {galeria.length > 0 ? (
                <img src={asset(galeria[foto])} alt={p.nombre} className="h-full w-full object-cover" />
              ) : (
                <ImagenProducto producto={p} grande />
              )}
              {p.etiqueta && (
                <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow ${COLOR_ETIQUETA[p.etiqueta]}`}>{p.etiqueta}</span>
              )}
            </div>
            {galeria.length > 1 && (
              <div className="mt-3 flex gap-2">
                {galeria.map((g, n) => (
                  <button key={g} onClick={() => setFoto(n)} className={`h-16 w-16 overflow-hidden rounded-2xl ring-2 transition ${n === foto ? 'ring-nieve-700' : 'ring-transparent opacity-70'}`} aria-label={`Foto ${n + 1}`}>
                    <img src={asset(g)} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col">
            {cat && <span className="eyebrow">{cat.emoji} {cat.nombre}</span>}
            <h3 className="mt-2 text-3xl font-semibold leading-tight text-nieve-900">{p.nombre}</h3>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-nieve-900">{precio(p.precio)}</span>
              {p.precioAnterior && p.precio != null && <span className="text-nieve-400 line-through">{precio(p.precioAnterior)}</span>}
            </div>
            <p className="mt-4 leading-relaxed text-nieve-700">{p.descripcion}</p>
            {p.precio == null && (
              <p className="mt-3 rounded-2xl bg-oro-50 p-3 text-sm text-oro-700">El precio de este producto se confirma por WhatsApp según tamaño y cantidad.</p>
            )}

            <p className={`mt-5 flex items-center gap-2 text-sm font-semibold ${p.disponible ? 'text-nieve-600' : 'text-frutilla-600'}`}>
              {p.disponible ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              {p.disponible ? 'Disponible' : 'Sin stock por el momento'}
            </p>

            <div className="mt-auto pt-6">
              {p.disponible && (
                <div className="mb-3 flex items-center justify-between rounded-2xl bg-white p-2 shadow-sm">
                  <span className="pl-3 text-sm font-semibold text-nieve-700">Cantidad</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setCantidad((c) => Math.max(1, c - 1))} className="grid h-11 w-11 place-items-center rounded-xl bg-nieve-50 text-nieve-800 hover:bg-nieve-100" aria-label="Restar">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-display text-xl font-bold" aria-live="polite">{cantidad}</span>
                    <button onClick={() => setCantidad((c) => Math.min(99, c + 1))} className="grid h-11 w-11 place-items-center rounded-xl bg-nieve-50 text-nieve-800 hover:bg-nieve-100" aria-label="Sumar">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
              <BotonAgregar
                producto={p}
                cantidad={cantidad}
                className="w-full py-4 text-base"
                texto={p.precio != null ? `Agregar · ${precio(p.precio * cantidad)}` : 'Agregar al carrito'}
                alAgregar={() => setTimeout(() => { cerrar(); setAbierto(true); }, 500)}
              />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
