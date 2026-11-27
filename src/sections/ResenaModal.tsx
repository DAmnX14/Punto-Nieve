import { useState } from 'react';
import { Star, MessageCircle, CheckCircle2 } from 'lucide-react';
import { Modal } from '../components/Modal';
import { Input, Textarea } from '../components/Campo';
import { useUI } from '../context/UIContext';
import { useStore } from '../context/StoreContext';
import { abrirWhatsApp } from '../lib/whatsapp';
import { mensajeResena } from '../lib/mensajes';
import { enfocarPrimerError, requerido, type Errores } from '../lib/validacion';

/**
 * Las reseñas enviadas NO se publican automáticamente: se envían al emprendimiento por WhatsApp
 * y quedan pendientes de aprobación. Para publicarlas, agregarlas a public/data/resenas.json
 * (o, en el futuro, aprobarlas desde un panel administrativo).
 */
export function ResenaModal() {
  const { resenaAbierta, setResenaAbierta } = useUI();
  const { config } = useStore();
  const [nombre, setNombre] = useState('');
  const [estrellas, setEstrellas] = useState(0);
  const [hover, setHover] = useState(0);
  const [comentario, setComentario] = useState('');
  const [errores, setErrores] = useState<Errores<'nombre' | 'estrellas' | 'comentario'>>({});
  const [listo, setListo] = useState(false);

  const cerrar = () => {
    setResenaAbierta(false);
    if (listo) setTimeout(() => { setListo(false); setNombre(''); setEstrellas(0); setComentario(''); }, 300);
  };

  const enviar = () => {
    const e = {
      nombre: requerido(nombre, 'Ingresá tu nombre'),
      estrellas: estrellas ? undefined : 'Elegí una calificación',
      comentario: comentario.trim().length < 10 ? 'Escribí un comentario (mínimo 10 caracteres)' : undefined,
    };
    setErrores(e);
    if (Object.values(e).some(Boolean)) return enfocarPrimerError(e, '[role=dialog]');
    const pendientes = JSON.parse(localStorage.getItem('puntonieve:resenas-pendientes') || '[]');
    localStorage.setItem('puntonieve:resenas-pendientes', JSON.stringify([...pendientes, { nombre, estrellas, comentario, fecha: new Date().toISOString() }]));
    abrirWhatsApp(config.whatsapp.numero, mensajeResena(nombre.trim(), estrellas, comentario.trim(), config));
    setListo(true);
  };

  const mostrar = hover || estrellas;
  const textos = ['', 'Mejorable', 'Regular', 'Bueno', 'Muy bueno', '¡Excelente!'];

  return (
    <Modal
      abierto={resenaAbierta}
      cerrar={cerrar}
      ancho="max-w-lg"
      titulo="Dejar mi reseña"
      pie={!listo && (
        <div className="pb-1">
          <button onClick={enviar} className="btn-primario w-full py-4"><MessageCircle className="h-5 w-5" /> Enviar reseña</button>
        </div>
      )}
    >
      {listo ? (
        <div className="py-6 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-nieve-600" />
          <p className="mt-4 font-display text-2xl font-semibold text-nieve-900">¡Gracias por tu opinión!</p>
          <p className="mt-2 text-nieve-600">Enviá el mensaje que se abrió en WhatsApp. Tu reseña queda <strong>pendiente de aprobación</strong> antes de publicarse.</p>
          <button onClick={cerrar} className="btn-borde mt-6">Cerrar</button>
        </div>
      ) : (
        <div className="space-y-5">
          <Input nombre="nombre" etiqueta="Tu nombre" value={nombre} error={errores.nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="given-name" />
          <div>
            <p className="etiqueta-campo">Calificación <span className="text-frutilla-500">*</span></p>
            <div data-campo="estrellas" tabIndex={-1} className="flex items-center gap-3" onMouseLeave={() => setHover(0)}>
              <div className="flex" role="radiogroup" aria-label="Calificación">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={estrellas === n} aria-label={`${n} estrellas`} onMouseEnter={() => setHover(n)} onClick={() => { setEstrellas(n); setErrores((x) => ({ ...x, estrellas: undefined })); }} className="p-1 transition-transform hover:scale-110">
                    <Star className={`h-9 w-9 transition ${n <= mostrar ? 'fill-oro-400 text-oro-400' : 'fill-nieve-50 text-nieve-200'}`} />
                  </button>
                ))}
              </div>
              <span className="text-sm font-semibold text-nieve-600">{textos[mostrar]}</span>
            </div>
            {errores.estrellas && <p className="mt-1.5 text-sm font-medium text-frutilla-600">{errores.estrellas}</p>}
          </div>
          <Textarea nombre="comentario" etiqueta="Comentario" rows={4} value={comentario} error={errores.comentario} onChange={(e) => setComentario(e.target.value)} placeholder="¿Qué probaste? ¿Qué te pareció?" maxLength={500} ayuda={`${comentario.length}/500`} />
          <p className="text-xs text-nieve-500">Las reseñas se revisan antes de publicarse en la página.</p>
        </div>
      )}
    </Modal>
  );
}
