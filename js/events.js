// Utilidades y carga de datos. Los eventos ya NO se editan aquí:
// viven en data/eventos.json (se editan desde el panel /admin o a mano).
let EVENTOS = [];

const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

async function cargarJSON(ruta) {
  try {
    const r = await fetch(ruta, { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (err) {
    console.warn('No se pudo cargar ' + ruta + '. Si abres el HTML con doble clic, usa Live Server o un servidor local.', err);
    return null;
  }
}

// Rutas de imagen: admite URLs completas y rutas del repositorio (con o sin "/" inicial).
const rutaImg = p => {
  if (!p) return p;
  p = String(p).trim();
  if (/^(https?:)?\/\//.test(p) || p.startsWith('data:')) return p;
  return p.replace(/^\.?\/+/, '');
};

// WordPress guardó versiones recortadas (-930x620, -220x300...). Probamos primero la imagen original completa.
const aOriginal = p => /wp-content\/uploads\//.test(p || '') ? p.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1') : p;

async function cargarEventos() {
  const d = await cargarJSON('data/eventos.json');
  EVENTOS = ((d && d.eventos) || []).filter(e => e && e.titulo && e.fecha).map(e => {
    const c = rutaImg(e.cartel || e.banner), b = rutaImg(e.banner || e.cartel);
    return {
      ...e,
      id: e.id || slug(e.fecha + '-' + e.titulo),
      categoria: e.categoria || 'Conciertos',
      cartel: aOriginal(c), cartelFb: c,
      banner: aOriginal(b), bannerFb: b,
      descripcion: Array.isArray(e.descripcion) ? e.descripcion : []
    };
  });
}

const parseFecha = s => { const [y, m, d] = String(s).slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d); };
const hoy = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();
const esPasado = e => parseFecha(e.fecha) < hoy;
const urlEvento = e => `evento.html?e=${encodeURIComponent(e.id)}`;
const fechaCorta = e => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long' }).format(parseFecha(e.fecha));
const fechaLarga = e => new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(parseFecha(e.fecha));
const proximos = () => EVENTOS.filter(e => !esPasado(e)).sort((a, b) => parseFecha(a.fecha) - parseFecha(b.fecha));

// Evita que un texto escrito en el panel inserte HTML en la página
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
