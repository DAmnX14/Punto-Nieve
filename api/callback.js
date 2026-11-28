// Login del panel /admin con GitHub (paso 2): canjea el código por un token y se lo pasa al panel.
const html = (estado, contenido) => `<!doctype html><html lang="es"><meta charset="utf-8"><title>Punto Nieve</title>
<body style="font-family:system-ui;padding:2rem;color:#19515E">
<p>${estado === 'success' ? 'Sesión iniciada. Podés cerrar esta ventana.' : 'No se pudo iniciar sesión. Cerrá esta ventana y probá de nuevo.'}</p>
<script>
(function () {
  var mensaje = 'authorization:github:${estado}:' + ${JSON.stringify(JSON.stringify(contenido)).replace(/</g, '\\u003c')};
  function recibir(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(mensaje, e.origin);
    window.removeEventListener('message', recibir, false);
    setTimeout(function () { window.close(); }, 500);
  }
  window.addEventListener('message', recibir, false);
  if (window.opener) window.opener.postMessage('authorizing:github', window.location.origin);
})();
</script></body></html>`;

const leerCookie = (req, nombre) =>
  (req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).find(([k]) => k === nombre)?.[1];

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Set-Cookie', 'pn_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
  const { code, state } = req.query;
  if (!code || !state || state !== leerCookie(req, 'pn_oauth_state')) {
    res.status(400).send(html('error', { message: 'Solicitud inválida o vencida' }));
    return;
  }
  try {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const datos = await r.json();
    if (!datos.access_token) throw new Error(datos.error_description || 'GitHub no devolvió un token');
    res.status(200).send(html('success', { token: datos.access_token, provider: 'github' }));
  } catch (e) {
    res.status(500).send(html('error', { message: String(e.message || e) }));
  }
}
