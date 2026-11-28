import { Clock, MapPin } from 'lucide-react';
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
    <section id="contacto" className="relative bg-crema-100 py-12 md:py-20">
      <div className="contenedor">
        <Encabezado eyebrow="Contacto" titulo="Hablemos" texto="Escribinos para pedidos, consultas o algo especial." />

        <Reveal className="tarjeta mx-auto grid max-w-5xl gap-6 p-5 sm:p-8 md:grid-cols-[1fr_1fr] md:gap-10">
          <div className="space-y-3">
            {botones.map(({ href, texto, detalle, Icono, clase }) => (
              <a key={texto} href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl bg-crema-50 p-3 transition hover:-translate-y-0.5 hover:shadow-card">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${clase}`}><Icono className="h-6 w-6" /></span>
                <span>
                  <span className="block font-display text-lg font-semibold text-nieve-900">{texto}</span>
                  <span className="block text-sm text-nieve-500">{detalle}</span>
                </span>
              </a>
            ))}
            {ubicacionTexto && (
              <div className="flex gap-3 rounded-2xl bg-nieve-50 p-3 text-sm text-nieve-700">
                <MapPin className="h-5 w-5 shrink-0 text-nieve-600" />
                <div>
                  <p>{ubicacionTexto}</p>
                  {ubicacion.mapsUrl && <a href={ubicacion.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-nieve-800 underline decoration-oro-400 underline-offset-4">Ver en el mapa</a>}
                </div>
              </div>
            )}
          </div>
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-nieve-900"><Clock className="h-5 w-5 text-oro-600" /> Horarios de atención</h3>
            <ul className="mt-3 space-y-2">
              {config.horarios.map((h) => (
                <li key={h.dias} className="flex justify-between gap-4 border-b border-dashed border-nieve-100 pb-2 text-sm last:border-0">
                  <span className="font-semibold text-nieve-800">{h.dias}</span>
                  <span className="text-right text-nieve-600">{h.horas}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
