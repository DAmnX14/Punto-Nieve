import { motion, useReducedMotion } from 'framer-motion';
import { CalendarHeart, ChefHat, HeartHandshake, MessageCircle, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from '../components/Logo';
import { ImagenProducto } from '../components/ImagenProducto';
import { Destello, Batidor } from '../components/Decoracion';
import { precio } from '../lib/format';

const entrada = (d: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const { config, productos } = useStore();
  const reducir = useReducedMotion();
  const destacados = productos.filter((p) => p.destacado && p.disponible).slice(0, 3);
  const [frase1, ...resto] = config.negocio.eslogan.split(',');

  return (
    <section id="inicio" className="fondo-papel relative overflow-hidden pb-10 pt-24 md:pb-20 md:pt-32">
      {/* decoración de fondo */}
      <div className="fondo-puntos pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-40 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <Destello className="absolute left-[8%] top-32 h-5 w-5 animate-flotar text-oro-400" />
      <Destello className="absolute bottom-24 left-[45%] h-4 w-4 animate-flotar text-nieve-400 [animation-delay:2s]" />
      <Batidor className="pointer-events-none absolute -left-6 bottom-10 hidden h-28 w-28 -rotate-12 text-nieve-200 md:block" />

      <div className="contenedor relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="min-w-0 text-center lg:text-left">
          <motion.span {...entrada(0)} className="inline-flex items-center gap-2 rounded-full border border-oro-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-oro-600 backdrop-blur">
            <ChefHat className="h-4 w-4" /> {config.negocio.subtitulo} artesanal
          </motion.span>

          <motion.h1 {...entrada(0.08)} className="mt-6 text-balance text-[2.75rem] font-semibold leading-[0.98] tracking-tight text-nieve-900 sm:text-6xl lg:text-7xl">
            {frase1}
            {resto.length > 0 && (
              <>
                ,{' '}
                <span className="relative italic text-oro-500 sm:whitespace-nowrap">
                  {resto.join(',').trim()}
                  <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 h-3 w-full text-caramelo-300" preserveAspectRatio="none">
                    <path d="M2 14C80 4 200 2 298 10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </>
            )}
          </motion.h1>

          <motion.p {...entrada(0.16)} className="mx-auto mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-nieve-700/85 md:text-xl lg:mx-0">
            {config.negocio.descripcion}
          </motion.p>

          <motion.div {...entrada(0.24)} className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a href="#catalogo" className="btn-primario px-8 py-3.5 text-base">
              <ShoppingBag className="h-5 w-5" /> Ver catálogo
            </a>
            <a href="#encargos" className="btn-oro px-8 py-3.5 text-base">
              <CalendarHeart className="h-5 w-5" /> Hacer un encargo
            </a>
          </motion.div>

          <motion.ul {...entrada(0.32)} className="mt-8 hidden sm:grid grid-cols-3 gap-3 text-left sm:max-w-lg lg:mx-0 mx-auto">
            {[
              { i: HeartHandshake, t: 'Hecho a mano', s: 'con dedicación' },
              { i: CalendarHeart, t: 'Encargos', s: 'para tu fecha' },
              { i: MessageCircle, t: 'Pedidos', s: 'por WhatsApp' },
            ].map(({ i: Icono, t, s }) => (
              <li key={t} className="flex flex-col items-center gap-2 rounded-2xl bg-white/70 p-3 text-center shadow-sm backdrop-blur sm:flex-row sm:text-left">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-nieve-50 text-nieve-700">
                  <Icono className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-nieve-900">{t}</span>
                  <span className="block text-xs text-nieve-500">{s}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* composición visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-[26rem] lg:max-w-[34rem]"
        >
          <div className="absolute inset-[4%] rounded-full border-2 border-dashed border-oro-300/70 motion-safe:animate-girar-lento" />
          <div className="absolute inset-[11%] rounded-full bg-nieve-800 shadow-elev" />
          <div className="absolute inset-[11%] overflow-hidden rounded-full">
            <Logo variante="oscuro" className="h-full w-full scale-[1.02]" />
          </div>

          {destacados.map((p, i) => {
            const pos = [
              'left-[-6%] top-[0%] w-[31%]',
              'right-[-8%] bottom-[16%] w-[31%]',
              'bottom-[-4%] left-[2%] w-[29%]',
            ][i];
            return (
              <motion.a
                key={p.id}
                href="#catalogo"
                initial={{ opacity: 0, y: 30 }}
                animate={reducir ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -10, 0] }}
                transition={
                  reducir
                    ? { delay: 0.5 + i * 0.15 }
                    : { opacity: { delay: 0.5 + i * 0.15 }, y: { duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 } }
                }
                className={`absolute ${pos} group rounded-2xl bg-white p-1.5 shadow-elev transition-transform hover:scale-105 sm:rounded-3xl sm:p-2 ${i === 2 ? 'hidden sm:block' : ''}`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <ImagenProducto producto={p} compacto />
                </div>
                <div className="px-1.5 pb-1 pt-2">
                  <p className="truncate text-[0.7rem] font-bold text-nieve-900 sm:text-sm">{p.nombre}</p>
                  <p className="truncate text-[0.7rem] font-semibold text-oro-600 sm:text-xs">{precio(p.precio)}</p>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
