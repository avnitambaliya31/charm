document.addEventListener("DOMContentLoaded", () => {

  const productList = document.getElementById("productList");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const pageInfo = document.getElementById("pageInfo");

  const perPage = 4;
  let currentPage = 1;
  const totalPages = Math.ceil(products.length / perPage);

  function renderPage() {
    productList.innerHTML = "";

    const start = (currentPage - 1) * perPage;
    const end = start + perPage;

    products.slice(start, end).forEach(p => {
      productList.innerHTML += `
        <div class="product-card">
          <a href="product.html?id=${p.id}">
            <div class="product-image">
              <img src="${p.img1}">
              <img src="${p.img2}" class="img-hover">
              <button class="quick-add"
                onclick="quickAdd(event, ${p.id})">
                ADD TO CART
              </button>
            </div>
          </a>
          <div class="product-info">
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>
          </div>
        </div>
      `;
    });

    pageInfo.innerText = `${currentPage} / ${totalPages}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
  }

  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderPage();
    }
  };

  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderPage();
    }
  };

  renderPage();
});
