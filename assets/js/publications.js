(() => {
  const viewer = document.getElementById('figure-viewer');
  const canvas = viewer.querySelector('.figure-canvas');
  const figure = canvas.querySelector('img');
  const caption = viewer.querySelector('#figure-caption');

  function showFigure(button) {
    const image = button.querySelector('img');
    if (!viewer.showModal) {
      window.open(image.src, '_blank', 'noopener');
      return;
    }
    caption.textContent = button.closest('.pub-card').querySelector('.pub-title').textContent;
    figure.src = image.src;
    figure.alt = image.alt;
    viewer.showModal();
    document.documentElement.classList.add('viewing');
  }
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target === canvas) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('viewing');
    canvas.classList.remove('zoomed');
    figure.removeAttribute('src');
  });
  figure.addEventListener('click', event => {
    const rect = figure.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (canvas.classList.toggle('zoomed')) {
      canvas.scrollLeft = x * figure.clientWidth - canvas.clientWidth / 2;
      canvas.scrollTop = y * figure.clientHeight - canvas.clientHeight / 2;
    }
  });

  async function copyBib(button) {
    const panel = button.closest('.pub-panel');
    const code = panel.querySelector('code');
    const status = panel.querySelector('.copy-status');
    const value = code.textContent;
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) selection.removeAllRanges();
    }
    status.textContent = copied ? 'Copied!' : 'Reference selected. Press Ctrl+C or ⌘C to copy.';
    if (copied) setTimeout(() => { status.textContent = ''; }, 2400);
  }

  document.querySelectorAll('.pub-card').forEach(card => {
    card.querySelector('.pub-thumb').addEventListener('click', event => showFigure(event.currentTarget));
    card.querySelector('.copy-bib').addEventListener('click', event => copyBib(event.currentTarget));
    const tabs = card.querySelectorAll('.pub-links button[aria-controls]');
    tabs.forEach(button => button.addEventListener('click', () => {
      const expanding = button.getAttribute('aria-expanded') === 'false';
      tabs.forEach(other => {
        const open = expanding && other === button;
        other.setAttribute('aria-expanded', String(open));
        const pane = document.getElementById(other.getAttribute('aria-controls'));
        pane.hidden = !open;
      });
      if (expanding && button.getBoundingClientRect().bottom > window.innerHeight - 90) {
        button.closest('.pub-links').scrollIntoView({block: 'start'});
      }
    }));
  });
})();
