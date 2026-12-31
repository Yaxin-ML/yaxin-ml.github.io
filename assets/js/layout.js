(() => {
  const header = document.querySelector('.masthead');
  const follow = document.querySelector('.author__urls-wrapper button');
  const toggle = document.querySelector('.site-toggle');
  const back = document.querySelector('.back-top');
  const links = [...document.querySelectorAll('#site-links a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const menus = [toggle, follow];

  function setOpen(button, value) {
    button.setAttribute('aria-expanded', String(value));
  }
  menus.forEach(button => {
    button.addEventListener('click', () => {
      const opening = button.getAttribute('aria-expanded') !== 'true';
      menus.forEach(other => setOpen(other, other === button && opening));
    });
  });
  document.addEventListener('click', event => {
    if (event.target.closest('a') || !menus.some(b => b.contains(event.target))) {
      menus.forEach(b => setOpen(b, false));
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    for (const b of menus) {
      if (b.getAttribute('aria-expanded') === 'true') {
        setOpen(b, false);
        b.focus();
      }
    }
  });
  document.addEventListener('focusin', event => {
    menus.forEach(b => {
      if (!b.parentElement.contains(event.target)) setOpen(b, false);
    });
  });

  let scheduled = false;
  function update() {
    scheduled = false;
    const line = header.getBoundingClientRect().bottom + 42;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line || atBottom) current = section;
    }
    links.forEach((link, i) => {
      if (sections[i] === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    back.hidden = window.scrollY <= 600;
  }
  function schedule() {
    if (!scheduled) requestAnimationFrame(update);
    scheduled = true;
  }
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', () => {
    menus.forEach(b => setOpen(b, false));
    schedule();
  });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.querySelector('main'));
  update();
})();
