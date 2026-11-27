export type Errores<T extends string> = Partial<Record<T, string>>;

export const telefonoValido = (t: string) => t.replace(/\D/g, '').length >= 8;

export const requerido = (v: string, msj = 'Este campo es obligatorio') => (v.trim() ? undefined : msj);

/** Lleva el foco al primer campo con error */
export const enfocarPrimerError = (errores: Record<string, string | undefined>, raiz = 'body') => {
  const primero = Object.keys(errores).find((k) => errores[k]);
  if (!primero) return;
  requestAnimationFrame(() => {
    const el = document.querySelector(raiz)?.querySelector<HTMLElement>(`[data-campo="${primero}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el?.focus({ preventScroll: true });
  });
};
