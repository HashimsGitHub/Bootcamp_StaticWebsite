// Build one Bootstrap card per product and put them in <div id="cards">
function renderCards(list) {
  const container = document.getElementById("cards");
  container.innerHTML = "";                       // clear old cards
  document.getElementById("noResults").classList.toggle("d-none", list.length > 0);

  list.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";   // 1 per row on phone, 2 on tablet, 3 on desktop
    col.innerHTML = `
      <div class="card h-100">
        <img class="card-img-top" alt="">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title"></h5>
          <p class="card-text text-muted"></p>
          <div class="mt-auto">
            <a class="btn btn-outline-dark btn-sm w-100" href="#contact">Learn More</a>
          </div>
        </div>
      </div>`;
    // textContent is safe: it never runs code hidden in data
    col.querySelector("img").src = p.image;
    col.querySelector("img").alt = p.name;
    col.querySelector(".card-title").textContent = p.name;
    col.querySelector(".card-text").textContent = p.description;
    container.appendChild(col);
  });
}

// Keep only products whose name or description contains the search text
function search(text) {
  const q = text.trim().toLowerCase();
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  renderCards(results);
}

document.getElementById("searchBox").addEventListener("input", e => search(e.target.value)); // live search
document.getElementById("searchForm").addEventListener("submit", e => {
  e.preventDefault();                               // stop the page reloading
  search(document.getElementById("searchBox").value);
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

renderCards(PRODUCTS);                              // first draw
