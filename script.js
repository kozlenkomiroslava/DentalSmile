// ---------- Мобільне меню ----------
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');

function toggleMenu(open) {
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
}

burger.addEventListener('click', () => {
  const isOpen = document.body.classList.contains('menu-open');
  toggleMenu(!isOpen);
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    toggleMenu(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    toggleMenu(false);
  }
});

matchMedia('(min-width: 1200px)').addEventListener('change', () => {
  toggleMenu(false);
});

// ---------- Слайдер послуг ----------
const cards = document.querySelectorAll('.card');
let active = 0;

function showCard(index) {
  active = (index + cards.length) % cards.length;
  const prev = (active - 1 + cards.length) % cards.length;
  const next = (active + 1) % cards.length;

  cards.forEach((card, i) => {
    card.classList.toggle('is-active', i === active);
    card.classList.toggle('is-prev', i === prev);
    card.classList.toggle('is-next', i === next);
  });
}

document.querySelector('.arrow--prev').addEventListener('click', () => {
  showCard(active - 1);
});

document.querySelector('.arrow--next').addEventListener('click', () => {
  showCard(active + 1);
});

showCard(0);

// ---------- До / Після ----------
document.querySelectorAll('.compare input').forEach((input) => {
  input.addEventListener('input', () => {
    input.parentElement.style.setProperty('--pos', input.value + '%');
  });
});

// ---------- Форма запису ----------
// Встав сюди адресу свого Cloudflare Worker
const WORKER_URL = '';

const modal = document.querySelector('.modal');
const form = document.querySelector('.form');
const formStatus = document.querySelector('.form__status');
const submitButton = form.querySelector('button');

document.querySelectorAll('a.btn').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    formStatus.textContent = '';
    modal.showModal();
  });
});

document.querySelector('.modal__close').addEventListener('click', () => {
  modal.close();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!WORKER_URL) {
    formStatus.textContent = 'Форма ще не підключена.';
    return;
  }

  submitButton.disabled = true;
  formStatus.textContent = 'Надсилаємо…';

  try {
    const response = await fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });

    if (!response.ok) {
      throw new Error(response.status);
    }

    form.reset();
    formStatus.textContent = 'Дякуємо! Ми вам зателефонуємо.';
  } catch (error) {
    formStatus.textContent = 'Не вдалося надіслати. Спробуйте ще раз.';
  } finally {
    submitButton.disabled = false;
  }
});