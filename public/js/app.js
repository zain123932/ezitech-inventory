const searchInput = document.getElementById("productSearch");
const tableBody = document.querySelector("#productsTable tbody");
const noResults = document.getElementById("noResults");

if (searchInput && tableBody) {
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.trim().toLowerCase();
    let visibleRows = 0;

    tableBody.querySelectorAll("tr").forEach((row) => {
      const matches = row.textContent.toLowerCase().includes(term);
      row.classList.toggle("d-none", !matches);
      if (matches) visibleRows += 1;
    });

    noResults.classList.toggle("d-none", visibleRows !== 0);
  });
}