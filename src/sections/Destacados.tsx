import { useStore } from '../context/StoreContext';
import { useUI } from '../context/UIContext';
import { Encabezado } from '../components/Encabezado';
import { ImagenProducto } from '../components/ImagenProducto';
import { BotonAgregar } from '../components/BotonAgregar';
import { Reveal } from '../components/Reveal';
import { Destello } from '../components/Decoracion';
import { precio } from '../lib/format';

export function Destacados() {
  const { productos } = useStore();
  const { verProducto } = useUI();
  const lista = productos.filter((p) => p.destacado);
  if (!lista.length) return null;

  return (
    <section className="relative overflow-hidden bg-nieve-800 py-20 text-crema-50 md:py-28">
      <div className="fondo-puntos pointer-events-none absolute inset-0 opacity-20" />
      <Destello className="absolute right-[10%] top-16 h-6 w-6 text-oro-300/70" />
      <Destello className="absolute bottom-20 left-[6%] h-4 w-4 text-oro-300/60" />
      <div className="contenedor relative">
        <Encabezado claro eyebrow="Destacados" titulo={<>Los favoritos de <em className="text-oro-300">Punto Nieve</em></>} texto="Los que más piden nuestros clientes y los que más nos gusta preparar." />

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {lista.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="w-[64%] shrink-0 snap-center sm:w-[42%] md:w-auto">
              <article className="group flex h-full flex-col overflow-hidden rounded-4xl bg-crema-50 text-nieve-950 shadow-elev">
                <button onClick={() => verProducto(p.id)} className="relative aspect-[4/3] overflow-hidden md:aspect-square" aria-label={`Ver ${p.nombre}`}>
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <ImagenProducto producto={p} />
                  </div>
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-oro-400 font-display text-lg font-bold text-nieve-950 shadow">
                    {i + 1}
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-4 md:p-5">
                  <h3 className="text-lg md:text-xl font-semibold text-nieve-900">{p.nombre}</h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-nieve-600">{p.descripcion}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className={`whitespace-nowrap font-display font-bold text-nieve-900 ${p.precio == null ? 'text-lg' : 'text-2xl'}`}>{precio(p.precio)}</span>
                    <BotonAgregar producto={p} className="shrink-0 px-4 py-2.5 text-sm" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
