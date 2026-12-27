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
  const articles = filters.parentElement.querySelectorAll('[data-type]');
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
  const slider = calculator.querySelector('#share');
  const cost = calculator.querySelector('#cost');
  const saved = calculator.querySelector('#saved');
  const money = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
  function update() {
    const hours = saved.valueAsNumber * slider.valueAsNumber / 100;
    const percentage = slider.value + '%';
    slider.setAttribute('aria-valuetext', percentage);
    calculator.querySelector('#percent').textContent = percentage;
    calculator.querySelector('#hours').textContent = saved.validity.valid
      ? hours.toLocaleString('en-US', {maximumFractionDigits: 2}) : '—';
    let rate = '—';
    if (saved.validity.valid && cost.validity.valid) {
      if (hours > 0) rate = money.format(cost.valueAsNumber / hours);
      else if (cost.valueAsNumber > 0) rate = 'No return';
    }
    calculator.querySelector('#rate').textContent = rate;
  }
  calculator.addEventListener('input', update);
  update();
}

for (const button of document.querySelectorAll('[data-copy-url]')) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const url = button.dataset.copyUrl;
    const status = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Copied';
      setTimeout(() => { status.textContent = ''; }, 2500);
    } catch {
      const field = document.createElement('input');
      field.readOnly = true;
      field.value = url;
      field.setAttribute('aria-label', 'Copy this article link');
      status.replaceChildren(field);
      field.select();
    }
  });
}
