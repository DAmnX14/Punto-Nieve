import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck2, Cake, ImagePlus, MessageCircle, PartyPopper, Sandwich, Sparkles, X, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { Encabezado } from '../components/Encabezado';
import { Input, Select, Textarea } from '../components/Campo';
import { Calendario } from '../components/Calendario';
import { Reveal } from '../components/Reveal';
import { fechaLarga, hoy, isoLocal } from '../lib/format';
import { abrirWhatsApp } from '../lib/whatsapp';
import { mensajeEncargo, type DatosEncargo } from '../lib/mensajes';
import { enfocarPrimerError, requerido, telefonoValido, type Errores } from '../lib/validacion';

type Campo = 'nombre' | 'whatsapp' | 'tipo' | 'producto' | 'cantidad' | 'fecha' | 'descripcion';

const VACIO: Omit<DatosEncargo, 'tieneFoto'> = {
  nombre: '', whatsapp: '', tipo: '', producto: '', cantidad: '', fecha: '', hora: '', descripcion: '', sabores: '', decoracion: '', observaciones: '',
};

export function Encargos() {
  const { config } = useStore();
  const toast = useToast();
  const [d, setD] = useState(VACIO);
  const [foto, setFoto] = useState<string | null>(null);
  const [errores, setErrores] = useState<Errores<Campo>>({});
  const [enviado, setEnviado] = useState(false);

  const minimo = useMemo(() => {
    const f = hoy();
    f.setDate(f.getDate() + Math.max(0, config.encargos.anticipacionMinimaDias));
    return f;
  }, [config.encargos.anticipacionMinimaDias]);

  useEffect(() => () => { if (foto) URL.revokeObjectURL(foto); }, [foto]);

  const set = <K extends keyof typeof VACIO>(k: K, v: string) => {
    setD((p) => ({ ...p, [k]: v }));
    if (errores[k as Campo]) setErrores((e) => ({ ...e, [k]: undefined }));
  };

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Errores<Campo> = {
      nombre: requerido(d.nombre, 'Ingresá tu nombre y apellido'),
      whatsapp: !d.whatsapp.trim() ? 'Ingresá tu WhatsApp' : !telefonoValido(d.whatsapp) ? 'El número parece incompleto' : undefined,
      tipo: requerido(d.tipo, 'Elegí el tipo de encargo'),
      producto: requerido(d.producto, 'Contanos qué producto querés'),
      cantidad: requerido(d.cantidad, 'Indicá la cantidad o el tamaño'),
      fecha: !d.fecha ? 'Elegí la fecha en el calendario' : d.fecha < isoLocal(minimo) ? 'La fecha no puede ser anterior a hoy' : undefined,
      descripcion: requerido(d.descripcion, 'Describí brevemente tu pedido'),
    };
    setErrores(e);
    if (Object.values(e).some(Boolean)) {
      enfocarPrimerError(e, '#encargos');
      toast('Revisá los campos marcados', 'error');
      return;
    }
    abrirWhatsApp(config.whatsapp.numero, mensajeEncargo({ ...d, tieneFoto: !!foto }, config));
    setEnviado(true);
  };

  const fechaSel = d.fecha ? (() => { const [y, m, dd] = d.fecha.split('-').map(Number); return new Date(y, m - 1, dd); })() : null;

  return (
    <section id="encargos" className="relative overflow-hidden bg-gradient-to-b from-oro-50 to-crema-50 py-20 md:py-28">
      <div className="fondo-puntos pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full opacity-50" />
      <div className="contenedor relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Encabezado align="left" eyebrow="Pedidos programados" titulo={<>Hacé tu <em className="text-oro-500">encargo</em></>} texto="Tortas de cumpleaños, bandejas para eventos o algo totalmente personalizado. Elegí la fecha y lo preparamos para vos." />
          <Reveal className="grid grid-cols-2 gap-3">
            {[
              { i: Cake, t: 'Tortas de cumpleaños' },
              { i: PartyPopper, t: 'Eventos y celebraciones' },
              { i: Sandwich, t: 'Bandejas dulces y saladas' },
              { i: Sparkles, t: 'Productos personalizados' },
            ].map(({ i: I, t }) => (
              <div key={t} className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-oro-100 text-oro-700"><I className="h-5 w-5" /></span>
                <span className="text-sm font-semibold leading-tight text-nieve-800">{t}</span>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="mt-5 flex gap-3 rounded-2xl border border-oro-200 bg-white/60 p-4 text-sm text-nieve-700">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-oro-600" />
            <p>{config.encargos.nota}</p>
          </Reveal>
        </div>

        <Reveal>
          <form onSubmit={enviar} noValidate className="tarjeta space-y-5 p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input nombre="nombre" etiqueta="Nombre y apellido" autoComplete="name" value={d.nombre} error={errores.nombre} onChange={(e) => set('nombre', e.target.value)} />
              <Input nombre="whatsapp" etiqueta="WhatsApp" type="tel" inputMode="tel" autoComplete="tel" value={d.whatsapp} error={errores.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} placeholder="Ej: 351 123 4567" />
              <Select nombre="tipo" etiqueta="Tipo de encargo" value={d.tipo} error={errores.tipo} onChange={(e) => set('tipo', e.target.value)}>
                <option value="">Elegí una opción</option>
                {config.encargos.tipos.map((t) => <option key={t}>{t}</option>)}
              </Select>
              <Input nombre="producto" etiqueta="Producto que deseás" value={d.producto} error={errores.producto} onChange={(e) => set('producto', e.target.value)} placeholder="Ej: torta de chocolate" />
              <Input nombre="cantidad" etiqueta="Cantidad o tamaño" value={d.cantidad} error={errores.cantidad} onChange={(e) => set('cantidad', e.target.value)} placeholder="Ej: para 20 personas / 2 kg" />
              <Input nombre="hora" etiqueta="Hora aproximada" type="time" opcional value={d.hora} onChange={(e) => set('hora', e.target.value)} />
            </div>

            <div>
              <p className="etiqueta-campo">Fecha del evento o entrega <span className="text-frutilla-500">*</span></p>
              <div className="grid gap-4 md:grid-cols-[1fr_12rem] md:items-start">
                <Calendario valor={d.fecha} onChange={(v) => set('fecha', v)} minimo={minimo} error={!!errores.fecha} />
                <div className={`flex items-center gap-3 rounded-3xl p-4 md:flex-col md:items-start ${fechaSel ? 'bg-nieve-800 text-crema-50' : 'bg-nieve-50 text-nieve-500'}`}>
                  <CalendarCheck2 className={`h-8 w-8 shrink-0 ${fechaSel ? 'text-oro-300' : ''}`} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-70">Fecha elegida</p>
                    <AnimatePresence mode="wait">
                      <motion.p key={d.fecha} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display text-lg font-semibold leading-snug">
                        {fechaSel ? fechaLarga(fechaSel) : 'Sin seleccionar'}
                      </motion.p>
                    </AnimatePresence>
                    {d.hora && fechaSel && <p className="text-sm opacity-80">a las {d.hora} hs</p>}
                  </div>
                </div>
              </div>
              {errores.fecha && <p className="mt-1.5 text-sm font-medium text-frutilla-600">{errores.fecha}</p>}
            </div>

            <Textarea nombre="descripcion" etiqueta="Descripción del pedido" value={d.descripcion} error={errores.descripcion} onChange={(e) => set('descripcion', e.target.value)} placeholder="Contanos la idea: ocasión, cantidad de personas, estilo…" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Input nombre="sabores" etiqueta="Sabores" opcional value={d.sabores} onChange={(e) => set('sabores', e.target.value)} placeholder="Ej: chocolate y dulce de leche" />
              <Input nombre="decoracion" etiqueta="Decoración personalizada" opcional value={d.decoracion} onChange={(e) => set('decoracion', e.target.value)} placeholder="Ej: temática, colores, nombre" />
            </div>
            <Textarea nombre="observaciones" etiqueta="Observaciones" opcional rows={2} value={d.observaciones} onChange={(e) => set('observaciones', e.target.value)} />

            <div>
              <p className="etiqueta-campo">Foto de referencia <span className="font-normal text-nieve-400">(opcional)</span></p>
              {foto ? (
                <div className="flex items-center gap-4 rounded-2xl bg-nieve-50 p-3">
                  <img src={foto} alt="Foto de referencia" className="h-20 w-20 rounded-xl object-cover" />
                  <p className="flex-1 text-sm text-nieve-700">Cuando se abra WhatsApp, <strong>adjuntá esta foto en el chat</strong>: no se envía automáticamente.</p>
                  <button type="button" onClick={() => setFoto(null)} className="grid h-10 w-10 place-items-center rounded-full bg-white text-nieve-600 hover:text-frutilla-600" aria-label="Quitar foto">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-nieve-200 bg-white p-4 text-sm text-nieve-600 transition hover:border-nieve-400 hover:bg-nieve-50">
                  <ImagePlus className="h-6 w-6 text-nieve-500" />
                  <span><strong className="text-nieve-800">Elegir una imagen</strong> para tener de referencia. La vas a adjuntar en el chat de WhatsApp.</span>
                  <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setFoto(URL.createObjectURL(f)); }} />
                </label>
              )}
            </div>

            <button type="submit" className="btn-whatsapp w-full py-4 text-base">
              <MessageCircle className="h-5 w-5" /> Solicitar encargo por WhatsApp
            </button>
            <AnimatePresence>
              {enviado && (
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-nieve-50 p-4 text-center text-sm text-nieve-700">
                  ¡Listo! Enviá el mensaje en WhatsApp{foto ? ' y adjuntá la foto de referencia' : ''}. Tu encargo queda confirmado cuando te respondamos.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
