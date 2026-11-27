import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { ItemCarrito, Producto } from '../types';
import { useLocalStorage } from '../lib/useLocalStorage';
import { useStore } from './StoreContext';

export interface LineaCarrito {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}

interface CartCtx {
  lineas: LineaCarrito[];
  cantidadTotal: number;
  total: number;
  /** hay productos con precio "a consultar" */
  hayAConsultar: boolean;
  /** todos los productos son a consultar: el total se confirma por WhatsApp */
  soloConsulta: boolean;
  agregar: (id: string, cantidad?: number) => void;
  quitar: (id: string) => void;
  cambiarCantidad: (id: string, delta: number) => void;
  vaciar: () => void;
  abierto: boolean;
  setAbierto: (v: boolean) => void;
  checkoutAbierto: boolean;
  setCheckoutAbierto: (v: boolean) => void;
  /** se incrementa al agregar: dispara la animación del ícono */
  pulso: number;
}

const Ctx = createContext<CartCtx | null>(null);
const MAX = 99;

export function CartProvider({ children }: { children: ReactNode }) {
  const { productoPorId } = useStore();
  const [items, setItems] = useLocalStorage<ItemCarrito[]>('puntonieve:carrito', []);
  const [abierto, setAbierto] = useState(false);
  const [checkoutAbierto, setCheckoutAbierto] = useState(false);
  const [pulso, setPulso] = useState(0);

  const lineas = useMemo(
    () =>
      items.flatMap((i) => {
        const p = productoPorId(i.id);
        // si un producto se eliminó o quedó sin stock en el catálogo, no se muestra
        if (!p || !p.disponible) return [];
        return [{ producto: p, cantidad: i.cantidad, subtotal: (p.precio ?? 0) * i.cantidad }];
      }),
    [items, productoPorId],
  );

  const agregar = useCallback(
    (id: string, cantidad = 1) => {
      setItems((prev) => {
        const ex = prev.find((i) => i.id === id);
        if (ex) return prev.map((i) => (i.id === id ? { ...i, cantidad: Math.min(MAX, i.cantidad + cantidad) } : i));
        return [...prev, { id, cantidad: Math.min(MAX, cantidad) }];
      });
      setPulso((n) => n + 1);
    },
    [setItems],
  );

  const quitar = useCallback((id: string) => setItems((prev) => prev.filter((i) => i.id !== id)), [setItems]);

  const cambiarCantidad = useCallback(
    (id: string, delta: number) =>
      setItems((prev) =>
        prev.flatMap((i) => {
          if (i.id !== id) return [i];
          const n = Math.min(MAX, i.cantidad + delta);
          return n <= 0 ? [] : [{ ...i, cantidad: n }];
        }),
      ),
    [setItems],
  );

  const vaciar = useCallback(() => setItems([]), [setItems]);

  const valor: CartCtx = {
    lineas,
    cantidadTotal: lineas.reduce((a, l) => a + l.cantidad, 0),
    total: lineas.reduce((a, l) => a + l.subtotal, 0),
    hayAConsultar: lineas.some((l) => l.producto.precio == null),
    soloConsulta: lineas.length > 0 && lineas.every((l) => l.producto.precio == null),
    agregar,
    quitar,
    cambiarCantidad,
    vaciar,
    abierto,
    setAbierto,
    checkoutAbierto,
    setCheckoutAbierto,
    pulso,
  };
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart fuera de CartProvider');
  return c;
};
