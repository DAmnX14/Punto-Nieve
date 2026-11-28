// Login del panel /admin con GitHub (paso 1): redirige a GitHub para autorizar.
// Requiere las variables de entorno GITHUB_CLIENT_ID y GITHUB_CLIENT_SECRET en Vercel.
import { randomBytes } from 'node:crypto';

export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    res.status(500).send('Falta configurar GITHUB_CLIENT_ID en Vercel (Settings → Environment Variables).');
    return;
  }
  const state = randomBytes(16).toString('hex');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `https://${host}/api/callback`,
    scope: 'repo,user',
    state,
  });
  res.setHeader('Set-Cookie', `pn_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  res.redirect(302, `https://github.com/login/oauth/authorize?${params}`);
}
