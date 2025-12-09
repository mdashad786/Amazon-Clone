document.addEventListener("DOMContentLoaded", () => {
  let cartCount = 0;
  const cartCounter = document.getElementById("cart-count");

  // Add to cart logic
  document.querySelectorAll(".product button").forEach(btn => {
    btn.addEventListener("click", () => {
      cartCount++;
      cartCounter.textContent = cartCount;
    });
  });

  // Banner slider logic
  let slides = document.querySelectorAll(".slide");
  let index = 0;

  function showSlide(n) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[n].classList.add("active");
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  }

  document.querySelector(".next").addEventListener("click", nextSlide);
  document.querySelector(".prev").addEventListener("click", prevSlide);

  // Auto play slider every 3s
  setInterval(nextSlide, 3000);
});
