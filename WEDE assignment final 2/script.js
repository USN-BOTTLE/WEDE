// Simple client-side cart stored in localStorage
const CART_KEY = 'simpleCart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)); }
function addToCart(product) {
  const items = getCart();
  const idx = items.findIndex(p => p.id === product.id);
  if (idx >= 0) { items[idx].qty += 1; } else { items.push({...product, qty: 1}); }
  saveCart(items);
  alert('Added to cart: ' + product.title);
  renderMiniCartCount();
}
function renderMiniCartCount() {
  const el = document.querySelector('[data-mini-cart]');
  if (!el) return;
  const total = getCart().reduce((a,b)=>a+b.qty,0);
  el.textContent = total;
}
document.addEventListener('DOMContentLoaded', renderMiniCartCount);
