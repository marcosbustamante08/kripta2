// Menú mòbil
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
});

// Pestanyes (De què va)
const tabs = [...document.querySelectorAll('[role="tab"]')];
function showTab(tab) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => showTab(tab));
  tab.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') showTab(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') showTab(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});

// Marca el menú segons la secció visible
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      links.forEach(a => a.removeAttribute('aria-current'));
      const a = links.find(l => l.getAttribute('href') === '#' + en.target.id);
      if (a) a.setAttribute('aria-current', 'true');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// Simulació d'atac controlat (només visual, no toca cap sistema)
const runBtn = document.getElementById('demo-run');
const passEl = document.getElementById('demo-pass');
const statusEl = document.getElementById('demo-status');
const barEl = document.getElementById('demo-bar');
const protectEl = document.getElementById('demo-protect');
const guesses = ['123456', 'password', 'admin', 'qwerty', 'letmein', 'admin123', 'welcome1', 'Kripta2026'];
let timer = null;

runBtn.addEventListener('click', () => {
  clearInterval(timer);
  runBtn.disabled = true;
  statusEl.className = 'demo-status';
  barEl.style.width = '0';
  let n = 0;
  const limit = 5;
  timer = setInterval(() => {
    const protect = protectEl.checked;
    const guess = guesses[n];
    n++;
    passEl.value = guess;
    barEl.style.width = (n / guesses.length * 100) + '%';
    statusEl.textContent = 'Intent ' + n + ': ' + guess + ' → incorrecta';
    if (protect && n >= limit) {
      statusEl.textContent = 'Compte bloquejat després de ' + limit + ' intents. L’atac s’ha aturat.';
      statusEl.className = 'demo-status blocked';
      stop();
    } else if (n === guesses.length) {
      statusEl.textContent = 'Contrasenya trobada en ' + n + ' intents: ' + guess + '. Sense protecció, entren.';
      statusEl.className = 'demo-status breach';
      stop();
    }
  }, 600);
});

function stop() { clearInterval(timer); runBtn.disabled = false; }
