let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

function changeSlide(step) {
  showSlide(currentSlide + step);
}

if (slides.length) {
  setInterval(function () {
    changeSlide(1);
  }, 5000);
}

// Mobile Hamburger Menu (F-06)
function toggleMenu() {
  const nav = document.querySelector('header nav');
  if (nav) nav.classList.toggle('open');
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
  cart.push({ name: name, price: price });
  localStorage.setItem('dbl_cart', JSON.stringify(cart));
  updateCartCount();
  alert(name + ' added to your DBL Tech cart.');
}

function buyNow(name, price) {
  const cart = getCart();
  cart.push({ name: name, price: price });
  localStorage.setItem('dbl_cart', JSON.stringify(cart));
  updateCartCount();
  document.body.classList.add('page-leaving');
  setTimeout(function () {
    window.location.href = 'checkout.html';
  }, 220);
}

// Smooth page transition when clicking internal links
document.addEventListener('click', function (e) {
  const link = e.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return;
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;

  e.preventDefault();
  document.body.classList.add('page-leaving');
  setTimeout(function () {
    window.location.href = href;
  }, 220);
});

// Fix blank screen when pressing the browser Back button
window.addEventListener('pageshow', function () {
  document.body.classList.remove('page-leaving');
  updateCartCount();
});

updateCartCount();