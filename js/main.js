{
  // Menú móvil
  const nav = document.getElementById('nav'), menu = document.getElementById('menu');
  if (menu) menu.addEventListener('click', () => {
    const o = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', o);
  });

  // Año del pie de página
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Galería: filtros y visor
  const gal = document.getElementById('gal'), fl = document.getElementById('filters');
  if (gal) {
    const figs = [...gal.querySelectorAll('figure')];
    if (fl) fl.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      fl.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      figs.forEach(f => f.hidden = !(b.dataset.c === 'Todos' || f.dataset.c === b.dataset.c));
    });
    const lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lbc = document.getElementById('lbc');
    let cur = 0;
    const show = i => {
      const vis = figs.filter(f => !f.hidden);
      cur = (i + vis.length) % vis.length;
      const im = vis[cur].querySelector('img');
      lbi.src = im.src; lbi.alt = im.alt; lbc.textContent = im.alt;
    };
    const open = f => {
      show(figs.filter(x => !x.hidden).indexOf(f));
      if (lb.showModal) lb.showModal();
    };
    gal.addEventListener('click', e => { const f = e.target.closest('figure'); if (f) open(f); });
    gal.addEventListener('keydown', e => {
      const f = e.target.closest('figure');
      if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(f); }
    });
    lb.querySelector('.x').addEventListener('click', () => lb.close());
    lb.querySelector('.pv').addEventListener('click', () => show(cur - 1));
    lb.querySelector('.nx').addEventListener('click', () => show(cur + 1));
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  // Formulario de cotización: arma el mensaje y lo abre en WhatsApp
  const form = document.getElementById('form');
  if (form) {
    const sel = document.getElementById('f-svc'), ok = document.getElementById('ok');
    let pre = null;
    try { pre = new URLSearchParams(location.search).get('servicio'); } catch (e) {}
    if (pre) [...sel.options].forEach(o => { if (o.text === pre) sel.value = o.text; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = id => document.getElementById(id).value.trim();
      ok.style.display = 'block';
      if (!v('f-name') || !v('f-msg')) { ok.textContent = 'Por favor escriba su nombre y lo que necesita.'; return; }
      const svc = sel.selectedIndex > 0 ? sel.value : '';
      const txt = `Hola Electroconsul, soy ${v('f-name')}${v('f-co') ? ' (' + v('f-co') + ')' : ''}.`
        + (svc ? `\nServicio: ${svc}` : '') + `\n${v('f-msg')}`
        + (v('f-tel') ? `\nMi teléfono: ${v('f-tel')}` : '');
      const url = 'https://wa.me/50496096219?text=' + encodeURIComponent(txt);
      const w = window.open(url, '_blank', 'noopener');
      ok.textContent = w ? 'Abrimos WhatsApp con su solicitud. Si no se abrió, ' : 'Para enviar su solicitud, ';
      const a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'toque aquí';
      ok.append(a, '.');
    });
  }
}
