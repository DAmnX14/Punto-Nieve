import { Star } from 'lucide-react';

export function Estrellas({ valor, className = 'h-4 w-4' }: { valor: number; className?: string }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${valor} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${className} ${n <= valor ? 'fill-oro-400 text-oro-400' : 'fill-nieve-100 text-nieve-100'}`} />
      ))}
    </div>
  );
}
