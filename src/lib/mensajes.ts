import type { SiteConfig } from '../types';
import type { LineaCarrito } from '../context/CartContext';
import { fechaLarga, precio } from './format';

export interface DatosPedido {
  numero: string;
  nombre: string;
  telefono: string;
  entrega: 'retiro' | 'domicilio';
  direccion: string;
  observaciones: string;
}

export function mensajePedido(d: DatosPedido, lineas: LineaCarrito[], total: number, config: SiteConfig, soloConsulta = false) {
  const l: string[] = [];
  l.push(`Hola, ${config.negocio.nombre}. Quiero confirmar mi pedido.`);
  l.push('');
  l.push(`*Pedido N.º:* ${d.numero}`);
  l.push(`*Nombre:* ${d.nombre}`);
  l.push(`*Teléfono:* ${d.telefono}`);
  l.push('');
  l.push('*Pedido:*');
  lineas.forEach(({ producto: p, cantidad, subtotal }) => {
    l.push(
      p.precio == null
        ? `• ${cantidad} x ${p.nombre} (precio a consultar)`
        : `• ${cantidad} x ${p.nombre} — ${precio(p.precio)} c/u = ${precio(subtotal)}`,
    );
  });
  l.push('');
  l.push(soloConsulta ? '*Total:* a confirmar' : `*Total:* ${precio(total)}${lineas.some((x) => x.producto.precio == null) ? ' + productos a consultar' : ''}`);
  l.push(`*Entrega:* ${d.entrega === 'retiro' ? 'Retiro personalmente' : 'Envío a domicilio'}`);
  if (d.entrega === 'domicilio') l.push(`*Dirección:* ${d.direccion}`);
  if (d.observaciones.trim()) l.push(`*Observaciones:* ${d.observaciones.trim()}`);

  const t = config.pago.transferencia;
  if (config.pago.incluirDatosEnMensaje && (t.alias || t.cbu)) {
    l.push('');
    l.push(`Transferencia a: ${[t.titular, t.alias && `Alias ${t.alias}`, t.cbu && `CBU ${t.cbu}`].filter(Boolean).join(' · ')}`);
  }
  l.push('');
  l.push(soloConsulta ? 'Quiero que me confirmen el total para realizar la transferencia.' : 'Ya realicé la transferencia. Adjunto el comprobante para confirmar el pedido.');
  return l.join('\n');
}

export interface DatosEncargo {
  nombre: string;
  whatsapp: string;
  tipo: string;
  producto: string;
  cantidad: string;
  fecha: string;
  hora: string;
  descripcion: string;
  sabores: string;
  decoracion: string;
  observaciones: string;
  tieneFoto: boolean;
}

export function mensajeEncargo(d: DatosEncargo, config: SiteConfig) {
  const [y, m, dd] = d.fecha.split('-').map(Number);
  const l: string[] = [];
  l.push(`Hola, quiero realizar un encargo en ${config.negocio.nombre}.`);
  l.push('');
  l.push(`*Nombre:* ${d.nombre}`);
  l.push(`*WhatsApp:* ${d.whatsapp}`);
  l.push(`*Tipo de pedido:* ${d.tipo}`);
  l.push(`*Producto:* ${d.producto}`);
  l.push(`*Cantidad o tamaño:* ${d.cantidad}`);
  l.push(`*Fecha de entrega:* ${fechaLarga(new Date(y, m - 1, dd))}`);
  if (d.hora) l.push(`*Hora:* ${d.hora} hs (aprox.)`);
  if (d.descripcion.trim()) l.push(`*Detalles:* ${d.descripcion.trim()}`);
  if (d.sabores.trim()) l.push(`*Sabores:* ${d.sabores.trim()}`);
  if (d.decoracion.trim()) l.push(`*Decoración:* ${d.decoracion.trim()}`);
  if (d.observaciones.trim()) l.push(`*Observaciones:* ${d.observaciones.trim()}`);
  if (d.tieneFoto) l.push('*Foto de referencia:* te la envío a continuación en este chat.');
  l.push('');
  l.push('Quiero consultar disponibilidad y confirmar el pedido.');
  return l.join('\n');
}

export function mensajeResena(nombre: string, estrellas: number, comentario: string, config: SiteConfig) {
  return [
    `Hola, ${config.negocio.nombre}. Quiero dejar mi reseña:`,
    '',
    `*Nombre:* ${nombre}`,
    `*Calificación:* ${'★'.repeat(estrellas)}${'☆'.repeat(5 - estrellas)} (${estrellas}/5)`,
    `*Comentario:* ${comentario}`,
  ].join('\n');
}
