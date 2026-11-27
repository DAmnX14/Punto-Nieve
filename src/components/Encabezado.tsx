import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { Destello, Voluta } from './Decoracion';

export function Encabezado({
  eyebrow,
  titulo,
  texto,
  claro = false,
  align = 'center',
}: {
  eyebrow: string;
  titulo: ReactNode;
  texto?: ReactNode;
  claro?: boolean;
  align?: 'center' | 'left';
}) {
  const centro = align === 'center';
  return (
    <Reveal className={`mb-10 max-w-2xl md:mb-14 ${centro ? 'mx-auto text-center' : ''}`}>
      <span className={`eyebrow ${claro ? 'text-oro-300' : ''}`}>
        <Destello className="h-3 w-3" />
        {eyebrow}
        <Destello className="h-3 w-3" />
      </span>
      <h2
        className={`mt-3 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl ${
          claro ? 'text-crema-50' : 'text-nieve-900'
        }`}
      >
        {titulo}
      </h2>
      <Voluta className={`mt-4 h-5 w-28 ${centro ? 'mx-auto' : ''} ${claro ? 'text-oro-300/80' : 'text-oro-400'}`} />
      {texto && <p className={`mt-4 text-lg leading-relaxed ${claro ? 'text-nieve-100/85' : 'text-nieve-700/80'}`}>{texto}</p>}
    </Reveal>
  );
}
