import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { CartProvider } from './context/CartContext';
import { UIProvider } from './context/UIContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Promociones } from './sections/Promociones';
import { Destacados } from './sections/Destacados';
import { Categorias } from './sections/Categorias';
import { Catalogo } from './sections/Catalogo';
import { Encargos } from './sections/Encargos';
import { Resenas } from './sections/Resenas';
import { Contacto } from './sections/Contacto';
import { Footer } from './sections/Footer';
import { Carrito } from './sections/Carrito';
import { Checkout } from './sections/Checkout';
import { ProductoModal } from './sections/ProductoModal';
import { ResenaModal } from './sections/ResenaModal';
import { WhatsAppFlotante } from './components/WhatsAppFlotante';
import { BarraCarritoMovil } from './components/BarraCarritoMovil';
import { Logo } from './components/Logo';

function Cargando() {
  return (
    <div className="fondo-papel grid min-h-dvh place-items-center">
      <div className="flex flex-col items-center gap-4">
        <Logo className="h-28 w-28 animate-pulse shadow-suave" />
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-oro-600">Preparando la vitrina…</p>
      </div>
    </div>
  );
}

function Error({ mensaje }: { mensaje: string }) {
  return (
    <div className="fondo-papel grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <Logo className="mx-auto h-24 w-24" />
        <p className="mt-4 font-display text-2xl text-nieve-900">No pudimos cargar la tienda</p>
        <p className="mt-2 text-nieve-600">{mensaje}</p>
        <button onClick={() => location.reload()} className="btn-primario mt-6">Reintentar</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <StoreProvider fallback={<Cargando />} error={(m) => <Error mensaje={m} />}>
          <UIProvider>
            <CartProvider>
              <a href="#catalogo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
                Saltar al catálogo
              </a>
              <Navbar />
              <main>
                <Hero />
                <Promociones />
                <Destacados />
                <Categorias />
                <Catalogo />
                <Encargos />
                <Resenas />
                <Contacto />
              </main>
              <Footer />
              <Carrito />
              <Checkout />
              <ProductoModal />
              <ResenaModal />
              <BarraCarritoMovil />
              <WhatsAppFlotante />
            </CartProvider>
          </UIProvider>
        </StoreProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
