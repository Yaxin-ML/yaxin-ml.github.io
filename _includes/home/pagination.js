(function () {
  const pageSize = 3;

  document.querySelectorAll('[data-paginate]').forEach(function (pager) {
    const list = document.getElementById(pager.dataset.paginate);
    const items = Array.from(list.children);
    const totalPages = Math.ceil(items.length / pageSize);
    if (totalPages === 0) return;

    const previous = pager.querySelector('[data-prev]');
    const next = pager.querySelector('[data-next]');
    const status = pager.querySelector('.news-page-info');
    let page = 1;

    function showPage(number) {
      page = number;
      const start = (page - 1) * pageSize;
      items.forEach(function (item, index) {
        item.hidden = index < start || index >= start + pageSize;
      });

      status.textContent = 'Page ' + page + ' / ' + totalPages;
      previous.disabled = page === 1;
      next.disabled = page === totalPages;
    }

    previous.addEventListener('click', function () { showPage(page - 1); });
    next.addEventListener('click', function () { showPage(page + 1); });
    showPage(1);
    pager.hidden = false;
  });
})();
