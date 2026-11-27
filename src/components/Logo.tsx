import { asset } from '../lib/format';

export function Logo({ variante = 'claro', className = '' }: { variante?: 'claro' | 'oscuro'; className?: string }) {
  return (
    <img
      src={asset(`brand/logo-${variante}.webp`)}
      alt="Punto Nieve – Cocina & Pastelería"
      width={512}
      height={512}
      className={`aspect-square rounded-full object-contain ${variante === 'claro' ? 'bg-white' : 'bg-nieve-900'} ${className}`}
    />
  );
}
