import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useUI } from '../context/UIContext';
import { Encabezado } from '../components/Encabezado';
import { Reveal } from '../components/Reveal';

const TONOS = [
  'bg-nieve-50 hover:bg-nieve-100',
  'bg-oro-50 hover:bg-oro-100',
  'bg-frutilla-50 hover:bg-frutilla-100',
  'bg-crema-100 hover:bg-crema-200',
];

export function Categorias() {
  const { categorias, productos } = useStore();
  const { irACategoria } = useUI();
  const destacados = productos.filter((p) => p.destacado).length;
  const lista = [
    ...categorias.map((c) => ({ ...c, n: productos.filter((p) => p.categoria === c.id).length })),
    { id: 'destacados', nombre: 'Productos destacados', emoji: '⭐', n: destacados },
  ];

  return (
    <section id="categorias" className="bg-white py-20 md:py-28">
      <div className="contenedor">
        <Encabezado eyebrow="Categorías" titulo="¿Qué se te antoja hoy?" texto="Dulce, salado o algo especial para compartir. Elegí una categoría y te llevamos directo." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-5">
          {lista.map((c, i) => (
            <Reveal key={c.id} delay={(i % 5) * 0.05}>
              <button
                onClick={() => irACategoria(c.id)}
                className={`group relative flex h-full w-full flex-col items-start overflow-hidden rounded-3xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card md:p-6 ${TONOS[i % TONOS.length]}`}
              >
                <span className="text-4xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 md:text-5xl" aria-hidden>
                  {c.emoji}
                </span>
                <span className="mt-4 font-display text-lg font-semibold leading-tight text-nieve-900 md:text-xl">{c.nombre}</span>
                <span className="mt-1 text-sm text-nieve-500">
                  {c.n > 0 ? `${c.n} ${c.n === 1 ? 'producto' : 'productos'}` : 'Próximamente'}
                </span>
                <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 text-nieve-400 opacity-0 transition group-hover:opacity-100" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
