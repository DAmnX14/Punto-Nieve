import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, RotateCcw, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useUI } from '../context/UIContext';
import { Encabezado } from '../components/Encabezado';
import { TarjetaProducto } from '../components/TarjetaProducto';
import { precio } from '../lib/format';

type Orden = 'popularidad' | 'precio-asc' | 'precio-desc' | 'az';

const POR_PAGINA = 8;

const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function Catalogo() {
  const { productos, categorias } = useStore();
  const { categoria, setCategoria } = useUI();
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState<Orden>('popularidad');
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [soloDestacados, setSoloDestacados] = useState(false);
  const [precioMax, setPrecioMax] = useState<number | null>(null);
  const [panel, setPanel] = useState(false);
  const [visibles, setVisibles] = useState(POR_PAGINA);

  const maxPrecio = useMemo(() => Math.max(0, ...productos.map((p) => p.precio ?? 0)), [productos]);
  const topeActual = precioMax ?? maxPrecio;

  const conteo = useMemo(() => {
    const m: Record<string, number> = {};
    productos.forEach((p) => (m[p.categoria] = (m[p.categoria] ?? 0) + 1));
    return m;
  }, [productos]);

  const filtrados = useMemo(() => {
    const q = normalizar(busqueda.trim());
    const lista = productos.filter((p) => {
      if (categoria === 'destacados' ? !p.destacado : categoria !== 'todas' && p.categoria !== categoria) return false;
      if (soloDisponibles && !p.disponible) return false;
      if (soloDestacados && !p.destacado) return false;
      if (precioMax != null && p.precio != null && p.precio > precioMax) return false;
      if (q && !normalizar(`${p.nombre} ${p.descripcion}`).includes(q)) return false;
      return true;
    });
    const precioOrden = (p: (typeof lista)[number], alto: boolean) => p.precio ?? (alto ? -1 : Infinity);
    return lista.sort((a, b) => {
      // los productos sin stock van al final
      if (a.disponible !== b.disponible) return a.disponible ? -1 : 1;
      switch (orden) {
        case 'precio-asc': return precioOrden(a, false) - precioOrden(b, false);
        case 'precio-desc': return precioOrden(b, true) - precioOrden(a, true);
        case 'az': return a.nombre.localeCompare(b.nombre, 'es');
        default: return b.popularidad - a.popularidad;
      }
    });
  }, [productos, categoria, busqueda, orden, soloDisponibles, soloDestacados, precioMax]);

  // al cambiar filtros se vuelve a mostrar la primera tanda
  useEffect(() => setVisibles(POR_PAGINA), [categoria, busqueda, orden, soloDisponibles, soloDestacados, precioMax]);

  const filtrosActivos = (soloDisponibles ? 1 : 0) + (soloDestacados ? 1 : 0) + (precioMax != null ? 1 : 0);
  const limpiar = () => {
    setBusqueda('');
    setCategoria('todas');
    setSoloDisponibles(false);
    setSoloDestacados(false);
    setPrecioMax(null);
    setOrden('popularidad');
  };

  const chips = [
    { id: 'todas', nombre: 'Todo', emoji: '✨', n: productos.length },
    { id: 'destacados', nombre: 'Destacados', emoji: '⭐', n: productos.filter((p) => p.destacado).length },
    ...categorias.filter((c) => conteo[c.id]).map((c) => ({ ...c, n: conteo[c.id] })),
  ];

  return (
    <section id="catalogo" className="relative bg-crema-100 py-12 md:py-20">
      <div className="contenedor">
        <Encabezado eyebrow="Nuestro catálogo" titulo={<>Elegí tu próximo <em className="text-oro-500">favorito</em></>} texto="Elegí una categoría, agregá al carrito y hacé tu pedido por WhatsApp." />

        {/* buscador + orden */}
        <div className="z-30 md:sticky md:top-[4.5rem] -mx-4 mb-6 bg-crema-100/90 px-4 py-3 backdrop-blur-lg sm:mx-0 sm:rounded-3xl sm:px-0">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Buscar productos</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-nieve-400" />
              <input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar pan dulce, tartas, alfajores…"
                className="campo rounded-full border-transparent pl-12 shadow-sm"
              />
            </label>
            <div className="flex gap-2">
              <select
                value={orden}
                onChange={(e) => setOrden(e.target.value as Orden)}
                aria-label="Ordenar productos"
                className="campo flex-1 cursor-pointer rounded-full border-transparent shadow-sm md:w-56"
              >
                <option value="popularidad">Más populares</option>
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="az">Alfabético (A–Z)</option>
              </select>
              <button
                onClick={() => setPanel((v) => !v)}
                aria-expanded={panel}
                className={`btn relative shrink-0 rounded-full px-5 shadow-sm ${panel ? 'bg-nieve-800 text-crema-50' : 'bg-white text-nieve-800'}`}
              >
                <SlidersHorizontal className="h-4 w-4" /> <span className="hidden sm:inline">Filtros</span>
                {filtrosActivos > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-frutilla-500 text-[0.65rem] font-bold text-white">{filtrosActivos}</span>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {panel && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-3 grid gap-5 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">
                  {maxPrecio > 0 ? <div>
                    <label htmlFor="rango-precio" className="etiqueta-campo flex justify-between">
                      Precio máximo <span className="font-display text-nieve-900">{precio(topeActual)}</span>
                    </label>
                    <input
                      id="rango-precio"
                      type="range"
                      min={0}
                      max={maxPrecio}
                      step={500}
                      value={topeActual}
                      onChange={(e) => setPrecioMax(Number(e.target.value) >= maxPrecio ? null : Number(e.target.value))}
                      className="w-full accent-nieve-700"
                    />
                  </div> : <p className="text-sm text-nieve-500">Precios a consultar por WhatsApp.</p>}
                  <Interruptor activo={soloDisponibles} cambiar={setSoloDisponibles} texto="Solo disponibles" />
                  <Interruptor activo={soloDestacados} cambiar={setSoloDestacados} texto="Solo destacados" />
                  <button onClick={limpiar} className="btn-fantasma justify-self-start">
                    <RotateCcw className="h-4 w-4" /> Limpiar
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* categorías */}
          <div id="categorias" className="no-scrollbar scroll-mt-28 -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {chips.map((c) => {
              const activo = categoria === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setCategoria(c.id)}
                  aria-pressed={activo}
                  className={`chip shrink-0 ${activo ? 'bg-nieve-800 text-crema-50 shadow-suave' : 'bg-white text-nieve-700 hover:bg-oro-100'}`}
                >
                  <span aria-hidden>{c.emoji}</span> {c.nombre}
                  <span className={`rounded-full px-1.5 text-xs ${activo ? 'bg-white/15' : 'bg-nieve-50 text-nieve-500'}`}>{c.n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mb-5 text-sm text-nieve-600" aria-live="polite">
          {filtrados.length} {filtrados.length === 1 ? 'producto' : 'productos'}
          {busqueda && <> para “<strong>{busqueda}</strong>”</>}
        </p>

        {filtrados.length > 0 ? (
          <>
            <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filtrados.slice(0, visibles).map((p) => (
                  <TarjetaProducto key={p.id} producto={p} />
                ))}
              </AnimatePresence>
            </motion.div>
            {filtrados.length > visibles && (
              <div className="mt-8 text-center">
                <button onClick={() => setVisibles((v) => v + POR_PAGINA)} className="btn-borde px-8">
                  Ver más productos ({filtrados.length - visibles}) <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="tarjeta mx-auto max-w-md p-10 text-center">
            <div className="text-6xl">🧁</div>
            <h3 className="mt-4 text-2xl font-semibold text-nieve-900">No encontramos productos</h3>
            <p className="mt-2 text-nieve-600">Probá con otra búsqueda o quitá algunos filtros.</p>
            <button onClick={limpiar} className="btn-primario mt-6">
              <X className="h-4 w-4" /> Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Interruptor({ activo, cambiar, texto }: { activo: boolean; cambiar: (v: boolean) => void; texto: string }) {
  return (
    <button type="button" role="switch" aria-checked={activo} onClick={() => cambiar(!activo)} className="flex items-center gap-3 text-sm font-semibold text-nieve-800">
      <span className={`relative h-7 w-12 rounded-full transition ${activo ? 'bg-nieve-700' : 'bg-nieve-100'}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${activo ? 'left-6' : 'left-1'}`} />
      </span>
      {texto}
    </button>
  );
}
