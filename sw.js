/* Ivrit Lab: la app se abre al instante y sigue funcionando sin internet. Lo genera scripts/pwa.ts al compilar.
 * El progreso (/api/) nunca pasa por aquí: siempre se lee y se escribe en el servidor. */
const BASE = '/ivrit-prueba/';
/** En una subcarpeta, la dirección es de varias webs: las cajas llevan su nombre y solo se borran las propias. */
const MARCA = BASE === '/' ? '' : `ivrit${BASE}`;
const APP = MARCA + 'app-05d27f7260ee';
const AUDIO = MARCA + 'audio-6b24c32ac1e6';
const ARCHIVOS = ["/ivrit-prueba/assets/Ajustes-ek7CnP-f.js","/ivrit-prueba/assets/Creditos-CW_809dS.js","/ivrit-prueba/assets/Curso-D6LX1JkD.js","/ivrit-prueba/assets/FichaLetra-Dqk9BNEF.js","/ivrit-prueba/assets/FichaPalabra-Cz45P_56.js","/ivrit-prueba/assets/FichaUnidad-DdwTZQnL.js","/ivrit-prueba/assets/FichaVocal-Bnih992d.js","/ivrit-prueba/assets/Herramientas-CmO3fahK.js","/ivrit-prueba/assets/Leccion-DV30HdfP.js","/ivrit-prueba/assets/LecturaUnidad-CFgKyxz2.js","/ivrit-prueba/assets/Leer-0n67Juau.js","/ivrit-prueba/assets/Repaso-DAk9IWlt.js","/ivrit-prueba/assets/Sesion-B_HpNDB3.js","/ivrit-prueba/assets/Shuk-B2BpXST0.js","/ivrit-prueba/assets/Teclado-CkaaKk6C.js","/ivrit-prueba/assets/Trazos-CcaLojMs.js","/ivrit-prueba/assets/Ver-uP9psd-k.js","/ivrit-prueba/assets/Vitrina-C7EnTF10.js","/ivrit-prueba/assets/almacen-DLQ9NdjE.js","/ivrit-prueba/assets/assistant-hebrew-400-normal-BaQtOmbn.woff2","/ivrit-prueba/assets/assistant-hebrew-600-normal-DM_XHISn.woff2","/ivrit-prueba/assets/assistant-hebrew-700-normal-DbcUQTwo.woff2","/ivrit-prueba/assets/assistant-latin-400-normal-CDF-mh-3.woff2","/ivrit-prueba/assets/assistant-latin-600-normal-DQhO4fCi.woff2","/ivrit-prueba/assets/assistant-latin-700-normal-Bh4ZScKg.woff2","/ivrit-prueba/assets/contenido-J9peAXwf.js","/ivrit-prueba/assets/curso-C1qepkiM.js","/ivrit-prueba/assets/gveret-levin-hebrew-400-normal-Bjzl9gCE.woff2","/ivrit-prueba/assets/gveret-levin-latin-400-normal-DS6BkEvN.woff2","/ivrit-prueba/assets/index-B5Iwc-aj.css","/ivrit-prueba/assets/index-DnuNGJro.js","/ivrit-prueba/assets/karantina-hebrew-700-normal-CEidegjC.woff2","/ivrit-prueba/assets/karantina-latin-700-normal-CWlTIwJg.woff2","/ivrit-prueba/assets/lectura-D6NEw61Y.js","/ivrit-prueba/assets/lecturas3-BZwr-vbY.js","/ivrit-prueba/assets/noticias-Dk4iBbFW.js","/ivrit-prueba/assets/noto-sans-hebrew-hebrew-400-normal-Bp0xVS9x.woff2","/ivrit-prueba/assets/react-C3c38EsY.js","/ivrit-prueba/assets/rubik-hebrew-wght-normal-BIkpbuMU.woff2","/ivrit-prueba/assets/rubik-latin-wght-normal-CnQIisVs.woff2","/ivrit-prueba/assets/suez-one-hebrew-400-normal-Cj1GCCLM.woff2","/ivrit-prueba/assets/suez-one-latin-400-normal-BQxLlYyh.woff2","/ivrit-prueba/dibujos/p053.svg","/ivrit-prueba/dibujos/p054.svg","/ivrit-prueba/dibujos/p055.svg","/ivrit-prueba/dibujos/p066.svg","/ivrit-prueba/dibujos/p069.svg","/ivrit-prueba/dibujos/p073.svg","/ivrit-prueba/dibujos/p075.svg","/ivrit-prueba/dibujos/p135.svg","/ivrit-prueba/dibujos/p136.svg","/ivrit-prueba/dibujos/p137.svg","/ivrit-prueba/dibujos/p138.svg","/ivrit-prueba/dibujos/p157.svg","/ivrit-prueba/dibujos/p161.svg","/ivrit-prueba/dibujos/p162.svg","/ivrit-prueba/dibujos/p164.svg","/ivrit-prueba/dibujos/p165.svg","/ivrit-prueba/dibujos/p166.svg","/ivrit-prueba/dibujos/p169.svg","/ivrit-prueba/dibujos/p170.svg","/ivrit-prueba/dibujos/p171.svg","/ivrit-prueba/dibujos/p178.svg","/ivrit-prueba/dibujos/p179.svg","/ivrit-prueba/dibujos/p183.svg","/ivrit-prueba/dibujos/p186.svg","/ivrit-prueba/dibujos/p188.svg","/ivrit-prueba/dibujos/p196.svg","/ivrit-prueba/dibujos/p197.svg","/ivrit-prueba/dibujos/p198.svg","/ivrit-prueba/escenas/arbol.svg","/ivrit-prueba/escenas/barrio.webp","/ivrit-prueba/escenas/cartas.svg","/ivrit-prueba/escenas/gato.svg","/ivrit-prueba/escenas/llama-nara.svg","/ivrit-prueba/escenas/llama.svg","/ivrit-prueba/escenas/maceta.svg","/ivrit-prueba/escenas/noche.webp","/ivrit-prueba/escenas/nube.svg","/ivrit-prueba/escenas/nuri-casi.svg","/ivrit-prueba/escenas/nuri-feliz.svg","/ivrit-prueba/escenas/nuri-fiesta.svg","/ivrit-prueba/escenas/ojos-casi.svg","/ivrit-prueba/escenas/ojos-piensa.svg","/ivrit-prueba/escenas/ojos.svg","/ivrit-prueba/escenas/pajaro.svg","/ivrit-prueba/favicon.svg","/ivrit-prueba/icono-192.png","/ivrit-prueba/icono-512.png","/ivrit-prueba/","/ivrit-prueba/manifest.webmanifest","/ivrit-prueba/mercado/llama.webp","/ivrit-prueba/mercado/nuri-casi.webp","/ivrit-prueba/mercado/nuri-feliz.webp","/ivrit-prueba/mercado/nuri-fiesta.webp","/ivrit-prueba/mercado/nuri-piensa.webp","/ivrit-prueba/mercado/nuri-puesto-cuerpo-alto.webp","/ivrit-prueba/mercado/nuri-puesto-cuerpo.webp","/ivrit-prueba/mercado/nuri-puesto-frente.webp","/ivrit-prueba/mercado/nuri-puesto-mira-alto.webp","/ivrit-prueba/mercado/nuri-puesto-mira.webp","/ivrit-prueba/mercado/nuri-puesto-ojos-alto.webp","/ivrit-prueba/mercado/nuri-puesto-ojos.webp","/ivrit-prueba/mercado/nuri-puesto-sombra-alto.webp","/ivrit-prueba/mercado/nuri-puesto-sombra.webp","/ivrit-prueba/papel/gente/avi-mini.webp","/ivrit-prueba/papel/gente/camarero-mini.webp","/ivrit-prueba/papel/gente/carlos-mini.webp","/ivrit-prueba/papel/gente/dana-mini.webp","/ivrit-prueba/papel/gente/gerente-mini.webp","/ivrit-prueba/papel/gente/lucia-mini.webp","/ivrit-prueba/papel/gente/mama-de-dana-mini.webp","/ivrit-prueba/papel/gente/medico-mini.webp","/ivrit-prueba/papel/gente/mujer-mini.webp","/ivrit-prueba/papel/gente/noa-mini.webp","/ivrit-prueba/papel/gente/papa-de-dana-mini.webp","/ivrit-prueba/papel/gente/profesora-mini.webp","/ivrit-prueba/papel/gente/vendedor-mini.webp","/ivrit-prueba/papel/gente/vendedora-mini.webp","/ivrit-prueba/papel/gente/yosi-mini.webp","/ivrit-prueba/shuk/llama.webp","/ivrit-prueba/shuk/nuri.webp"];

