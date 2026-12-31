(function () {
  document.querySelectorAll('[data-paginate]').forEach(function (pager) {
    const pageSize = Number(pager.dataset.pageSize);
    const list = document.getElementById(pager.dataset.paginate);
    const heading = document.getElementById(list.getAttribute('aria-labelledby')) || list;
    const items = Array.from(list.children);
    const totalPages = Math.ceil(items.length / pageSize);
    if (totalPages <= 1) return;

    const previous = pager.querySelector('[data-prev]');
    const next = pager.querySelector('[data-next]');
    const status = pager.querySelector('.news-page-info');
    let page = 1;

    function showPage(number, navigate) {
      page = number;
      const start = (page - 1) * pageSize;
      items.forEach(function (item, index) {
        item.hidden = index < start || index >= start + pageSize;
      });
      status.textContent = 'Page ' + page + ' / ' + totalPages;
      previous.disabled = page === 1;
      next.disabled = page === totalPages;
      if (!navigate) return;
      list.setAttribute('tabindex', '-1');
      list.focus({preventScroll: true});
      heading.scrollIntoView({block: 'nearest'});
    }
    previous.addEventListener('click', function () { showPage(page - 1, true); });
    next.addEventListener('click', function () { showPage(page + 1, true); });
    showPage(1, false);
    pager.hidden = false;
  });
  document.documentElement.classList.remove('paging-pending');
})();
