/** Acepta usuario ("@puntonieve") o URL completa. */
export const urlInstagram = (v: string) => (!v ? '' : /^https?:/.test(v) ? v : `https://instagram.com/${v.replace(/^@/, '')}`);
export const urlFacebook = (v: string) => (!v ? '' : /^https?:/.test(v) ? v : `https://facebook.com/${v.replace(/^@/, '')}`);
export const urlTiktok = (v: string) => (!v ? '' : /^https?:/.test(v) ? v : `https://tiktok.com/@${v.replace(/^@/, '')}`);
