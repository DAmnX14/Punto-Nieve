import type { Categoria, Producto, Promocion, Resena, SiteConfig, StoreData } from '../types';
import { asset } from './format';

/**
 * Capa de datos centralizada.
 * Lee los JSON de /public/data, que se editan desde el panel /admin (Decap CMS) o a mano.
 * Los datos se normalizan acá para tolerar campos vacíos que deja el panel.
 */
const leer = async <T,>(archivo: string): Promise<T> => {
  const r = await fetch(asset(`data/${archivo}`), { cache: 'no-cache' });
  if (!r.ok) throw new Error(`No se pudo cargar ${archivo}`);
  return r.json() as Promise<T>;
};

/** Acepta tanto un array suelto como { clave: [...] } (formato del panel). */
const lista = <T,>(d: unknown, clave: string): T[] =>
  Array.isArray(d) ? (d as T[]) : ((d as Record<string, T[]> | null)?.[clave] ?? []);

const vacio = (v: unknown) => v === undefined || v === null || v === '';
const numero = (v: unknown): number | null => (vacio(v) || Number.isNaN(Number(v)) ? null : Number(v));
const texto = (v: unknown) => (vacio(v) ? '' : String(v));
const fecha = (v: unknown) => (vacio(v) ? null : String(v).slice(0, 10));

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'producto';

function normalizarProductos(raw: Partial<Producto>[]): Producto[] {
  const usados = new Set<string>();
  return raw
    .filter((p) => !vacio(p.nombre))
    .map((p, i) => {
      let id = texto(p.id) || slug(String(p.nombre));
      while (usados.has(id)) id = `${id}-${i}`;
      usados.add(id);
      return {
        id,
        nombre: String(p.nombre),
        descripcion: texto(p.descripcion),
        precio: numero(p.precio),
        precioAnterior: numero(p.precioAnterior),
        categoria: texto(p.categoria),
        imagen: texto(p.imagen),
        imagenes: (p.imagenes ?? []).map((x: unknown) => (typeof x === 'string' ? x : texto((x as { imagen?: string })?.imagen))).filter(Boolean),
        disponible: p.disponible !== false,
        destacado: p.destacado === true,
        etiqueta: (texto(p.etiqueta) as Producto['etiqueta']) || '',
        popularidad: numero(p.popularidad) ?? 50,
      };
    });
}

export async function cargarDatos(): Promise<StoreData> {
  const [config, productos, categorias, promociones, resenas] = await Promise.all([
    leer<SiteConfig>('config.json'),
    leer<unknown>('productos.json'),
    leer<unknown>('categorias.json'),
    leer<unknown>('promociones.json'),
    leer<unknown>('resenas.json'),
  ]);
  const costo = config.entrega?.domicilio?.costo;
  config.entrega.domicilio.costo = numero(costo);
  config.encargos.anticipacionMinimaDias = numero(config.encargos.anticipacionMinimaDias) ?? 0;
  if (config.pago.transferencia.cuit === undefined) config.pago.transferencia.cuit = '';
  return {
    config,
    productos: normalizarProductos(lista<Partial<Producto>>(productos, 'productos')),
    categorias: lista<Categoria>(categorias, 'categorias').filter((c) => c.id && c.nombre),
    promociones: lista<Promocion>(promociones, 'promociones').map((p) => ({
      ...p,
      id: p.id || slug(p.titulo || 'promo'),
      desde: fecha(p.desde),
      hasta: fecha(p.hasta),
      enlace: p.enlace || '#catalogo',
      tema: p.tema || 'oro',
    })),
    resenas: lista<Resena>(resenas, 'resenas').filter((r) => r.nombre && r.comentario).map((r, i) => ({
      ...r,
      id: r.id || `resena-${i}`,
      estrellas: Math.min(5, Math.max(1, numero(r.estrellas) ?? 5)),
      fecha: fecha(r.fecha),
      avatar: r.avatar || null,
    })),
  };
}
