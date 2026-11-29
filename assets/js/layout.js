const masthead = document.querySelector('.masthead');
const sidebar = document.querySelector('.sidebar');
const footer = document.querySelector('.page__footer');
const follow = sidebar.querySelector('button');
const links = document.getElementById('author-links');

function syncLayout() {
  const mastheadHeight = getComputedStyle(masthead).height;
  document.body.style.paddingTop = mastheadHeight;
  sidebar.style.paddingTop = follow.getClientRects().length ? '' : mastheadHeight;

  const style = getComputedStyle(footer);
  const footerSpace = footer.getBoundingClientRect().height
    + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
  document.body.style.marginBottom = footerSpace + 'px';
}

follow.addEventListener('click', () => {
  const opening = getComputedStyle(links).display === 'none';
  links.style.display = opening ? 'block' : 'none';
  follow.classList.toggle('open', opening);
  follow.setAttribute('aria-expanded', String(opening));
  if (opening) links.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
});

window.addEventListener('resize', () => {
  if (!follow.getClientRects().length) {
    links.style.display = '';
    follow.classList.remove('open');
    follow.setAttribute('aria-expanded', 'false');
  }
  syncLayout();
});
syncLayout();