/** La lista de audios se guarda ya al instalar: la primera visita la pide antes de que esto funcione, y sin ella no suena nada sin internet. */
const lista = () => caches.open(AUDIO).then((c) => c.add(BASE + 'audio/manifiesto.json')).catch(() => {});
self.addEventListener('install', (e) => e.waitUntil(Promise.all([caches.open(APP).then((c) => c.addAll(ARCHIVOS)), lista()])));
// Sin skipWaiting: una pestaña abierta termina con la versión con la que empezó.
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith(MARCA) && k !== APP && k !== AUDIO).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  ),
);

/** El reproductor pide trozos: se guarda el archivo completo y se entrega el trozo. */
async function audio(req, url) {
  const c = await caches.open(AUDIO);
  let r = await c.match(url.pathname);
  if (!r) {
    r = await fetch(url.pathname);
    if (r.status !== 200 || !(r.headers.get('content-type') || '').startsWith('audio/')) return r;
    await c.put(url.pathname, r.clone()).catch(() => {});
  }
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m) return r;
  const todo = await r.arrayBuffer();
  const desde = Number(m[1]);
  const hasta = Math.min(m[2] ? Number(m[2]) : Infinity, todo.byteLength - 1);
  if (desde > hasta) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${todo.byteLength}` } });
  return new Response(todo.slice(desde, hasta + 1), {
    status: 206,
    headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': String(hasta - desde + 1), 'Content-Range': `bytes ${desde}-${hasta}/${todo.byteLength}` },
  });
}

/** Primero la red (para no quedarse con una versión vieja); sin internet, lo guardado. */
async function redPrimero(req, clave, cache) {
  try {
    const r = await fetch(req);
    if (r.ok) (await caches.open(cache)).put(clave, r.clone()).catch(() => {});
    return r;
  } catch (error) {
    const r = await caches.match(clave);
    if (r) return r;
    throw error;
  }
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (!url.pathname.startsWith(BASE)) return;
  const ruta = '/' + url.pathname.slice(BASE.length);
  // Los videos (2–3 MB) no se guardan: el navegador los pide por trozos.
  if (url.pathname.endsWith('.mp4')) return;
  if (ruta.startsWith('/api/') || ruta.startsWith('/audio-provisional/')) return;
  if (e.request.mode === 'navigate') return e.respondWith(redPrimero(e.request, BASE, APP));
  if (ruta === '/audio/manifiesto.json') return e.respondWith(redPrimero(e.request, url.pathname, AUDIO));
  if (ruta.startsWith('/audio/')) return e.respondWith(audio(e.request, url));
  if (/^\/(lugares|portadas|videos|mercado|shuk|papel)\//.test(ruta))
    return e.respondWith(
      caches.match(url.pathname).then(
        (r) =>
          r ||
          fetch(e.request).then((n) => {
            const copia = n.clone();
            if (n.ok) caches.open(APP).then((c) => c.put(url.pathname, copia)).catch(() => {});
            return n;
          }),
      ),
    );
  e.respondWith(caches.match(url.pathname).then((r) => r || fetch(e.request)));
});
