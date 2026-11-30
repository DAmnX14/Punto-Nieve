import { CreditCard, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useUI } from '../context/UIContext';
import { Logo } from '../components/Logo';
import { Facebook, GitHub, Instagram, TikTok, WhatsApp } from '../components/IconosRedes';
import { linkWhatsApp } from '../lib/whatsapp';
import { urlFacebook, urlInstagram, urlTiktok } from '../lib/redes';
import { ENLACES } from './Navbar';

export function Footer() {
  const { config, categorias, productos } = useStore();
  const { irACategoria } = useUI();
  const { redes } = config;
  const conProductos = categorias.filter((c) => productos.some((p) => p.categoria === c.id));
  const sociales = [
    { href: linkWhatsApp(config.whatsapp.numero, config.whatsapp.mensajeConsulta), I: WhatsApp, n: 'WhatsApp' },
    redes.instagram && { href: urlInstagram(redes.instagram), I: Instagram, n: 'Instagram' },
    redes.facebook && { href: urlFacebook(redes.facebook), I: Facebook, n: 'Facebook' },
    redes.tiktok && { href: urlTiktok(redes.tiktok), I: TikTok, n: 'TikTok' },
  ].filter(Boolean) as { href: string; I: typeof WhatsApp; n: string }[];

  return (
    <footer className="relative overflow-hidden bg-nieve-950 pb-24 pt-10 text-nieve-100 md:pb-10 md:pt-14">
      <div className="fondo-puntos pointer-events-none absolute inset-0 opacity-10" />
      <div className="contenedor relative">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variante="oscuro" className="h-20 w-20 ring-4 ring-oro-400/30 md:h-28 md:w-28" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-nieve-100/75">{config.negocio.descripcionCorta}</p>
            <div className="mt-5 flex gap-2">
              {sociales.map(({ href, I, n }) => (
                <a key={n} href={href} target="_blank" rel="noopener noreferrer" aria-label={n} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-crema-50 transition hover:-translate-y-0.5 hover:bg-oro-400 hover:text-nieve-950">
                  <I className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <h3 className="font-display text-lg font-semibold text-oro-300">Navegación</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {ENLACES.map((l) => <li key={l.href}><a href={l.href} className="text-nieve-100/75 transition hover:text-crema-50">{l.texto}</a></li>)}
            </ul>
          </div>

          <div className="hidden md:block">
            <h3 className="font-display text-lg font-semibold text-oro-300">Categorías</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {conProductos.map((c) => (
                <li key={c.id}><button onClick={() => irACategoria(c.id)} className="text-nieve-100/75 transition hover:text-crema-50">{c.emoji} {c.nombre}</button></li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 text-sm">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-oro-300"><CreditCard className="h-5 w-5" /> Pagos</h3>
              <p className="mt-2 text-nieve-100/75">Transferencia bancaria. Enviá el comprobante por WhatsApp para confirmar tu pedido.</p>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-oro-300"><Truck className="h-5 w-5" /> Entregas</h3>
              <p className="mt-2 text-nieve-100/75">
                {[config.entrega.retiro.habilitado && 'Retiro personalmente', config.entrega.domicilio.habilitado && 'envío a domicilio (a coordinar)'].filter(Boolean).join(' o ')}.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-xs text-nieve-100/60 md:flex-row md:pr-24 md:text-left">
          <p>© {config.negocio.anioCopyright} {config.negocio.nombre} – {config.negocio.subtitulo}. Todos los derechos reservados.</p>
          <a
            href="https://github.com/DAmnX14"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-crema-50"
          >
            <GitHub className="h-4 w-4" />
            <span>
              Desarrollado por <span className="text-oro-300">®</span> <strong className="font-semibold text-crema-50">Damián Tejerina</strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
