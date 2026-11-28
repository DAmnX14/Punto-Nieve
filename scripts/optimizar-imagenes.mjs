// Achica y comprime las fotos que se suben desde el panel (que suelen venir pesadas del celular).
// Corre después de `vite build` sobre dist/images; no modifica los originales del repo.
import { readdir, stat, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const RAIZ = 'dist/images';
const MAX = 1400;
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function* archivos(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* archivos(p);
    else if (EXT.has(extname(e.name).toLowerCase())) yield p;
  }
}

let ahorro = 0;
try {
  for await (const f of archivos(RAIZ)) {
    const antes = (await stat(f)).size;
    const img = sharp(f, { failOn: 'none' }).rotate();
    const { width = 0, height = 0 } = await img.metadata();
    if (Math.max(width, height) <= MAX && antes < 250_000) continue;
    const ext = extname(f).toLowerCase();
    let out = img.resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true });
    out = ext === '.png' ? out.png({ compressionLevel: 9, palette: true }) : ext === '.webp' ? out.webp({ quality: 80 }) : out.jpeg({ quality: 80, mozjpeg: true });
    const buf = await out.toBuffer();
    if (buf.length < antes) {
      await writeFile(f, buf);
      ahorro += antes - buf.length;
      console.log(`  ${f}: ${Math.round(antes / 1024)} KB → ${Math.round(buf.length / 1024)} KB`);
    }
  }
  console.log(`Imágenes optimizadas (${Math.round(ahorro / 1024)} KB menos).`);
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
}
