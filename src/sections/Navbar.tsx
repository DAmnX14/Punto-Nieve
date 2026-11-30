import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useCart } from '../context/CartContext';
import { useBloquearScroll } from '../components/Modal';

export const ENLACES = [
  { href: '#inicio', texto: 'Inicio' },
  { href: '#catalogo', texto: 'Catálogo' },
  { href: '#categorias', texto: 'Categorías' },
  { href: '#encargos', texto: 'Encargos' },
  { href: '#resenas', texto: 'Reseñas' },
  { href: '#contacto', texto: 'Contacto' },
];

export function Navbar() {
  const { cantidadTotal, setAbierto, pulso } = useCart();
  const [scroll, setScroll] = useState(false);
  const [menu, setMenu] = useState(false);
  const [activo, setActivo] = useState('#inicio');
  useBloquearScroll(menu);

  useEffect(() => {
    const h = () => setScroll(window.scrollY > 20);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  // resalta la sección visible
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActivo(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ENLACES.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scroll || menu ? 'bg-crema-50/90 shadow-[0_8px_30px_-18px_rgba(18,63,74,.4)] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav className="contenedor flex h-[4.5rem] items-center justify-between gap-4" aria-label="Principal">
          <a href="#inicio" className="flex items-center gap-3" onClick={() => setMenu(false)}>
            <Logo className="h-12 w-12 shadow-suave ring-2 ring-white transition-transform hover:rotate-12" />
            <span className="leading-none">
              <span className="block font-display text-xl font-bold tracking-tight text-nieve-900">Punto Nieve</span>
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-oro-600">Cocina & Pastelería</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {ENLACES.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activo === l.href ? 'text-nieve-900' : 'text-nieve-700/75 hover:text-nieve-900'
                  }`}
                >
                  {activo === l.href && (
                    <motion.span layoutId="nav-activo" className="absolute inset-0 -z-10 rounded-full bg-oro-100" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  {l.texto}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAbierto(true)}
              className="relative grid h-12 w-12 place-items-center rounded-full bg-nieve-800 text-crema-50 shadow-suave transition hover:-translate-y-0.5 hover:bg-nieve-700"
              aria-label={`Abrir carrito, ${cantidadTotal} productos`}
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {cantidadTotal > 0 && (
                  <motion.span
                    key={pulso}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: [1.5, 1] }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-caramelo-500 px-1.5 text-xs font-bold text-white ring-2 ring-crema-50"
                  >
                    {cantidadTotal}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={() => setMenu((m) => !m)}
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-nieve-800 shadow-suave lg:hidden"
              aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menu}
            >
              {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[4.5rem] z-40 bg-crema-50/97 backdrop-blur-xl lg:hidden"
          >
            <ul className="contenedor flex flex-col gap-1 py-6">
              {ENLACES.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a
                    href={l.href}
                    onClick={() => setMenu(false)}
                    className={`flex items-center justify-between rounded-2xl px-5 py-4 font-display text-2xl font-semibold ${
                      activo === l.href ? 'bg-oro-100 text-nieve-900' : 'text-nieve-800'
                    }`}
                  >
                    {l.texto}
                    <span className="text-oro-400">✦</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
