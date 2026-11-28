import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageSquareHeart, Quote } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useUI } from '../context/UIContext';
import { Encabezado } from '../components/Encabezado';
import { Estrellas } from '../components/Estrellas';
import { Reveal } from '../components/Reveal';
import { asset, fechaCorta } from '../lib/format';

function usePorVista() {
  const calc = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 700 ? 2 : 1);
  const [n, setN] = useState(calc);
  useEffect(() => {
    const h = () => setN(calc());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return n;
}

export function Resenas() {
  const { resenas } = useStore();
  const { setResenaAbierta } = useUI();
  const reducir = useReducedMotion();
  const porVista = usePorVista();
  const paginas = Math.max(1, resenas.length - porVista + 1);
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [interaccion, setInteraccion] = useState(0);

  const ir = useCallback((n: number) => setI(((n % paginas) + paginas) % paginas), [paginas]);
  const manual = (n: number) => { ir(n); setInteraccion(Date.now()); };

  useEffect(() => { if (i >= paginas) setI(0); }, [i, paginas]);

  // avance automático suave; se detiene al pasar el mouse y espera 12 s tras una interacción
  useEffect(() => {
    if (reducir || pausa || paginas < 2) return;
    const espera = Math.max(0, interaccion + 12000 - Date.now());
    let t: ReturnType<typeof setInterval>;
    const to = setTimeout(() => { t = setInterval(() => setI((n) => (n + 1) % paginas), 5500); }, espera);
    return () => { clearTimeout(to); clearInterval(t); };
  }, [reducir, pausa, paginas, interaccion]);

  const alSoltar = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -400) manual(i + 1);
    else if (info.offset.x > 50 || info.velocity.x > 400) manual(i - 1);
  };

  return (
    <section id="resenas" className="relative overflow-hidden bg-white py-12 md:py-20">
      <div className="contenedor">
        <Encabezado eyebrow="Reseñas" titulo={<>Lo que dicen nuestros <em className="text-oro-500">clientes</em></>} texto="Cada opinión nos ayuda a seguir mejorando. ¡Gracias por elegirnos!" />

        {resenas.length === 0 ? (
          <Reveal className="mx-auto max-w-md rounded-4xl bg-crema-100 p-10 text-center">
            <MessageSquareHeart className="mx-auto h-12 w-12 text-oro-500" />
            <p className="mt-4 font-display text-2xl font-semibold text-nieve-900">¡Sé la primera persona en opinar!</p>
            <p className="mt-2 text-nieve-600">Si ya probaste nuestros productos, contanos qué te parecieron.</p>
          </Reveal>
        ) : (
          <div onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)} onFocusCapture={() => setPausa(true)} onBlurCapture={() => setPausa(false)} aria-roledescription="carrusel">
            <div className="-mx-3 overflow-hidden px-0 py-4">
              <motion.div
                className="flex cursor-grab touch-pan-y active:cursor-grabbing"
                animate={{ x: `-${(i * 100) / porVista}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 34 }}
                drag={paginas > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={alSoltar}
              >
                {resenas.map((r, n) => (
                  <div key={r.id} className="shrink-0 px-3" style={{ width: `${100 / porVista}%` }} aria-hidden={n < i || n >= i + porVista}>
                    <article className="relative flex h-full select-none flex-col rounded-4xl bg-crema-100 p-7 transition-shadow hover:shadow-card">
                      <Quote className="absolute right-6 top-6 h-10 w-10 text-oro-200" />
                      <Estrellas valor={r.estrellas} className="h-5 w-5" />
                      <p className="mt-4 flex-1 text-[1.05rem] leading-relaxed text-nieve-800">“{r.comentario}”</p>
                      <div className="mt-6 flex items-center gap-3">
                        {r.avatar ? (
                          <img src={asset(r.avatar)} alt="" className="h-12 w-12 rounded-full object-cover" draggable={false} />
                        ) : (
                          <span className="grid h-12 w-12 place-items-center rounded-full bg-nieve-800 font-display text-lg font-bold text-crema-50">{r.nombre.charAt(0).toUpperCase()}</span>
                        )}
                        <div>
                          <p className="font-bold text-nieve-900">{r.nombre}</p>
                          <p className="text-sm text-nieve-500">
                            {r.ejemplo ? <span className="rounded-full bg-oro-100 px-2 py-0.5 text-xs font-bold text-oro-700">Texto de muestra</span> : r.fecha ? fechaCorta(r.fecha) : 'Cliente'}
                          </p>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </motion.div>
            </div>

            {paginas > 1 && (
              <div className="mt-6 flex items-center justify-center gap-4">
                <button onClick={() => manual(i - 1)} className="grid h-12 w-12 place-items-center rounded-full bg-crema-100 text-nieve-800 transition hover:bg-nieve-800 hover:text-crema-50" aria-label="Reseña anterior">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: paginas }).map((_, n) => (
                    <button key={n} onClick={() => manual(n)} className="grid h-8 place-items-center px-0.5" aria-label={`Ir a la reseña ${n + 1}`} aria-current={n === i}>
                      <span className={`block h-2.5 rounded-full transition-all ${n === i ? 'w-8 bg-oro-400' : 'w-2.5 bg-nieve-100'}`} />
                    </button>
                  ))}
                </div>
                <button onClick={() => manual(i + 1)} className="grid h-12 w-12 place-items-center rounded-full bg-crema-100 text-nieve-800 transition hover:bg-nieve-800 hover:text-crema-50" aria-label="Reseña siguiente">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        )}

        <div className="mt-10 text-center">
          <button onClick={() => setResenaAbierta(true)} className="btn-oro px-8 py-4">
            <MessageSquareHeart className="h-5 w-5" /> Dejar mi reseña
          </button>
        </div>
      </div>
    </section>
  );
}
