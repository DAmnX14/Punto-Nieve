import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bike, CheckCircle2, MessageCircle, Store, Info, Paperclip } from 'lucide-react';
import { Modal } from '../components/Modal';
import { Input, Textarea } from '../components/Campo';
import { DatosBancarios } from '../components/DatosBancarios';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { generarNumeroPedido, precio } from '../lib/format';
import { abrirWhatsApp } from '../lib/whatsapp';
import { mensajePedido, type DatosPedido } from '../lib/mensajes';
import { enfocarPrimerError, requerido, telefonoValido, type Errores } from '../lib/validacion';
import { useLocalStorage } from '../lib/useLocalStorage';

type Paso = 1 | 2 | 3;
type Campo = 'nombre' | 'telefono' | 'direccion' | 'pagado';

export function Checkout() {
  const { config } = useStore();
  const { lineas, total, hayAConsultar, soloConsulta, checkoutAbierto, setCheckoutAbierto, setAbierto, vaciar } = useCart();
  const { retiro, domicilio } = config.entrega;
  const [cliente, setCliente] = useLocalStorage('puntonieve:cliente', { nombre: '', telefono: '', direccion: '' });
  const [paso, setPaso] = useState<Paso>(1);
  const [entrega, setEntrega] = useState<DatosPedido['entrega']>(retiro.habilitado ? 'retiro' : 'domicilio');
  const [observaciones, setObservaciones] = useState('');
  const [pagado, setPagado] = useState(false);
  const [numero, setNumero] = useState('');
  const [errores, setErrores] = useState<Errores<Campo>>({});

  useEffect(() => {
    if (checkoutAbierto) {
      setPaso(1);
      setPagado(false);
      setErrores({});
      setNumero(generarNumeroPedido());
    }
  }, [checkoutAbierto]);

  // si se vacía el carrito con el checkout abierto (y no terminó), se cierra
  useEffect(() => {
    if (checkoutAbierto && lineas.length === 0 && paso !== 3) setCheckoutAbierto(false);
  }, [checkoutAbierto, lineas.length, paso, setCheckoutAbierto]);

  const cerrar = () => setCheckoutAbierto(false);

  const validarDatos = () => {
    const e: Errores<Campo> = {
      nombre: requerido(cliente.nombre, 'Ingresá tu nombre y apellido'),
      telefono: !cliente.telefono.trim() ? 'Ingresá tu número de teléfono' : !telefonoValido(cliente.telefono) ? 'El número parece incompleto' : undefined,
      direccion: entrega === 'domicilio' ? requerido(cliente.direccion, 'Ingresá la dirección de entrega') : undefined,
    };
    setErrores(e);
    enfocarPrimerError(e, '[role=dialog]');
    return !Object.values(e).some(Boolean);
  };

  const datos: DatosPedido = { numero, nombre: cliente.nombre.trim(), telefono: cliente.telefono.trim(), entrega, direccion: cliente.direccion.trim(), observaciones };

  const enviar = () => {
    if (!pagado && !soloConsulta) {
      setErrores({ pagado: 'Confirmá que realizaste la transferencia para continuar' });
      enfocarPrimerError({ pagado: 'x' }, '[role=dialog]');
      return;
    }
    abrirWhatsApp(config.whatsapp.numero, mensajePedido(datos, lineas, total, config, soloConsulta));
    setPaso(3);
  };

  const resumen = (
    <div className="rounded-3xl bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-bold text-nieve-800">Tu pedido</p>
        <span className="rounded-full bg-oro-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-oro-700">{numero}</span>
      </div>
      <ul className="space-y-1.5 text-sm">
        {lineas.map(({ producto: p, cantidad, subtotal }) => (
          <li key={p.id} className="flex justify-between gap-3">
            <span className="text-nieve-700"><strong className="text-nieve-900">{cantidad} ×</strong> {p.nombre}</span>
            <span className="shrink-0 font-semibold">{p.precio == null ? 'A consultar' : precio(subtotal)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-end justify-between border-t border-dashed border-nieve-100 pt-3">
        <span className="font-semibold text-nieve-700">Total</span>
        <span className="font-display text-2xl font-bold text-nieve-900">{soloConsulta ? 'A confirmar' : precio(total)}</span>
      </div>
      {hayAConsultar && <p className="mt-1 text-xs text-oro-700">{soloConsulta ? 'Te confirmamos el total por WhatsApp.' : 'Incluye productos con precio a confirmar por WhatsApp.'}</p>}
      {entrega === 'domicilio' && domicilio.costo == null && <p className="mt-1 text-xs text-nieve-500">El costo de envío se coordina por WhatsApp.</p>}
      {entrega === 'domicilio' && domicilio.costo != null && <p className="mt-1 text-xs text-nieve-500">Envío: {precio(domicilio.costo)} (no incluido en el total).</p>}
    </div>
  );

  const titulos = ['Tus datos', 'Pago', '¡Pedido enviado!'];

  return (
    <Modal
      abierto={checkoutAbierto}
      cerrar={cerrar}
      ancho="max-w-3xl"
      titulo={
        <div>
          <span>{titulos[paso - 1]}</span>
          {paso < 3 && (
            <div className="mt-2 flex items-center gap-2" aria-label={`Paso ${paso} de 2`}>
              {[1, 2].map((n) => (
                <span key={n} className={`h-1.5 rounded-full transition-all ${n <= paso ? 'w-10 bg-nieve-700' : 'w-6 bg-nieve-100'}`} />
              ))}
              <span className="ml-1 font-sans text-xs font-semibold text-nieve-400">Paso {paso} de 2</span>
            </div>
          )}
        </div>
      }
      pie={
        paso === 1 ? (
          <div className="flex gap-3 pb-1">
            <button onClick={() => { cerrar(); setAbierto(true); }} className="btn-borde"><ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Carrito</span></button>
            <button onClick={() => validarDatos() && setPaso(2)} className="btn-primario flex-1 py-4">Continuar al pago <ArrowRight className="h-4 w-4" /></button>
          </div>
        ) : paso === 2 ? (
          <div className="flex gap-3 pb-1">
            <button onClick={() => setPaso(1)} className="btn-borde px-4" aria-label="Volver"><ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Volver</span></button>
            <button onClick={enviar} className="btn-whatsapp flex-1 py-3.5 text-[0.88rem] leading-tight sm:py-4 sm:text-base">
              <MessageCircle className="h-5 w-5 shrink-0" /> {soloConsulta ? 'Enviar pedido por WhatsApp' : 'Enviar pedido y comprobante por WhatsApp'}
            </button>
          </div>
        ) : undefined
      }
    >
      <AnimatePresence mode="wait">
        <motion.div key={paso} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
          {paso === 1 && (
            <div className="grid gap-6 md:grid-cols-[1fr_17rem]">
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); if (validarDatos()) setPaso(2); }} noValidate>
                <Input nombre="nombre" etiqueta="Nombre y apellido" autoComplete="name" value={cliente.nombre} error={errores.nombre} onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })} placeholder="Ej: Sofía Pérez" />
                <Input nombre="telefono" etiqueta="Número de teléfono" type="tel" inputMode="tel" autoComplete="tel" value={cliente.telefono} error={errores.telefono} onChange={(e) => setCliente({ ...cliente, telefono: e.target.value })} placeholder="Ej: 351 123 4567" />

                <fieldset>
                  <legend className="etiqueta-campo">Modalidad de entrega <span className="text-frutilla-500">*</span></legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {retiro.habilitado && (
                      <OpcionEntrega activo={entrega === 'retiro'} onClick={() => setEntrega('retiro')} icono={<Store className="h-5 w-5" />} titulo="Retiro personalmente" texto="Sin costo de envío" />
                    )}
                    {domicilio.habilitado && (
                      <OpcionEntrega activo={entrega === 'domicilio'} onClick={() => setEntrega('domicilio')} icono={<Bike className="h-5 w-5" />} titulo="Envío a domicilio" texto={domicilio.costo != null ? `Costo: ${precio(domicilio.costo)}` : 'Costo a coordinar'} />
                    )}
                  </div>
                </fieldset>

                <AnimatePresence mode="wait" initial={false}>
                  {entrega === 'domicilio' ? (
                    <motion.div key="dom" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-2 overflow-hidden">
                      <Input nombre="direccion" etiqueta="Dirección de entrega" autoComplete="street-address" value={cliente.direccion} error={errores.direccion} onChange={(e) => setCliente({ ...cliente, direccion: e.target.value })} placeholder="Calle, número, barrio, piso/depto" />
                      <p className="flex gap-2 text-sm text-nieve-500"><Info className="mt-0.5 h-4 w-4 shrink-0" /> {domicilio.descripcion}</p>
                    </motion.div>
                  ) : (
                    <motion.p key="ret" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-2 rounded-2xl bg-nieve-50 p-4 text-sm text-nieve-700">
                      <Info className="mt-0.5 h-4 w-4 shrink-0" /> {retiro.instrucciones}
                    </motion.p>
                  )}
                </AnimatePresence>

                <Textarea nombre="observaciones" etiqueta="Observaciones" opcional value={observaciones} onChange={(e) => setObservaciones(e.target.value)} placeholder="Gustos, horario preferido, aclaraciones…" />
                <button type="submit" className="hidden" />
              </form>
              <div className="md:sticky md:top-0 md:self-start">{resumen}</div>
            </div>
          )}

          {paso === 2 && (
            <div className="grid gap-6 md:grid-cols-[1fr_17rem]">
              <div className="space-y-5">
                {soloConsulta ? (
                  <p className="text-nieve-700">
                    Los precios de tu pedido <strong>se confirman por WhatsApp</strong>. Cuando te pasemos el total, transferilo a esta cuenta y envianos el comprobante en el mismo chat:
                  </p>
                ) : (
                <p className="text-nieve-700">
                  Transferí <strong className="font-display text-xl text-nieve-900">{precio(total)}</strong> a la siguiente cuenta
                  {entrega === 'domicilio' && domicilio.costo == null && ' (el envío se coordina aparte)'}:
                </p>
                )}
                <DatosBancarios />
                <p className="flex gap-2 rounded-2xl bg-oro-50 p-4 text-sm font-medium text-oro-700">
                  <Paperclip className="mt-0.5 h-4 w-4 shrink-0" /> {config.pago.indicacion}
                </p>
                {!soloConsulta && (<>
                <label
                  data-campo="pagado"
                  tabIndex={-1}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 bg-white p-4 transition ${pagado ? 'border-nieve-600' : errores.pagado ? 'border-frutilla-400' : 'border-nieve-100'}`}
                >
                  <input type="checkbox" checked={pagado} onChange={(e) => { setPagado(e.target.checked); setErrores({}); }} className="mt-0.5 h-5 w-5 shrink-0 accent-nieve-700" />
                  <span className="text-sm text-nieve-800">
                    <strong>Ya realicé la transferencia.</strong> Entiendo que debo adjuntar el comprobante en el chat de WhatsApp y que el pedido se confirma cuando Punto Nieve lo verifique.
                  </span>
                </label>
                {errores.pagado && <p className="-mt-3 text-sm font-medium text-frutilla-600">{errores.pagado}</p>}
                </>)}
              </div>
              <div className="md:sticky md:top-0 md:self-start">{resumen}</div>
            </div>
          )}

          {paso === 3 && (
            <div className="mx-auto max-w-md py-4 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }} className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-[#1FAF5A]/10">
                <CheckCircle2 className="h-12 w-12 text-[#1FAF5A]" />
              </motion.div>
              <h3 className="mt-5 text-3xl font-semibold text-nieve-900">¡Ya casi está!</h3>
              <p className="mt-3 text-nieve-700">
                Abrimos WhatsApp con el detalle de tu pedido <strong className="font-mono">{numero}</strong>.
              </p>
              <ol className="mt-6 space-y-3 rounded-3xl bg-white p-5 text-left text-sm text-nieve-700 shadow-sm">
                <li className="flex gap-3"><Num n={1} /> Enviá el mensaje que se cargó en el chat.</li>
                <li className="flex gap-3"><Num n={2} /> {soloConsulta ? <span>Te respondemos con el total. <strong>Transferí y adjuntá el comprobante</strong> en el mismo chat.</span> : <span><strong>Adjuntá la imagen o archivo del comprobante</strong> de la transferencia (no se envía automáticamente).</span>}</li>
                <li className="flex gap-3"><Num n={3} /> Esperá nuestra respuesta: ahí tu pedido queda confirmado.</li>
              </ol>
              <div className="mt-6 flex flex-col gap-3">
                <button onClick={() => abrirWhatsApp(config.whatsapp.numero, mensajePedido(datos, lineas, total, config, soloConsulta))} className="btn-whatsapp py-4">
                  <MessageCircle className="h-5 w-5" /> Volver a abrir WhatsApp
                </button>
                <button onClick={() => { vaciar(); cerrar(); }} className="btn-borde py-4">Terminar y vaciar carrito</button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </Modal>
  );
}

function Num({ n }: { n: number }) {
  return <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-nieve-800 text-xs font-bold text-crema-50">{n}</span>;
}

function OpcionEntrega({ activo, onClick, icono, titulo, texto }: { activo: boolean; onClick: () => void; icono: ReactNode; titulo: string; texto: string }) {
  return (
    <button type="button" role="radio" aria-checked={activo} onClick={onClick} className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${activo ? 'border-nieve-700 bg-nieve-50' : 'border-nieve-100 bg-white hover:border-nieve-300'}`}>
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${activo ? 'bg-nieve-800 text-crema-50' : 'bg-nieve-50 text-nieve-700'}`}>{icono}</span>
      <span>
        <span className="block font-bold text-nieve-900">{titulo}</span>
        <span className="block text-sm text-nieve-500">{texto}</span>
      </span>
    </button>
  );
}
