export type Etiqueta = '' | 'Nuevo' | 'Más vendido' | 'Recomendado' | 'Oferta';

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  /** null = precio a consultar */
  precio: number | null;
  precioAnterior?: number | null;
  categoria: string;
  /** Ruta relativa a /public, ej: "images/productos/torta.webp". Vacío = ilustración provisoria */
  imagen: string;
  imagenes?: string[];
  disponible: boolean;
  destacado: boolean;
  etiqueta: Etiqueta;
  popularidad: number;
}

export interface Categoria {
  id: string;
  nombre: string;
  emoji: string;
}

export interface Promocion {
  id: string;
  activo: boolean;
  titulo: string;
  texto: string;
  boton: string;
  enlace: string;
  emoji: string;
  imagen?: string;
  tema: 'oro' | 'nieve' | 'caramelo' | 'frutilla';
  desde: string | null;
  hasta: string | null;
}

export interface Resena {
  id: string;
  ejemplo?: boolean;
  nombre: string;
  estrellas: number;
  comentario: string;
  fecha: string | null;
  avatar: string | null;
}

export interface SiteConfig {
  negocio: {
    nombre: string;
    subtitulo: string;
    eslogan: string;
    descripcion: string;
    descripcionCorta: string;
    moneda: string;
    anioCopyright: number;
  };
  whatsapp: { numero: string; mensajeConsulta: string };
  redes: { instagram: string; facebook: string; tiktok: string };
  ubicacion: { direccion: string; ciudad: string; mapsUrl: string };
  horarios: { dias: string; horas: string }[];
  pago: {
    transferencia: { titular: string; cbu: string; alias: string; banco: string; cuit: string };
    indicacion: string;
    incluirDatosEnMensaje: boolean;
  };
  entrega: {
    retiro: { habilitado: boolean; instrucciones: string };
    domicilio: { habilitado: boolean; descripcion: string; costo: number | null };
  };
  encargos: { anticipacionMinimaDias: number; tipos: string[]; nota: string };
  pedidosInfo: string[];
}

export interface StoreData {
  config: SiteConfig;
  productos: Producto[];
  categorias: Categoria[];
  promociones: Promocion[];
  resenas: Resena[];
}

export interface ItemCarrito {
  id: string;
  cantidad: number;
}
