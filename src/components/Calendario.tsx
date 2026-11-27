import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { isoLocal } from '../lib/format';

const DIAS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

/** Calendario propio: bloquea fechas anteriores a `minimo`. Valor en formato YYYY-MM-DD. */
export function Calendario({ valor, onChange, minimo, error }: { valor: string; onChange: (iso: string) => void; minimo: Date; error?: boolean }) {
  const inicial = valor ? new Date(valor + 'T00:00') : minimo;
  const [mes, setMes] = useState(new Date(inicial.getFullYear(), inicial.getMonth(), 1));
  const minIso = isoLocal(minimo);
  const hoyIso = isoLocal(new Date());

  const celdas = useMemo(() => {
    const offset = (mes.getDay() + 6) % 7; // semana empieza el lunes
    const diasMes = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: diasMes }, (_, i) => new Date(mes.getFullYear(), mes.getMonth(), i + 1))];
  }, [mes]);

  const puedeRetroceder = mes > new Date(minimo.getFullYear(), minimo.getMonth(), 1);
  const t = mes.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' });
  const titulo = t.charAt(0).toUpperCase() + t.slice(1);

  return (
    <div
      data-campo="fecha"
      tabIndex={-1}
      className={`rounded-3xl border-2 bg-white p-4 outline-none ${error ? 'border-frutilla-400' : 'border-nieve-100'}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() - 1, 1))}
          disabled={!puedeRetroceder}
          className="grid h-10 w-10 place-items-center rounded-full text-nieve-700 transition hover:bg-nieve-50 disabled:opacity-25"
          aria-label="Mes anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="font-display text-lg font-semibold text-nieve-900" aria-live="polite">{titulo}</span>
        <button
          type="button"
          onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() + 1, 1))}
          className="grid h-10 w-10 place-items-center rounded-full text-nieve-700 transition hover:bg-nieve-50"
          aria-label="Mes siguiente"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {DIAS.map((d) => (
          <span key={d} className="pb-1 text-xs font-bold uppercase tracking-wide text-nieve-400">{d}</span>
        ))}
        {celdas.map((d, i) => {
          if (!d) return <span key={`v${i}`} />;
          const iso = isoLocal(d);
          const deshabilitado = iso < minIso;
          const sel = iso === valor;
          return (
            <button
              type="button"
              key={iso}
              disabled={deshabilitado}
              onClick={() => onChange(iso)}
              aria-pressed={sel}
              aria-label={d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}
              className={`relative aspect-square rounded-xl text-sm font-semibold transition sm:rounded-2xl ${
                sel
                  ? 'scale-105 bg-nieve-800 text-crema-50 shadow-suave'
                  : deshabilitado
                    ? 'cursor-not-allowed text-nieve-200 line-through decoration-nieve-200/60'
                    : 'text-nieve-800 hover:bg-oro-100'
              }`}
            >
              {d.getDate()}
              {iso === hoyIso && !sel && <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-oro-500" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
