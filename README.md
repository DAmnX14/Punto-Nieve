# Punto Nieve · Cocina & Pastelería — Tienda online

Sitio hecho con **React + TypeScript + Vite + Tailwind CSS**, íconos **Lucide** y animaciones **Framer Motion**.

## Comandos

```bash
npm install      # instalar dependencias (una sola vez)
npm run dev      # ver el sitio en desarrollo (http://localhost:5173)
npm run build    # generar la versión final en la carpeta dist/ (incluye optimizar fotos)
npm run preview  # probar la versión final
```

La carpeta `dist/` es estática: se puede subir a cualquier hosting (Vercel, Netlify, GitHub Pages, un hosting común, etc.).

## Panel de administración (`/admin`)

En **`https://TU-SITIO.netlify.app/admin`** podés, sin tocar código:

- **Catálogo:** agregar, editar, ordenar o borrar productos; subir fotos (desde el celular o la compu); poner precios, precio anterior (oferta), categoría, disponible / sin stock, destacado y etiqueta.
- **Categorías**, **Promociones** (con fechas de inicio y fin), **Reseñas aprobadas**.
- **Configuración:** WhatsApp, datos bancarios, entregas, redes, horarios, ubicación y textos de la marca.

Al tocar **Publicar → Publicar ahora**, el cambio se guarda en GitHub y Netlify vuelve a publicar la página sola (1–2 minutos).
Las fotos se achican y comprimen automáticamente al publicar (`scripts/optimizar-imagenes.mjs`), así que se pueden subir tal cual salen del celular.

Solo pueden entrar las cuentas de GitHub con permiso de escritura en el repositorio.

### Puesta en marcha (una sola vez)

1. **Crear la cuenta en Netlify:** entrá a https://app.netlify.com/signup y elegí **“Sign up with GitHub”**.
2. **Publicar el sitio:** *Add new project → Import an existing project → GitHub →* elegí **Punto-Nieve** y tocá **Deploy**. La configuración ya está en `netlify.toml`. Al terminar te da una dirección tipo `https://algo.netlify.app` (se puede renombrar en *Project configuration → Change project name*).
3. **Crear la app de login en GitHub:** https://github.com/settings/developers → **New OAuth App**
   - *Application name:* `Punto Nieve Admin`
   - *Homepage URL:* la dirección de Netlify del paso 2
   - *Authorization callback URL:* `https://api.netlify.com/auth/done`
   - Registrala, copiá el **Client ID** y generá un **Client secret** (copialo, se muestra una sola vez).
4. **Conectarla en Netlify:** *Project configuration (o Site configuration) → Access & security → OAuth → Install provider →* **GitHub**, y pegá el Client ID y el Client secret.
5. Entrá a `https://TU-SITIO.netlify.app/admin` → **Iniciar sesión con GitHub**. ¡Listo!

### Probar el panel en la computadora (opcional)

```bash
npm run dev      # en una terminal
npm run admin    # en otra terminal
```
Abrí `http://localhost:5173/admin/index.html`: los cambios se guardan directo en los archivos, sin GitHub.

## Dónde se guarda el contenido

Todo está centralizado en archivos JSON dentro de **`public/data/`** (el panel los edita por vos):

| Archivo | Qué contiene |
|---|---|
| `config.json` | WhatsApp, redes, horarios, ubicación, **datos bancarios**, opciones de entrega, tipos de encargo, textos generales |
| `productos.json` | Catálogo: nombre, descripción, precio, categoría, foto, disponibilidad, destacado, etiqueta |
| `categorias.json` | Categorías (id, nombre, emoji) |
| `promociones.json` | Banners promocionales (activar/desactivar, rango de fechas opcional) |
| `resenas.json` | Reseñas aprobadas que se muestran en el carrusel |

### ⚠️ Datos pendientes de completar (`config.json`)

- `whatsapp.numero`: número oficial en formato internacional, solo dígitos. Ej. Argentina: `5493511234567`.
  Mientras esté vacío, los botones abren WhatsApp y dejan elegir el contacto.
