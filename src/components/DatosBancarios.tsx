import { useState } from 'react';
import { Check, Copy, Landmark } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { copiarTexto } from '../lib/copiar';

function Fila({ etiqueta, valor, copiable, textoBoton }: { etiqueta: string; valor: string; copiable?: boolean; textoBoton?: string }) {
  const toast = useToast();
  const [ok, setOk] = useState(false);
  const vacio = !valor.trim();
  return (
    <div className="flex items-center justify-between gap-3 border-b border-dashed border-nieve-100 py-3 last:border-0">
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-nieve-400">{etiqueta}</p>
        <p className={`font-semibold [overflow-wrap:anywhere] ${vacio ? 'text-sm italic text-nieve-300' : 'text-nieve-900'}`}>{vacio ? 'Dato pendiente de configuración' : valor}</p>
      </div>
      {copiable && (
        <button
          type="button"
          disabled={vacio}
          onClick={async () => {
            const exito = await copiarTexto(valor);
            if (exito) {
              setOk(true);
              toast(`${etiqueta} copiado`);
              setTimeout(() => setOk(false), 1800);
            } else toast('No se pudo copiar. Copialo manualmente.', 'error');
          }}
          className={`btn shrink-0 px-4 py-2 text-sm ${ok ? 'bg-oro-400 text-nieve-950' : 'bg-nieve-50 text-nieve-800 hover:bg-nieve-100'}`}
        >
          {ok ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {ok ? '¡Copiado!' : textoBoton}
        </button>
      )}
    </div>
  );
}

export function DatosBancarios() {
  const { config } = useStore();
  const t = config.pago.transferencia;
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-card">
      <div className="flex items-center gap-3 bg-nieve-800 px-5 py-4 text-crema-50">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Landmark className="h-5 w-5 text-oro-300" /></span>
        <div>
          <p className="font-display text-lg font-semibold">Transferencia bancaria</p>
          {t.banco && <p className="text-sm text-nieve-100/80">{t.banco}</p>}
        </div>
      </div>
      <div className="px-5 py-1">
        <Fila etiqueta="Titular" valor={t.titular} copiable textoBoton="Copiar titular" />
        <Fila etiqueta="CBU / CVU" valor={t.cbu} copiable textoBoton="Copiar CBU" />
        <Fila etiqueta="Alias" valor={t.alias} copiable textoBoton="Copiar alias" />
        {!t.banco && <Fila etiqueta="Banco o billetera" valor={t.banco} />}
        {t.cuit !== undefined && t.cuit !== null && <Fila etiqueta="CUIT / CUIL" valor={t.cuit} />}
      </div>
    </div>
  );
}
