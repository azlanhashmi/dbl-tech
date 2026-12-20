let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  if (!slides.length) return;
  slides.forEach((s) => s.classList.remove('active'));
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

function changeSlide(step) {
  showSlide(currentSlide + step);
}

// Auto-advance slider every 5 seconds
if (slides.length) {
  setInterval(() => changeSlide(1), 5000);
}

// Shopping Cart (saved in browser localStorage)
function getCart() {
  return JSON.parse(localStorage.getItem('dbl_cart') || '[]');
}

function updateCartCount() {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = getCart().length;
}

function addToCart(name, price) {
  const cart = getCart();
  cart.push({ name, price });
  localStorage.setItem('dbl_cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to your DBL Tech cart.`);
}

updateCartCount();
function buyNow(name, price) {
  const cart = getCart();
  cart.push({ name, price });
  localStorage.setItem('dbl_cart', JSON.stringify(cart));
  updateCartCount();
  window.location.href = 'checkout.html';
}