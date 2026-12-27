// The document, links and reading list work without JavaScript.
const menu = document.querySelector('.mobile');
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (menu.open && event.key === 'Escape') {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const filters = document.querySelector('[data-filters]');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const articles = document.querySelectorAll('[data-type]');
  function select() {
    const active = buttons.find(b => '#' + b.value === location.hash) || buttons[0];
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === active));
    }
    for (const article of articles) {
      article.hidden = active.value !== 'all' && article.dataset.type !== active.value;
    }
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      history.replaceState(null, '', '#' + button.value);
      select();
    });
  }
  window.addEventListener('hashchange', select);
  filters.hidden = false;
  select();
}

const calculator = document.querySelector('[data-calculator]');
if (calculator) {
  const slider = calculator.querySelector('input');
  function update() {
    const hours = 350 * slider.valueAsNumber / 100;
    const percentage = slider.value + '%';
    slider.setAttribute('aria-valuetext', percentage);
    calculator.querySelector('#percent').textContent = percentage;
    calculator.querySelector('#hours').textContent = hours;
    calculator.querySelector('#rate').textContent = hours ? '$' + (9000 / hours).toFixed(2) : 'No return';
  }
  slider.addEventListener('input', update);
  update();
}
