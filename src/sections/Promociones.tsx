import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { asset, isoLocal } from '../lib/format';
import { Destello } from '../components/Decoracion';

const TEMAS = {
  oro: 'from-oro-300 via-oro-200 to-crema-100 text-nieve-950',
  nieve: 'from-nieve-700 via-nieve-600 to-nieve-500 text-crema-50',
  caramelo: 'from-caramelo-600 via-caramelo-500 to-oro-300 text-white',
};
const BOTON = {
  oro: 'bg-nieve-800 text-crema-50 hover:bg-nieve-700',
  nieve: 'bg-oro-400 text-nieve-950 hover:bg-oro-300',
  caramelo: 'bg-white text-caramelo-700 hover:bg-crema-50',
};

/** Banners promocionales: se muestran los activos y dentro de su rango de fechas (opcional). */
export function Promociones() {
  const { promociones } = useStore();
  const hoy = isoLocal(new Date());
  const activas = promociones.filter((p) => p.activo && (!p.desde || p.desde <= hoy) && (!p.hasta || p.hasta >= hoy));
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    if (activas.length < 2 || pausa) return;
    const t = setInterval(() => setI((n) => (n + 1) % activas.length), 6000);
    return () => clearInterval(t);
  }, [activas.length, pausa]);

  if (!activas.length) return null;
  const p = activas[i % activas.length];
  const tema = (p.tema === 'oro' || p.tema === 'nieve' ? p.tema : 'caramelo') as keyof typeof TEMAS;

  return (
    <section aria-label="Promociones" className="bg-crema-50 pb-14 pt-2 md:pb-20" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)} onFocus={() => setPausa(true)} onBlur={() => setPausa(false)}>
      <div className="contenedor">
        <div className="relative overflow-hidden rounded-4xl shadow-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex min-h-[11rem] flex-col items-start gap-5 bg-gradient-to-r p-7 pb-12 sm:flex-row sm:items-center md:p-10 ${TEMAS[tema]}`}
            >
              <div className="fondo-puntos pointer-events-none absolute inset-0 opacity-30" />
              {p.imagen ? (
                <img src={asset(p.imagen)} alt="" className="relative h-24 w-24 shrink-0 rounded-3xl object-cover shadow-elev md:h-28 md:w-28" />
              ) : (
                <span className="relative grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white/25 text-5xl backdrop-blur md:h-24 md:w-24 md:text-6xl" aria-hidden>
                  {p.emoji}
                </span>
              )}
              <div className="relative flex-1">
                <h3 className="text-2xl font-semibold leading-tight md:text-3xl">{p.titulo}</h3>
                <p className="mt-1.5 max-w-xl opacity-90">{p.texto}</p>
              </div>
              <a href={p.enlace} className={`btn relative shrink-0 shadow-suave ${BOTON[tema]}`}>
                {p.boton} <ArrowRight className="h-4 w-4" />
              </a>
              <Destello className="absolute right-6 top-5 h-5 w-5 opacity-60" />
            </motion.div>
          </AnimatePresence>

          {activas.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 sm:bottom-4">
              {activas.map((a, n) => (
                <button
                  key={a.id}
                  onClick={() => setI(n)}
                  aria-label={`Ver promoción ${n + 1}: ${a.titulo}`}
                  aria-current={n === i % activas.length}
                  className="grid h-6 place-items-center"
                >
                  <span className={`block h-2 rounded-full transition-all ${n === i % activas.length ? 'w-7 bg-white shadow' : 'w-2 bg-white/55 shadow'}`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
