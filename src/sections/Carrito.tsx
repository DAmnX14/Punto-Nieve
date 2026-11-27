import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useBloquearScroll, useEscape } from '../components/Modal';
import { ImagenProducto } from '../components/ImagenProducto';
import { precio } from '../lib/format';
import { useState } from 'react';

export function Carrito() {
  const { lineas, total, cantidadTotal, hayAConsultar, soloConsulta, abierto, setAbierto, cambiarCantidad, quitar, vaciar, setCheckoutAbierto } = useCart();
  const [confirmarVaciar, setConfirmarVaciar] = useState(false);
  const cerrar = () => { setAbierto(false); setConfirmarVaciar(false); };
  useBloquearScroll(abierto);
  useEscape(abierto, cerrar);

  return (
    <AnimatePresence>
      {abierto && (
        <div className="fixed inset-0 z-[60]">
          <motion.div className="absolute inset-0 bg-nieve-950/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={cerrar} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-crema-50 shadow-elev"
          >
            <header className="flex items-center justify-between border-b border-nieve-100 px-5 py-4">
              <div>
                <h2 className="text-2xl font-semibold text-nieve-900">Tu carrito</h2>
                <p className="text-sm text-nieve-500">{cantidadTotal} {cantidadTotal === 1 ? 'producto' : 'productos'}</p>
              </div>
              <button onClick={cerrar} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-sm transition hover:rotate-90" aria-label="Cerrar carrito">
                <X className="h-5 w-5" />
              </button>
            </header>

            {lineas.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <div className="relative mb-6 grid h-32 w-32 place-items-center rounded-full bg-oro-100">
                  <ShoppingBag className="h-14 w-14 text-nieve-700" />
                  <span className="absolute -right-1 top-2 animate-flotar text-3xl">🧁</span>
                </div>
                <h3 className="text-2xl font-semibold text-nieve-900">Tu carrito está vacío</h3>
                <p className="mt-2 max-w-xs text-nieve-600">Todavía no agregaste nada. ¡Hay muchas cosas ricas esperándote!</p>
                <a href="#catalogo" onClick={cerrar} className="btn-primario mt-7">
                  Ir al catálogo <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
                  <AnimatePresence initial={false}>
                    {lineas.map(({ producto: p, cantidad, subtotal }) => (
                      <motion.li
                        key={p.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
                        className="flex gap-3 overflow-hidden rounded-3xl bg-white p-3 shadow-sm"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24">
                          <ImagenProducto producto={p} compacto />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-sans text-[0.95rem] font-bold leading-snug text-nieve-900">{p.nombre}</h3>
                            <button onClick={() => quitar(p.id)} className="-mr-1 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-nieve-400 transition hover:bg-frutilla-50 hover:text-frutilla-600" aria-label={`Eliminar ${p.nombre}`}>
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-sm text-nieve-500">{precio(p.precio)} c/u</p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full bg-nieve-50">
                              <button onClick={() => cambiarCantidad(p.id, -1)} className="grid h-9 w-9 place-items-center rounded-full text-nieve-800 hover:bg-nieve-100" aria-label="Restar uno">
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="w-8 text-center font-bold">{cantidad}</span>
                              <button onClick={() => cambiarCantidad(p.id, 1)} className="grid h-9 w-9 place-items-center rounded-full text-nieve-800 hover:bg-nieve-100" aria-label="Sumar uno">
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                            <span className="font-display text-lg font-bold text-nieve-900">{p.precio == null ? 'A consultar' : precio(subtotal)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className="safe-bottom space-y-3 border-t border-nieve-100 bg-white px-5 pt-4">
                  <div className="flex items-end justify-between">
                    <span className="font-semibold text-nieve-700">Total</span>
                    <span className="font-display text-3xl font-bold text-nieve-900">{soloConsulta ? 'A consultar' : precio(total)}</span>
                  </div>
                  {hayAConsultar && <p className="text-xs text-oro-700">{soloConsulta ? 'Te confirmamos el total por WhatsApp.' : '+ productos con precio a consultar (se confirman por WhatsApp).'}</p>}
                  <button onClick={() => { setAbierto(false); setCheckoutAbierto(true); }} className="btn-primario w-full py-4 text-base">
                    Finalizar pedido <ArrowRight className="h-5 w-5" />
                  </button>
                  <div className="flex items-center justify-between">
                    <button onClick={cerrar} className="btn-fantasma px-2 text-sm">Seguir comprando</button>
                    {confirmarVaciar ? (
                      <span className="flex items-center gap-1 text-sm">
                        ¿Seguro?
                        <button onClick={() => { vaciar(); setConfirmarVaciar(false); }} className="rounded-full px-3 py-2 font-bold text-frutilla-600 hover:bg-frutilla-50">Sí, vaciar</button>
                        <button onClick={() => setConfirmarVaciar(false)} className="rounded-full px-3 py-2 font-semibold text-nieve-600 hover:bg-nieve-50">No</button>
                      </span>
                    ) : (
                      <button onClick={() => setConfirmarVaciar(true)} className="btn-fantasma px-2 text-sm text-frutilla-600 hover:bg-frutilla-50">
                        <Trash2 className="h-4 w-4" /> Vaciar carrito
                      </button>
                    )}
                  </div>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
