const body = document.body;
const drawer = document.querySelector('#drawer');
const menuBtn = document.querySelector('#menuBtn');
const closeMenuEls = document.querySelectorAll('[data-close-menu]');
const navLinks = document.querySelectorAll('[data-nav-link]');
const bottomLinks = document.querySelectorAll('.bottom-nav [data-nav-link]');
const pageSections = document.querySelectorAll('.page-section');

function openMenu() {
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  body.classList.add('menu-open');
}

function closeMenu() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  body.classList.remove('menu-open');
}

function setActivePage(page) {
  if (!page || page === 'inicio') {
    pageSections.forEach(section => section.classList.toggle('active', section.dataset.page === 'meus-boloes'));
  } else {
    pageSections.forEach(section => section.classList.toggle('active', section.dataset.page === page));
  }

  bottomLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.pageTarget === page || (!page && link.dataset.pageTarget === 'inicio'));
  });
}

menuBtn.addEventListener('click', openMenu);
closeMenuEls.forEach(el => el.addEventListener('click', closeMenu));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    const target = link.getAttribute('href')?.replace('#', '');
    const isPage = ['inicio', 'bolao-dia', 'meus-boloes', 'ranking', 'perfil'].includes(target);

    if (isPage) {
      event.preventDefault();
      setActivePage(target);
      closeMenu();
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${target}`);
    }
  });
});

function startCountdown() {
  let totalSeconds = (2 * 60 * 60) + (14 * 60) + 32;
  const countdownEls = document.querySelectorAll('[data-countdown]');

  setInterval(() => {
    if (totalSeconds <= 0) return;
    totalSeconds -= 1;

    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');

    countdownEls.forEach(el => {
      el.textContent = `${hours}:${minutes}:${seconds}`;
    });
  }, 1000);
}

const initialHash = window.location.hash.replace('#', '');
setActivePage(initialHash || 'meus-boloes');
startCountdown();
