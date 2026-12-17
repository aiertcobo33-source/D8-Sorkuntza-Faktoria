// Cabecera y pie compartidos por todas las páginas. Se editan aquí una sola vez.
// Si una imagen original no existe, se usa la versión redimensionada (data-fb)
document.addEventListener('error', ev => {
  const i = ev.target;
  if (i && i.tagName === 'IMG' && i.dataset.fb) { const fb = i.dataset.fb; delete i.dataset.fb; i.src = fb; }
}, true);

(() => {
  const page = document.body.dataset.page || '';
  const link = (href, id, text, cls = '') =>
    `<a ${cls ? `class="${cls}"` : ''} href="${href}"${page === id ? ' aria-current="page"' : ''}>${text}</a>`;

  document.getElementById('site-header').outerHTML = `
  <header class="site-header">
    <a class="brand" href="index.html" aria-label="D8 Sorkuntza Faktoria, inicio">
      <img src="https://www.d8sf.eus/wp-content/uploads/2024/10/Logo-D8-BLANCO.png" alt="D8 Sorkuntza Faktoria" height="40">
    </a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="menu">Menú</button>
    <nav id="menu" class="nav" aria-label="Principal">
      ${link('index.html', 'home', 'Home')}
      ${link('sobre-nosotros.html', 'sobre', 'Sobre nosotros')}
      ${link('bilbao-flamenco-faktoria.html', 'flamenco', 'Bilbao Flamenco Faktoria')}
      ${link('agenda.html', 'agenda', 'Agenda')}
      ${link('contacto.html', 'contacto', 'Contacto', 'nav-cta')}
    </nav>
  </header>`;

  document.getElementById('site-footer').outerHTML = `
  <footer class="site-footer">
    <div class="footer-top">
      <img src="https://www.d8sf.eus/wp-content/uploads/2024/10/Logo-D8-BLANCO.png" alt="D8 Sorkuntza Faktoria" height="36">
      <ul class="social">
        <li><a href="https://www.facebook.com/profile.php?id=100069683017930&locale=es_ES">Facebook</a></li>
        <li><a href="https://www.instagram.com/d8_sorkuntza_faktoria/">Instagram</a></li>
      </ul>
    </div>
    <ul class="legal">
      <li><a href="contacto.html">Contacto</a></li>
      <li><a href="politica-de-privacidad.html">Política de privacidad</a></li>
      <li><a href="aviso-legal.html">Aviso legal</a></li>
      <li><a href="terminos-y-condiciones-de-uso.html">Términos y condiciones de uso</a></li>
      <li><a href="admin/">Acceso editores</a></li>
    </ul>
  </footer>`;

  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
})();
