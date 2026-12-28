(() => {
'use strict';
const section = document.getElementById('opiniones');
if (!section) return;
section.setAttribute('aria-labelledby','opiniones-title');
section.innerHTML = `<div class="wrap block">
<div class="between reviewhead"><div><div class="kicker">Reseñas del aula</div><h2 id="opiniones-title">Lo que dicen los alumnos</h2></div><div hidden class="flex rating"><b class="bigscore" id="reviewTotal"></b><div><span class="stars" role="img">★★★★★<b style="width:0%">★★★★★</b></span><small id="reviewSub"></small></div></div></div>
<div class="reviewgrid" id="reviewgrid" aria-live="polite"><p class="faint">Cargando opiniones…</p></div><p class="hint faint">¿Ya eres alumno? <a href="aula/" target="_blank" rel="noopener" class="detailsbtn">Deja tu opinión en el aula</a></p>
<div class="wahead" id="opiniones-wsp"><h3>Mensajes de WhatsApp</h3><p class="sub">Así recibieron las clases por Google Drive algunos de nuestros primeros alumnos. Toca una captura para ampliarla.</p></div>
<div class="gallery">
<button class="wacard" type="button" aria-haspopup="dialog"><span class="frame"><img loading="lazy" decoding="async" style="object-position:50% 48%" alt="Clase de uso del multitester" src="assets/alumnos/alumno1.webp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15"/></svg></span><span class="descr">“Se ve super… Muchas gracias!!!”<small>Clase de uso del multitester</small></span></button>
<button class="wacard" type="button" aria-haspopup="dialog"><span class="frame"><img loading="lazy" decoding="async" style="object-position:50% 65%" alt="Acceso desde el celular" src="assets/alumnos/alumno2.webp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15"/></svg></span><span class="descr">Acceso desde el celular<small>Carpetas del curso en Drive</small></span></button>
<button class="wacard" type="button" aria-haspopup="dialog"><span class="frame"><img loading="lazy" decoding="async" style="object-position:50% 62%" alt="Biblioteca completa en Drive" src="assets/alumnos/alumno3.webp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15"/></svg></span><span class="descr">“Ese es”<small>Biblioteca completa en Drive</small></span></button></div></div>
<dialog id="reviewPhoto" aria-labelledby="reviewPhotoTitle">
  <div class="dialogTop"><b id="reviewPhotoTitle"></b><button type="button" aria-label="Cerrar captura"><svg aria-hidden="true"><use href="#close"/></svg></button></div>
  <img alt="">
</dialog>`;
const photo = section.querySelector('dialog');
const picture = photo.querySelector('img');
section.querySelectorAll('.wacard').forEach(card => {
  card.addEventListener('click', () => {
    const image = card.querySelector('img');
    picture.src = image.src;
    picture.alt = image.alt;
    photo.querySelector('b').textContent = image.alt;
    photo.showModal();
  });
});
photo.querySelector('button').onclick = () => photo.close();
photo.addEventListener('click', event => {
  if (event.target !== photo) return;
  const box = photo.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) photo.close();
});

function reveal(nodes) {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    let index = 0;
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!target.animate || document.documentElement.classList.contains('quiet')) continue;
      target.animate([{opacity:.1, transform:'translateY(23px)'}, {opacity:1, transform:'none'}], {
        duration:610, delay:Math.min(index++,3)*65, easing:'cubic-bezier(.18,.8,.2,1)', fill:'backwards'
      });
    }
  }, {threshold:.05});
  Array.from(nodes).forEach(node=>observer.observe(node));
}
reveal(section.querySelectorAll('.wacard,.wahead'));

function renderV2Reviews(list) {
  const grid = document.getElementById('reviewgrid');
  if (!grid) return;
  const rows = (list || []).filter(r =>
    r?.sitio === 'calefon' && r.aprobada === true &&
    Number.isInteger(+r.stars) && +r.stars >= 1 && +r.stars <= 5
  ).sort((a,b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
  const n = rows.length;
  const mean = n ? rows.reduce((sum, r) => sum + Number(r.stars), 0) / n : 0;
  const score = n ? mean.toFixed(1).replace('.', ',') : '';
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText('reviewTotal', score);
  setText('reviewSub', n ? n + (n === 1 ? ' opinión verificada' : ' opiniones verificadas') : '');
  const badge = document.getElementById('heroRating');
  if (badge) {
    badge.hidden = !n;
    badge.textContent = n ? '★ ' + score + ' · ' + n + (n === 1 ? ' reseña' : ' reseñas') : '';
  }
  section.querySelector('.rating').hidden = !n;
  section.querySelector('.rating .stars b').style.width = (mean * 20) + '%';
  section.querySelector('.rating .stars').setAttribute('aria-label', score + ' sobre 5');
  const el = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null) node.textContent = String(value);
    return node;
  };
  if (!n) {
    const notice = el('p', 'sub', list ? 'Aún no hay reseñas publicadas.' : 'No se pudieron cargar las reseñas. Vuelve a intentarlo más tarde.');
    notice.style.gridColumn = '1 / -1';
    grid.replaceChildren(notice);
    return;
  }
  const visible = rows.slice(0, 12);
  // The double-height card can accommodate the longest of the latest comments.
  const length = r => String(r.text ?? '').length;
  const featured = visible.reduce((a, b) => length(b) > length(a) ? b : a);
  visible.unshift(visible.splice(visible.indexOf(featured), 1)[0]);
  grid.replaceChildren(...visible.map(r => {
    const name = String(r.name ?? '').trim() || 'Alumno';
    const initials = name.split(/\s+/).slice(0, 2).map(s => Array.from(s)[0]).join('').toUpperCase();
    const card = el('article', 'review');
    card.style.overflowWrap = 'anywhere';
    const content = el('div');
    const stars = el('span', 'stars', '★★★★★');
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', Number(r.stars) + ' de 5 estrellas');
    const fill = el('b', '', '★★★★★');
    fill.style.width = (Number(r.stars) * 20) + '%';
    stars.append(fill);
    content.append(stars, el('blockquote', '', r.text));
    const user = el('div', 'user');
    const details = el('div');
    const verify = el('span', 'verify');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    use.setAttribute('href', '#shield');
    svg.setAttribute('aria-hidden', 'true');
    svg.append(use);
    verify.append(svg, ' Alumno verificado');
    details.append(el('b', '', name), verify);
    user.append(el('span', 'avatar', initials), details);
    card.append(content, user);
    return card;
  }));
  reveal(grid.children);
}

(async()=>{
  try {
    const [{db},{collection,query,where,onSnapshot}]=await Promise.all([
      import("../js/firebase.js"),
      import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js")
    ]);
    const approved=query(collection(db,'resenas'),where('aprobada','==',true),where('sitio','==','calefon'));
    onSnapshot(approved,snap=>renderV2Reviews(snap.docs.map(doc=>doc.data())),()=>renderV2Reviews(null));
  }catch(err){renderV2Reviews(null)}
})();
})();
