const menu = document.querySelector('.mobile-menu');
const headerNavigation = document.querySelector('#header-navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  setMenuOpen(open);
});
function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  headerNavigation.classList.toggle('open', open);
}
headerNavigation.addEventListener('click', event => {
  if (event.target.closest('a, [data-quote]')) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menu.focus();
  }
});
const dialog = document.querySelector('#quote');
const form = document.querySelector('#quote-form');
const quoteContext = document.querySelector('#quote-context');
const quoteTitle = document.querySelector('#quote-title');
const quoteStatus = document.querySelector('#quote-status');
const quoteDemoNote = quoteStatus.textContent;
document.addEventListener('click', event => {
  const button = event.target.closest('[data-quote]');
  if (!button) return;
  form.reset();
  const country = button.dataset.quote || '';
  form.elements.country.value = country;
  const model = button.dataset.model || '';
  form.elements.model.value = model;
  quoteTitle.textContent = model ? 'Рассчитать похожий автомобиль' : 'Рассчитать стоимость под ключ';
  const context = model ? 'Автомобиль из портфолио · ' + model : '';
  const quoteDetails = [context, country].filter(Boolean).join(' · ');
  quoteContext.hidden = !quoteDetails;
  quoteContext.textContent = quoteDetails;
  quoteStatus.textContent = quoteDemoNote;
  dialog.showModal();
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
form.addEventListener('submit', event => {
  event.preventDefault();
  quoteStatus.textContent = 'Заявка не отправлена. Вы можете связаться с нами по телефону или в мессенджере.';
});

document.addEventListener('submit', event => {
  const request = event.target.closest('[data-home-quote]');
  if (!request) return;
  event.preventDefault();
  request.querySelector('[role="status"]').textContent = 'Заявка не отправлена. Вы можете связаться с нами по телефону или в мессенджере.';
});

document.addEventListener('click', event => {
  const closeButton = event.target.closest('[data-close-company-video]');
  if (closeButton) {
    closeButton.closest('dialog').close();
    return;
  }
  const trigger = event.target.closest('[data-open-company-video], [data-review-title]');
  if (!trigger || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const overlay = document.getElementById(trigger.getAttribute('aria-controls'));
  if (typeof overlay?.showModal !== 'function' || overlay.open) return;
  event.preventDefault();
  const frame = overlay.querySelector('.company-video-frame');
  const player = document.createElement('iframe');
  const heading = document.getElementById(overlay.getAttribute('aria-labelledby'));
  let playerUrl = frame.dataset.playerUrl;
  if (trigger.dataset.reviewTitle) {
    heading.textContent = trigger.dataset.reviewTitle;
    overlay.querySelector('.company-video-source a').href = trigger.href;
    playerUrl = trigger.href + '?autoplay=1';
  }
  player.title = heading.textContent;
  player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  player.allowFullscreen = true;
  overlay.addEventListener('close', () => player.remove(), { once: true });
  overlay.showModal();
  player.src = playerUrl;
  frame.append(player);
});
