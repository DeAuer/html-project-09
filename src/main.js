const modal = document.querySelector('.mobile-menu');
const burger = document.querySelector('.button-menu');
const closeBtn = document.querySelector('.close-menu-btn');
const nav = modal.querySelectorAll('.nav-link');
const cta = document.querySelector('.menu-cta');
const desktopMedia = window.matchMedia('(min-width: 1440px)');
const focusableElements = modal.querySelectorAll(
  'a[href], button:not(:disabled)'
);

/* Ще додамо Focus Trap */

const firstFocusable = focusableElements[0];

const lastFocusable = focusableElements[focusableElements.length - 1];

/* До поки немає бургера в хедері ставимо ? щоб уникнути помилки */

function openMenu() {
  modal.classList.add('is-open');
  document.body.classList.add('no-scroll');
  burger?.setAttribute('aria-expanded', 'true');
  closeBtn.focus();
}

function closeMenu(returnFocus = true) {
  modal.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
  burger?.setAttribute('aria-expanded', 'false');

  if (returnFocus) {
    burger?.focus();
  }
}

burger?.addEventListener('click', openMenu);

closeBtn.addEventListener('click', () => closeMenu());

/*нав лінків декілька, тому проходимось по кожному*/

nav.forEach(link => {
  link.addEventListener('click', () => closeMenu(false));
});

cta.addEventListener('click', () => closeMenu(false));

/* Додамо логіку закриття модального вікна по тицялці Escape та зробимо FocusTrap
щоб Юзвірі не вибирали через Tab інші елементи в body */

document.addEventListener('keydown', event => {
  if (!modal.classList.contains('is-open')) {
    return;
  }

  if (event.key === 'Escape') {
    closeMenu();
    return;
  }

  if (event.key === 'Tab') {
    if (event.shiftKey && document.activeElement === firstFocusable) {
      event.preventDefault();
      lastFocusable.focus();
    } else if (!event.shiftKey && document.activeElement === lastFocusable) {
      event.preventDefault();
      firstFocusable.focus();
    }
  }
});

/* Додамо закриття вікна коли змінюється ширина екрану, а клас is-open все ще є */

desktopMedia.addEventListener('change', event => {
  if (event.matches && modal.classList.contains('is-open')) {
    closeMenu(false);
  }
});
