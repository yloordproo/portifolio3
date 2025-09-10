/* ==========================================================
   MENU + SCROLL + ATIVO + HAMBÚRGUER + ORÇAMENTO (MOBILE)
   ========================================================== */
const HEADER_OFFSET = 120;

const btnHamburguer = document.querySelector('.hamburger');
const menu          = document.getElementById('menu');
const sections      = Array.from(document.querySelectorAll('section'));
const ctaOrc        = document.querySelector('.contato a[href="#orcamento"]');

/* ---------- helpers ---------- */
function getMenuLinks() {
  return document.querySelectorAll('.menu a[href^="#"]'); // sempre atualiza (inclui o injetado)
}

function clearActives() {
  getMenuLinks().forEach(a => a.classList.remove('active'));
  if (ctaOrc) ctaOrc.classList.remove('active');
}

function setActiveById(id) {
  clearActives();
  const link = document.querySelector(`.menu a[href="#${id}"]`);
  if (link) link.classList.add('active');
  if (id === 'orcamento' && ctaOrc) ctaOrc.classList.add('active');
}

function setMenu(open) {
  if (!menu) return;
  menu.classList.toggle('open', open);
  if (btnHamburguer) btnHamburguer.setAttribute('aria-expanded', String(open));
}

function smoothScrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });
  history.pushState(null, '', `#${id}`);
  setActiveById(id);
}

/* ---------- handler p/ links do menu ---------- */
function attachMenuHandler(a) {
  a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    smoothScrollToId(id);
    setMenu(false); // fecha no mobile
  });
}

/* ---------- injeta "ORÇAMENTO" só no mobile ---------- */
function ensureBudgetMenuItem() {
  const list = menu?.querySelector('ul');
  if (!list) return;

  const exists = !!list.querySelector('a[href="#orcamento"]');
  const shouldBeInMenu = window.innerWidth <= 900; // só mobile

  if (shouldBeInMenu && !exists) {
    const li = document.createElement('li');
    li.dataset.added = 'orcamento';
    const a = document.createElement('a');
    a.href = '#orcamento';
    a.textContent = 'ORÇAMENTO';
    li.appendChild(a);
    list.appendChild(li);
    attachMenuHandler(a); // comportamento igual aos outros
  } else if (!shouldBeInMenu) {
    // remove apenas se foi adicionado por este script
    const li = list.querySelector('li[data-added="orcamento"]');
    if (li) li.remove();
  }
}

/* ---------- botão CTA "Orçamento" (fora do menu) ---------- */
if (ctaOrc) {
  ctaOrc.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScrollToId('orcamento');
  });
}

/* ---------- ativa link conforme scroll ---------- */
function updateActiveOnScroll() {
  const pos = window.scrollY + HEADER_OFFSET;
  let currentId = sections[0]?.id || 'home';
  for (const sec of sections) {
    if (pos >= sec.offsetTop) currentId = sec.id;
  }
  setActiveById(currentId);
}

/* ---------- hambúrguer ---------- */
if (btnHamburguer && menu) {
  btnHamburguer.addEventListener('click', () => {
    const willOpen = !menu.classList.contains('open');
    setMenu(willOpen);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('open')) return;
    const inside = menu.contains(e.target) || btnHamburguer.contains(e.target);
    if (!inside) setMenu(false);
  });
}

/* ---------- inicialização ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // handlers para os links já existentes
  getMenuLinks().forEach(attachMenuHandler);

  // injeta orçamento no mobile
  ensureBudgetMenuItem();

  // estado ativo inicial
  const initialHash = location.hash.replace('#', '');
  if (initialHash && document.getElementById(initialHash)) {
    setActiveById(initialHash);
  } else {
    updateActiveOnScroll();
  }

  if (btnHamburguer) btnHamburguer.setAttribute('aria-expanded', 'false');
});

// atualiza ativo no scroll e reavalia menu mobile no resize
window.addEventListener('scroll', updateActiveOnScroll);
window.addEventListener('resize', ensureBudgetMenuItem);


// formulario ok 