- `pago.transferencia`: `titular`, `cbu`, `alias`, `banco`, `cuit`. Mientras estén vacíos se muestra “Dato pendiente de configuración” y los botones de copiar quedan deshabilitados. Si no corresponde mostrar CUIT, poné `"cuit": null`.
- `redes.instagram` / `facebook` / `tiktok`: usuario (`@puntonieve`) o URL completa. Si están vacías no se muestran.
- `horarios`, `ubicacion`.
- `entrega.domicilio.costo`: número fijo de envío, o `null` para coordinarlo por WhatsApp.

### Productos

Formato de cada producto dentro de `{ "productos": [ … ] }`:

```json
{
  "id": "torta-chocolate",              // único, sin espacios
  "nombre": "Torta de chocolate",
  "descripcion": "…",
  "precio": 38000,                      // null = “A consultar”
  "precioAnterior": 42000,              // opcional, se muestra tachado
  "categoria": "tortas",                // id de categorias.json
  "imagen": "images/productos/torta-chocolate.webp",
  "imagenes": ["images/productos/torta-chocolate-2.webp"],  // opcional: galería
  "disponible": true,                   // false = “Sin stock”
  "destacado": true,                    // aparece en “Los favoritos de Punto Nieve”
  "etiqueta": "Más vendido",            // "", "Nuevo", "Más vendido", "Recomendado", "Oferta"
  "popularidad": 95                     // para ordenar por popularidad
}
```

> Los productos cargados son los reales (con sus fotos), pero **todavía sin precio** (`"precio": null` → “A consultar”).
> Cuando todo el carrito es “a consultar”, el cliente envía el pedido por WhatsApp y le confirmás el total antes de que transfiera. Al cargar los precios, el flujo pasa a “transferí y enviá el comprobante”.
> Si un producto no tiene foto, se muestra una ilustración de marca con la leyenda “Foto próximamente” (nunca imágenes genéricas de internet).

**Fotos:** se suben desde el panel (quedan en `public/images/productos/`). Mejor horizontales 4:3 o cuadradas; se muestran sin deformarse (recorte suave centrado).

### Reseñas

`resenas.json` trae 3 reseñas **de muestra** marcadas con `"ejemplo": true` (se ven con la etiqueta “Texto de muestra”). Borralas y cargá solo opiniones reales.
Cuando un cliente usa “Dejar mi reseña”, la opinión **no se publica sola**: se envía por WhatsApp al emprendimiento para aprobarla. Para publicarla, cargala en el panel (*Reseñas*).

### Promociones

Cada banner tiene `activo` (true/false) y, opcionalmente, `desde` / `hasta` (`"AAAA-MM-DD"`) para que aparezca solo en esas fechas. `tema` puede ser `oro`, `nieve` o `frutilla`. Ya hay banners preparados (desactivados) para Día de la Madre, Día del Padre, San Valentín y Pascuas.

## Cómo funciona el pedido

1. El cliente arma el carrito (se guarda en el navegador aunque recargue la página).
2. Completa nombre, teléfono, modalidad de entrega y dirección si corresponde.
3. Ve los datos de transferencia con botones para copiar CBU, alias y titular.
4. Confirma que transfirió y toca **“Enviar pedido y comprobante por WhatsApp”**: se abre el chat con el pedido completo (número de pedido, productos, cantidades, precios, total, entrega, dirección y observaciones).
5. El cliente **adjunta el comprobante manualmente** en el chat. El pedido se confirma cuando Punto Nieve responde.

Los **encargos** funcionan igual: el formulario arma un mensaje con todos los datos y la fecha elegida en el calendario (no permite fechas pasadas; `encargos.anticipacionMinimaDias` en `config.json` permite exigir días de anticipación).

## Estructura

```
public/
  brand/            logos oficiales (optimizados), favicon, imagen para redes
  data/             contenido editable (JSON)
  images/           fotos de productos, reseñas y promociones
src/
  lib/api.ts        capa de datos (hoy JSON; mañana, la API de un panel administrativo)
  context/          estado global: datos, carrito, UI, avisos
  sections/         secciones de la página (Hero, Catálogo, Encargos, Reseñas…)
  components/       piezas reutilizables (tarjetas, modal, campos, calendario…)
```

El panel es [Decap CMS](https://decapcms.org) (`public/admin/`). Si más adelante se necesita una base de datos (cambios instantáneos, historial de pedidos), alcanza con reemplazar `cargarDatos()` en `src/lib/api.ts`; el resto del sitio no cambia.
