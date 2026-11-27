import type { Categoria, Producto, Promocion, Resena, SiteConfig, StoreData } from '../types';
import { asset } from './format';

/**
 * Capa de datos centralizada.
 * Hoy lee archivos JSON de /public/data (editables sin tocar el código ni recompilar).
 * Para un panel administrativo real, reemplazar estas funciones por llamadas a una API.
 */
const leer = async <T,>(archivo: string): Promise<T> => {
  const r = await fetch(asset(`data/${archivo}`), { cache: 'no-cache' });
  if (!r.ok) throw new Error(`No se pudo cargar ${archivo}`);
  return r.json() as Promise<T>;
};

export async function cargarDatos(): Promise<StoreData> {
  const [config, productos, categorias, promociones, resenas] = await Promise.all([
    leer<SiteConfig>('config.json'),
    leer<Producto[]>('productos.json'),
    leer<Categoria[]>('categorias.json'),
    leer<Promocion[]>('promociones.json'),
    leer<Resena[]>('resenas.json'),
  ]);
  return { config, productos, categorias, promociones, resenas };
}
