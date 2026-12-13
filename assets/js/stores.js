"use strict";
// 店舗写真スライダー
(() => {
  const root = document.querySelector('.store-gallery');
  if (!root || typeof Swiper === 'undefined') return;
  const track = root.querySelector('.store-gallery__track');
  const dots = [...root.querySelectorAll('[data-slide-to]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let hovered = false;
  const syncDots = swiper => {
    dots.forEach((dot, i) => {
      if (i === swiper.realIndex) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };
  const swiper = new Swiper(track, {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 0,
    speed: reduced.matches ? 0 : 600,
    effect: 'slide',
    autoplay: { delay: 3500, disableOnInteraction: false },
    navigation: {
      prevEl: root.querySelector('.store-gallery__prev'),
      nextEl: root.querySelector('.store-gallery__next'),
    },
    on: { init: syncDots, realIndexChange: syncDots },
  });
  const syncAutoplay = () => {
    swiper.params.speed = reduced.matches ? 0 : 600;
    if (reduced.matches || document.hidden || hovered || root.contains(document.activeElement)) {
      swiper.autoplay.stop();
    } else if (!swiper.autoplay.running) {
      swiper.autoplay.start();
    }
  };
  dots.forEach(dot => dot.addEventListener('click', () => {
    swiper.slideToLoop(Number(dot.dataset.slideTo));
    syncAutoplay();
  }));
  root.addEventListener('mouseenter', () => { hovered = true; syncAutoplay(); });
  root.addEventListener('mouseleave', () => { hovered = false; syncAutoplay(); });
  root.addEventListener('focusin', syncAutoplay);
  root.addEventListener('focusout', () => requestAnimationFrame(syncAutoplay));
  document.addEventListener('visibilitychange', syncAutoplay);
  reduced.addEventListener('change', syncAutoplay);
  syncAutoplay();
})();

// 店舗絞り込み：地域はOR、条件はAND
(() => {
  const form = document.querySelector('#store-filter');
  const results = document.querySelector('#store-results');
  if (!form || !results) return;
  const update = () => {
    const selected = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
    const regions = selected('region');
    const features = selected('feature');
    let count = 0;
    results.querySelectorAll('.store-card').forEach(card => {
      const available = (card.dataset.features || '').split(/\s+/);
      const match = (!regions.length || regions.includes(card.dataset.region)) && features.every(feature => available.includes(feature));
      card.hidden = !match;
      if (match) count++;
    });
    document.querySelector('#store-count').textContent = count;
    document.querySelector('#store-empty').hidden = count !== 0;
    form.querySelector('[type="reset"]').disabled = !regions.length && !features.length;
  };
  form.addEventListener('change', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  update();
})();
