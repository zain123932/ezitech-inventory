document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('productSearch');
  const filterButton = document.getElementById('lowStockFilter');
  const table = document.getElementById('productsTable');
  const noResults = document.getElementById('noSearchResults');
  if (!table) return;

  let lowStockOnly = false;
  const rows = Array.from(table.querySelectorAll('tbody tr'));

  function filterRows() {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    rows.forEach(row => {
      const matchesSearch = row.textContent.toLowerCase().includes(query);
      const matchesStock = !lowStockOnly || Number(row.dataset.quantity) < 10;
      const show = matchesSearch && matchesStock;
      row.classList.toggle('d-none', !show);
      if (show) visible++;
    });
    noResults?.classList.toggle('d-none', visible !== 0);
  }

  search?.addEventListener('input', filterRows);
  filterButton?.addEventListener('click', () => {
    lowStockOnly = !lowStockOnly;
    filterButton.classList.toggle('active', lowStockOnly);
    filterButton.setAttribute('aria-pressed', String(lowStockOnly));
    filterRows();
  });
});
