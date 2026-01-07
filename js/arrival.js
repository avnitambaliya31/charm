const arrivalRow = document.getElementById("arrivalRow");
const prevBtn = document.getElementById("arrivalPrev");
const nextBtn = document.getElementById("arrivalNext");

const arrivals = products.filter(p => p.isNewArrival);

let currentIndex = 0;
const visibleCount = 5;

/* Render all arrival products */
arrivals.forEach(p => {
  arrivalRow.innerHTML += `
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

/* Slide logic */
function updateSlider() {
  const cardWidth = arrivalRow.querySelector(".product-card").offsetWidth + 24;
  arrivalRow.style.transform =
    `translateX(-${currentIndex * cardWidth}px)`;
}

nextBtn.onclick = () => {
  if (currentIndex + visibleCount < arrivals.length) {
    currentIndex++;
    updateSlider();
  }
};

prevBtn.onclick = () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
};
