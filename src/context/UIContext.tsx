import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

interface UICtx {
  categoria: string;
  setCategoria: (id: string) => void;
  /** Selecciona una categoría y lleva al catálogo */
  irACategoria: (id: string) => void;
  productoAbierto: string | null;
  verProducto: (id: string | null) => void;
  resenaAbierta: boolean;
  setResenaAbierta: (v: boolean) => void;
}

const Ctx = createContext<UICtx | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [categoria, setCategoria] = useState('todas');
  const [productoAbierto, verProducto] = useState<string | null>(null);
  const [resenaAbierta, setResenaAbierta] = useState(false);
  const irACategoria = useCallback((id: string) => {
    setCategoria(id);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  }, []);
  return (
    <Ctx.Provider value={{ categoria, setCategoria, irACategoria, productoAbierto, verProducto, resenaAbierta, setResenaAbierta }}>
      {children}
    </Ctx.Provider>
  );
}

export const useUI = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useUI fuera de UIProvider');
  return c;
};
