/** Arma el enlace de WhatsApp. Si no hay número configurado, WhatsApp deja elegir el contacto. */
/** Normaliza números argentinos: acepta "388 651-2125", "0388 15...", "54388..." y devuelve "549388...". */
export const normalizarNumero = (numero: string) => {
  let n = numero.replace(/\D/g, '');
  if (!n) return '';
  n = n.replace(/^00/, '');
  if (n.startsWith('549')) return n;
  if (n.startsWith('54')) return `549${n.slice(2)}`;
  n = n.replace(/^0/, '');
  if (n.length === 12) n = n.replace(/^(\d{2,4}?)15(\d{6,8})$/, '$1$2'); // quita el 15 si quedó
  return n.length === 10 ? `549${n}` : n;
};

export const linkWhatsApp = (numero: string, mensaje: string) => {
  const limpio = normalizarNumero(numero);
  const texto = encodeURIComponent(mensaje);
  return limpio ? `https://wa.me/${limpio}?text=${texto}` : `https://wa.me/?text=${texto}`;
};

/** Abre el chat en otra pestaña; si el navegador bloquea la ventana emergente, abre WhatsApp en la misma. */
export const abrirWhatsApp = (numero: string, mensaje: string) => {
  const url = linkWhatsApp(numero, mensaje);
  const ventana = window.open(url, '_blank');
  if (ventana) ventana.opener = null;
  else window.location.href = url;
};
