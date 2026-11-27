import { Clock, MapPin, ShoppingBag, CreditCard } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Encabezado } from '../components/Encabezado';
import { Reveal } from '../components/Reveal';
import { Facebook, Instagram, TikTok, WhatsApp } from '../components/IconosRedes';
import { linkWhatsApp } from '../lib/whatsapp';
import { urlFacebook, urlInstagram, urlTiktok } from '../lib/redes';

export function Contacto() {
  const { config } = useStore();
  const { redes, ubicacion } = config;
  const botones = [
    { href: linkWhatsApp(config.whatsapp.numero, config.whatsapp.mensajeConsulta), texto: 'WhatsApp', detalle: 'Pedidos y consultas', Icono: WhatsApp, clase: 'bg-[#1FAF5A] text-white' },
    redes.instagram && { href: urlInstagram(redes.instagram), texto: 'Instagram', detalle: redes.instagram.startsWith('http') ? 'Seguinos' : `@${redes.instagram.replace(/^@/, '')}`, Icono: Instagram, clase: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white' },
    redes.facebook && { href: urlFacebook(redes.facebook), texto: 'Facebook', detalle: 'Seguinos', Icono: Facebook, clase: 'bg-[#1877F2] text-white' },
    redes.tiktok && { href: urlTiktok(redes.tiktok), texto: 'TikTok', detalle: 'Mirá nuestros videos', Icono: TikTok, clase: 'bg-nieve-950 text-white' },
  ].filter(Boolean) as { href: string; texto: string; detalle: string; Icono: typeof WhatsApp; clase: string }[];

  const ubicacionTexto = [ubicacion.direccion, ubicacion.ciudad].filter(Boolean).join(', ');

  return (
    <section id="contacto" className="relative bg-crema-100 py-20 md:py-28">
      <div className="contenedor">
        <Encabezado eyebrow="Contacto" titulo="Hablemos" texto="Escribinos para hacer tu pedido, consultar disponibilidad o pedir algo especial." />

        <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="space-y-3 lg:col-span-1">
            {botones.map(({ href, texto, detalle, Icono, clase }) => (
              <a key={texto} href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-card">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${clase} transition group-hover:scale-105`}><Icono className="h-6 w-6" /></span>
                <span>
                  <span className="block font-display text-xl font-semibold text-nieve-900">{texto}</span>
                  <span className="block text-sm text-nieve-500">{detalle}</span>
                </span>
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="tarjeta p-6">
            <h3 className="flex items-center gap-3 text-xl font-semibold text-nieve-900"><span className="grid h-10 w-10 place-items-center rounded-xl bg-oro-100 text-oro-700"><Clock className="h-5 w-5" /></span> Horarios de atención</h3>
            <ul className="mt-5 space-y-3">
              {config.horarios.map((h) => (
                <li key={h.dias} className="flex justify-between gap-4 border-b border-dashed border-nieve-100 pb-3 text-sm last:border-0">
                  <span className="font-semibold text-nieve-800">{h.dias}</span>
                  <span className="text-right text-nieve-600">{h.horas}</span>
                </li>
              ))}
            </ul>
            {ubicacionTexto && (
              <div className="mt-5 flex gap-3 rounded-2xl bg-nieve-50 p-4 text-sm text-nieve-700">
                <MapPin className="h-5 w-5 shrink-0 text-nieve-600" />
                <div>
                  <p>{ubicacionTexto}</p>
                  {ubicacion.mapsUrl && <a href={ubicacion.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-nieve-800 underline decoration-oro-400 underline-offset-4">Ver en el mapa</a>}
                </div>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.16} className="rounded-3xl bg-nieve-800 p-6 text-crema-50 shadow-card">
            <h3 className="flex items-center gap-3 text-xl font-semibold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-oro-300"><ShoppingBag className="h-5 w-5" /></span> Cómo hacer tu pedido</h3>
            <ol className="mt-5 space-y-4 text-sm">
              {['Elegí tus productos y agregalos al carrito.', 'Completá tus datos y la modalidad de entrega.', 'Transferí el total a la cuenta indicada.', 'Enviá el pedido y el comprobante por WhatsApp.'].map((t, n) => (
                <li key={t} className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-oro-400 text-xs font-bold text-nieve-950">{n + 1}</span><span className="text-nieve-50/90">{t}</span></li>
              ))}
            </ol>
            <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-nieve-100/80">
              {config.pedidosInfo.map((t) => <p key={t} className="flex gap-2"><CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-oro-300" /> {t}</p>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
