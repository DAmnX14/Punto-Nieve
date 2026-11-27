import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { AlertCircle } from 'lucide-react';

interface Base {
  nombre: string;
  etiqueta: ReactNode;
  error?: string;
  ayuda?: ReactNode;
  opcional?: boolean;
  className?: string;
}

function Envoltura({ uid, etiqueta, error, ayuda, opcional, className = '', children }: Omit<Base, 'nombre'> & { uid: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${uid}`} className="etiqueta-campo">
        {etiqueta} {opcional ? <span className="font-normal text-nieve-400">(opcional)</span> : <span className="text-frutilla-500">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`e-${uid}`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-frutilla-600">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </p>
      ) : (
        ayuda && <p className="mt-1.5 text-sm text-nieve-500">{ayuda}</p>
      )}
    </div>
  );
}

const aria = (uid: string, nombre: string, error?: string) => ({
  id: `f-${uid}`,
  name: nombre,
  'data-campo': nombre,
  'aria-invalid': !!error,
  'aria-describedby': error ? `e-${uid}` : undefined,
});

export function Input({ nombre, etiqueta, error, ayuda, opcional, className, ...p }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const uid = useId().replace(/:/g, '') + nombre;
  return (
    <Envoltura {...{ uid, etiqueta, error, ayuda, opcional, className }}>
      <input {...aria(uid, nombre, error)} {...p} className={`campo ${error ? 'campo-error' : ''}`} />
    </Envoltura>
  );
}

export function Textarea({ nombre, etiqueta, error, ayuda, opcional, className, ...p }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const uid = useId().replace(/:/g, '') + nombre;
  return (
    <Envoltura {...{ uid, etiqueta, error, ayuda, opcional, className }}>
      <textarea rows={3} {...aria(uid, nombre, error)} {...p} className={`campo resize-y ${error ? 'campo-error' : ''}`} />
    </Envoltura>
  );
}

export function Select({ nombre, etiqueta, error, ayuda, opcional, className, children, ...p }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const uid = useId().replace(/:/g, '') + nombre;
  return (
    <Envoltura {...{ uid, etiqueta, error, ayuda, opcional, className }}>
      <select {...aria(uid, nombre, error)} {...p} className={`campo appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2319515E%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.2rem] bg-[right_1rem_center] bg-no-repeat pr-10 ${error ? 'campo-error' : ''}`}>
        {children}
      </select>
    </Envoltura>
  );
}
