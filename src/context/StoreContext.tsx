import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Categoria, Producto, StoreData } from '../types';
import { cargarDatos } from '../lib/api';

interface StoreCtx extends StoreData {
  productoPorId: (id: string) => Producto | undefined;
  categoriaPorId: (id: string) => Categoria | undefined;
}

const Ctx = createContext<StoreCtx | null>(null);

export function StoreProvider({ children, fallback, error }: { children: ReactNode; fallback: ReactNode; error: (e: string) => ReactNode }) {
  const [datos, setDatos] = useState<StoreData | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    cargarDatos().then(setDatos).catch((e: Error) => setErr(e.message));
  }, []);

  const valor = useMemo<StoreCtx | null>(() => {
    if (!datos) return null;
    const pm = new Map(datos.productos.map((p) => [p.id, p]));
    const cm = new Map(datos.categorias.map((c) => [c.id, c]));
    return { ...datos, productoPorId: (id) => pm.get(id), categoriaPorId: (id) => cm.get(id) };
  }, [datos]);

  if (err) return <>{error(err)}</>;
  if (!valor) return <>{fallback}</>;
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore fuera de StoreProvider');
  return c;
};
