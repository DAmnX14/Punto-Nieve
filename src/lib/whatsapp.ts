/** Arma el enlace de WhatsApp. Si no hay número configurado, WhatsApp deja elegir el contacto. */
export const linkWhatsApp = (numero: string, mensaje: string) => {
  const limpio = numero.replace(/\D/g, '');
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
