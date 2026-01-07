document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsContainer = document.querySelector(".hero-dots");

  let current = 0;
  let intervalId = null;
  const delay = 3500;

  // 🔥 AUTO CREATE DOTS
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.dataset.index = i;
    if (i === 0) dot.classList.add("active");
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".dot");

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      dots[i].classList.toggle("active", i === index);
    });
    current = index;
  }

  function nextSlide() {
    const next = (current + 1) % slides.length;
    showSlide(next);
  }

  function startSlider() {
    stopSlider();
    intervalId = setInterval(nextSlide, delay);
  }

  function stopSlider() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  // Dot click
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.index));
      startSlider(); // auto resume
    });
  });

  // Init
  showSlide(0);
  startSlider();
});
