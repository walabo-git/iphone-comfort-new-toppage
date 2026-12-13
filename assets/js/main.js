"use strict";
// 相談セクション：PCはタブ、SPは独立したアコーディオン
(() => {
  const root = document.querySelector('#consult');
  if (!root) return;
  const list = root.querySelector('.consult__tabs');
  const items = [...root.querySelectorAll('.consult__item')];
  const buttons = items.map(item => item.querySelector('button'));
  const panels = items.map(item => item.querySelector('.consult__panel'));
  const media = window.matchMedia('(min-width: 751px)');
  let active = 0;
  const opened = [true, false, false];
  function render() {
    const pc = media.matches;
    list.hidden = !pc;
    buttons.forEach((button, i) => {
      const open = pc ? i === active : opened[i];
      if (pc) {
        list.append(button);
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', String(open));
        button.removeAttribute('aria-expanded');
        button.tabIndex = open ? 0 : -1;
      } else {
        items[i].prepend(button);
        button.removeAttribute('role');
        button.removeAttribute('aria-selected');
        button.removeAttribute('tabindex');
        button.setAttribute('aria-expanded', String(open));
      }
      panels[i].hidden = !open;
      panels[i].setAttribute('role', pc ? 'tabpanel' : 'region');
      items[i].classList.toggle('is-open', open);
    });
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      if (media.matches) active = i;
      else opened[i] = !opened[i];
      render();
      button.focus({preventScroll: true});
    });
    button.addEventListener('keydown', event => {
      if (!media.matches || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      active = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (i + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      render();
      buttons[active].focus();
    });
  });
  media.addEventListener('change', render);
  render();
})();
