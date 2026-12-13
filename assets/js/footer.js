(() => {
  const desktop = window.matchMedia('(min-width: 751px)');
  document.querySelectorAll('.footer__inner').forEach(inner => {
    const list = inner.querySelector('.footer__stores');
    if (!list) return;
    const group = list.closest('.footer__group');
    let frame;
    function layout() {
      inner.classList.remove('is-footer-stacked');
      const count = list.children.length;
      if (!desktop.matches || !count) {
        list.style.removeProperty('--footer-rows');
        if (list.scrollWidth > inner.clientWidth) inner.classList.add('is-footer-stacked');
        return;
      }
      const siblings = [...inner.children].filter(el => el !== group);
      const gap = parseFloat(getComputedStyle(inner).columnGap) || 0;
      const available = inner.clientWidth - siblings.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) - gap * siblings.length;
      const candidates = count > 8 ? [3, 2] : count > 4 ? [2] : [1];
      for (const columns of candidates) {
        list.style.setProperty('--footer-rows', Math.ceil(count / columns));
        if (list.scrollWidth <= available + 1 && group.getBoundingClientRect().width <= available + 1) return;
      }
      inner.classList.add('is-footer-stacked');
      list.style.setProperty('--footer-rows', count);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layout);
    }
    window.addEventListener('resize', schedule);
    new MutationObserver(schedule).observe(list, {childList: true, subtree: true, characterData: true});
    if (document.fonts) document.fonts.ready.then(schedule);
    layout();
  });
})();
