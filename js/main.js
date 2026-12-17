(async () => {
  const $ = id => document.getElementById(id);

  // Textos editables (data/sitio.json). Si falta alguna clave, se queda el texto del HTML.
  const [sitio] = await Promise.all([cargarJSON('data/sitio.json'), cargarEventos()]);
  if (sitio) {
    document.querySelectorAll('[data-texto]').forEach(el => { const v = sitio[el.dataset.texto]; if (v) el.textContent = v; });
    document.querySelectorAll('[data-parrafos]').forEach(el => {
      const v = sitio[el.dataset.parrafos];
      if (v) el.innerHTML = v.split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join('');
    });
    document.querySelectorAll('[data-enlace]').forEach(el => {
      const v = sitio[el.dataset.enlace]; if (!v) return;
      el.textContent = v;
      el.href = (el.dataset.enlace === 'email' ? 'mailto:' : 'tel:') + v.replace(/\s+/g, '');
    });
  }

  const cartelCard = e => `
    <a class="poster" href="${urlEvento(e)}">
      <img src="${esc(e.cartel)}" data-fb="${esc(e.cartelFb)}" alt="Cartel de ${esc(e.titulo)}" loading="lazy">
      <div class="poster-info">
        <time datetime="${e.fecha}">${fechaCorta(e)}</time>
        <strong>${esc(e.titulo)}</strong>
        <span>${esc(e.categoria)}</span>
      </div>
    </a>`;

  // HOME: novedades + cartel del hero
  if ($('posters')) {
    const lista = proximos().length ? proximos() : EVENTOS;
    $('posters').innerHTML = lista.slice(0, 4).map(cartelCard).join('');
    const n = lista[0], hero = $('hero-poster');
    if (!n) { hero.remove(); return; }
    hero.href = urlEvento(n);
    hero.innerHTML = `<img src="${esc(n.cartel)}" data-fb="${esc(n.cartelFb)}" alt="Cartel de ${esc(n.titulo)}">
      <span class="hero-poster-label">Próximo concierto · ${fechaCorta(n)}</span>`;
  }

  // AGENDA (con filtro por categoría: agenda.html?cat=Conciertos)
  if ($('agenda-list')) {
    const cat = new URLSearchParams(location.search).get('cat');
    const cats = [...new Set(EVENTOS.map(e => e.categoria))];
    $('agenda-filtros').innerHTML =
      `<a href="agenda.html" ${!cat ? 'aria-current="true"' : ''}>Todos</a>` +
      cats.map(c => `<a href="agenda.html?cat=${encodeURIComponent(c)}" ${c === cat ? 'aria-current="true"' : ''}>${esc(c)}</a>`).join('');
    const lista = EVENTOS.filter(e => !cat || e.categoria === cat)
      .sort((a, b) => parseFecha(a.fecha) - parseFecha(b.fecha));
    $('agenda-list').innerHTML = lista.map(e => `
      <a class="agenda-card${esPasado(e) ? ' is-past' : ''}" href="${urlEvento(e)}">
        <img src="${esc(e.banner)}" data-fb="${esc(e.bannerFb)}" alt="Cartel de ${esc(e.titulo)}" loading="lazy">
        <div>
          <time datetime="${e.fecha}">${fechaCorta(e)}${esPasado(e) ? ' · Finalizado' : ''}</time>
          <h2>${esc(e.titulo)}</h2>
          <span>${esc(e.categoria)}</span>
        </div>
      </a>`).join('');
  }

  // PÁGINA DE EVENTO: evento.html?e=<id>
  if ($('evento')) {
    const id = new URLSearchParams(location.search).get('e');
    const e = EVENTOS.find(x => x.id === id);
    if (!e) {
      $('evento').innerHTML = `<div class="prose"><h1>No encontramos este evento</h1>
        <p>Puede que ya no esté en la agenda.</p><p><a class="btn btn-primary" href="agenda.html">Ver la agenda</a></p></div>`;
      return;
    }
    document.title = `${esc(e.titulo)} · D8 Sorkuntza Faktoria`;
    const filas = [['Fecha', fechaLarga(e)], ['Lugar', e.lugar], ['Hora', e.hora], ['Precio', e.precio]]
      .filter(f => f[1]).map(f => `<dt>${f[0]}</dt><dd>${esc(f[1])}</dd>`).join('');
    $('evento').innerHTML = `
      <img class="evento-cartel" src="${esc(e.cartel)}" data-fb="${esc(e.cartelFb)}" alt="Cartel de ${esc(e.titulo)}">
      <div class="evento-info">
        <a class="tag" href="agenda.html?cat=${encodeURIComponent(e.categoria)}">${esc(e.categoria)}</a>
        <h1>${esc(e.titulo)}</h1>
        ${esPasado(e) ? '<p class="aviso">Este evento ya ha tenido lugar.</p>' : ''}
        ${e.descripcion.map(p => `<p>${esc(p)}</p>`).join('') ||
          '<p>Estamos preparando la información de este evento. Para cualquier consulta, escríbenos a <a href="mailto:info@d8sf.eus">info@d8sf.eus</a>.</p>'}
        <dl class="detalles"><dt>Fecha</dt><dd>${fechaLarga(e)}</dd>${filas.replace(/<dt>Fecha<\/dt><dd>[^<]*<\/dd>/, '')}</dl>
        ${/^https?:\/\//.test(e.entradas || '') && !esPasado(e) ? `<a class="btn btn-primary" href="${esc(e.entradas)}">Comprar entradas</a>` : ''}
        <p><a class="text-link" href="agenda.html">Volver a la agenda</a></p>
      </div>`;
  }
})();
