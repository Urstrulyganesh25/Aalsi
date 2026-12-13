const products = {
  "dream-tee": { name: "Dream Big Tee", price: 599, category: "T-shirt", group: "t-shirts", image: "assets/images/product-dream-tee.jpg", description: "A bold graphic tee for big ideas and everyday expression." },
  "star-tee": { name: "Star Vibes Tee", price: 599, category: "T-shirt", group: "t-shirts", image: "assets/images/product-star-tee.jpg", description: "A clean statement tee with a star-inspired graphic." },
  "good-vibes-tee": { name: "Good Vibes Tee", price: 649, category: "T-shirt", group: "t-shirts", image: "assets/t-shirts/t3.jpg", description: "A relaxed graphic tee made for everyday self-expression." },
  "smiley-tee": { name: "Mountain Sketch Tee", price: 549, category: "T-shirt", group: "t-shirts", image: "assets/t-shirts/t1.jpg", description: "A scenic sketch-inspired tee for an easy everyday look." },
  "alien-patch": { name: "Alien Planet Patch Pack", price: 149, category: "Patch", group: "patches", image: "assets/images/product-alien-patch.jpg", description: "A playful alien-and-planet patch set for personalising your gear." },
  "rocket-patch": { name: "Rocket & Star Patch Set", price: 179, category: "Patch", group: "patches", image: "assets/images/category-patches.jpg", description: "A space-inspired patch set for jackets, bags and more." },
  "jacket-patches": { name: "Denim Jacket Patch Set", price: 249, category: "Patch", group: "patches", image: "assets/images/gallery-jacket.jpg", description: "A collection of colourful patches to inspire a custom jacket." },
  "skater-patches": { name: "Skater Patch Pack", price: 199, category: "Patch", group: "patches", image: "assets/images/gallery-skate.jpg", description: "Skate-inspired artwork for a personal streetwear look." },
  "music-stickers": { name: "Music Sticker Pack", price: 99, category: "Stickers", group: "stickers", image: "assets/stickers/s3.jpg", description: "Sticker art inspired by music, colour and creative energy." },
  "good-vibes-stickers": { name: "Good Vibes Sticker Pack", price: 99, category: "Stickers", group: "stickers", image: "assets/stickers/s2.jpg", description: "Bright sticker designs to add personality to your everyday items." },
  "laptop-stickers": { name: "Laptop Sticker Set", price: 129, category: "Stickers", group: "stickers", image: "assets/stickers/l1.jpg", description: "A laptop styling idea featuring a mix of expressive stickers." },
  "alien-stickers": { name: "Alien Planet Sticker Pack", price: 109, category: "Stickers", group: "stickers", image: "assets/stickers/s4.jpg", description: "A playful space-themed set for laptops, notebooks and more." },
  "flame-transfer": { name: "Flame Iron-On Transfer", price: 149, category: "Iron-on", group: "iron-on", image: "assets/images/category-ironon.jpg", description: "A bold flame graphic concept for customising your clothing." },
  "rocket-transfer": { name: "Rocket Iron-On Transfer", price: 149, category: "Iron-on", group: "iron-on", image: "assets/images/category-patches.jpg", description: "A space-inspired graphic transfer concept for your own designs." },
  "music-transfer": { name: "Music Iron-On Transfer", price: 149, category: "Iron-on", group: "iron-on", image: "assets/t-shirts/t6.jpg", description: "A music-inspired graphic transfer concept for personalising apparel." },
  "good-vibes-transfer": { name: "Good Vibes Iron-On Set", price: 179, category: "Iron-on", group: "iron-on", image: "assets/t-shirts/t5.jpg", description: "A colourful graphic transfer concept for a custom streetwear look." }
};
let cart = [];
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const overlay = $("#overlay");
const drawer = $("#cartDrawer");
const toast = $("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function openPanel(panel) {
  closePanels(); overlay.classList.add("show"); panel.classList.add("open"); document.body.style.overflow = "hidden";
}
function closePanels() {
  overlay.classList.remove("show"); $$(".cart-drawer,.modal").forEach(el => el.classList.remove("open"));
  document.body.style.overflow = "";
}
$("#cartOpen").addEventListener("click", () => { renderCart(); openPanel(drawer) });
$("#cartClose").addEventListener("click", closePanels);
overlay.addEventListener("click", closePanels);
$("#searchOpen").addEventListener("click", () => { openPanel($("#searchModal")); $("#searchInput").focus() });
$$("[data-close]").forEach(btn => btn.addEventListener("click", closePanels));
const mobileMenu = $("#mobileMenu");
const mainNav = $("#mainNav");
function setNavigationOpen(isOpen) {
  mainNav.classList.toggle("open", isOpen);
  mobileMenu.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}
mobileMenu.addEventListener("click", () => setNavigationOpen(mobileMenu.getAttribute("aria-expanded") !== "true"));
$$(".main-nav a").forEach(a => a.addEventListener("click", () => setNavigationOpen(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") closePanels() });

function addToCart(id) {
  const found = cart.find(item => item.id === id);
  if (found) found.qty++; else cart.push({ id, qty: 1 });
  updateCount(); renderCart(); showToast(`${products[id].name} added to your bag`);
}
function updateCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $("#bagCount").textContent = count; $("#drawerCount").textContent = `(${count})`;
  $("#checkoutOpen").disabled = count === 0;
}
function renderProducts(category = "all") {
  const entries = Object.entries(products).filter(([, product]) => category === "all" || product.group === category);
  $("#productGrid").innerHTML = entries.map(([id, product]) => `<article class="product-card" data-category="${product.group}" data-id="${id}"><button class="product-image" data-detail="${id}" aria-label="View ${product.name} details">${id === "dream-tee" ? '<span class="tag">NEW</span>' : ""}<img src="${product.image}" alt=""></button><div class="product-meta"><div><h3>${product.name}</h3><p>₹${product.price}</p></div><button class="add-button" data-add="${id}" aria-label="Add ${product.name} to bag">+</button></div></article>`).join("");
  $("#emptyProducts").hidden = entries.length > 0;
  return entries.length;
}
function renderCart() {
  const wrap = $("#cartItems");
  if (!cart.length) { wrap.innerHTML = '<div class="empty-cart">Your bag is looking empty.<br><a href="#shop" id="startShopping">Find your thing →</a></div>'; $("#subtotal").textContent = "₹0"; updateCount(); return }
  wrap.innerHTML = cart.map(item => { const p = products[item.id]; return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>₹${p.price}</p><div class="quantity"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div><button class="remove-item" data-remove="${item.id}">Remove</button></div><strong>₹${p.price * item.qty}</strong></div>` }).join("");
  $("#subtotal").textContent = `₹${cart.reduce((sum, item) => sum + products[item.id].price * item.qty, 0)}`; updateCount();
}
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"); if (add) { addToCart(add.dataset.add); return }
  const qty = e.target.closest("[data-qty]"); if (qty) { const item = cart.find(i => i.id === qty.dataset.qty); item.qty += Number(qty.dataset.change); if (item.qty <= 0) cart = cart.filter(i => i.id !== qty.dataset.qty); renderCart(); return }
  const remove = e.target.closest("[data-remove]"); if (remove) { cart = cart.filter(i => i.id !== remove.dataset.remove); renderCart(); showToast("Item removed"); return }
  const detail = e.target.closest("[data-detail]"); if (detail) { openProduct(detail.dataset.detail); return }
  if (e.target.closest("#startShopping")) closePanels();
});
function openProduct(id) {
  const p = products[id];
  $("#productDetailContent").innerHTML = `<div class="product-detail"><img src="${p.image}" alt="${p.name}"><div><p class="eyebrow">${p.category.toUpperCase()}</p><h2>${p.name}</h2><div class="price">₹${p.price}</div><p>${p.description}</p><p>Prototype listing. Confirm final sizing, materials and product specifications with the seller.</p><button class="checkout-button" data-add="${id}">ADD TO BAG +</button></div></div>`;
  openPanel($("#productModal"));
}
$$(".category-card").forEach(btn => btn.addEventListener("click", () => {
  $$(".category-card").forEach(c => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false") });
  btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
  const category = btn.dataset.category;
  renderProducts(category);
  $("#products").scrollIntoView({ behavior: "smooth" });
}));
$("#showAll").addEventListener("click", () => { $$(".category-card").forEach(c => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false") }); renderProducts(); });
$("#emptyProductsShowAll").addEventListener("click", () => $("#showAll").click());
function renderSearch(query = "") {
  const results = Object.entries(products).filter(([id, p]) => (p.name + " " + p.category).toLowerCase().includes(query.toLowerCase()));
  $("#searchResults").innerHTML = results.length ? results.map(([id, p]) => `<div class="search-result"><span>${p.name} · ₹${p.price}</span><button data-search-detail="${id}">VIEW</button></div>`).join("") : "<p class='demo-note'>No matching products found.</p>";
}
$("#searchInput").addEventListener("input", e => renderSearch(e.target.value));
$("#searchResults").addEventListener("click", e => { const b = e.target.closest("[data-search-detail]"); if (b) openProduct(b.dataset.searchDetail) });
$("#checkoutOpen").addEventListener("click", () => {
  if (!cart.length) return;
  $("#checkoutTotal").textContent = $("#subtotal").textContent;
  openPanel($("#checkoutModal"));
});
$("#checkoutForm").addEventListener("submit", e => {
  e.preventDefault(); closePanels(); openPanel($("#successModal")); cart = []; renderCart(); e.target.reset();
});
$("#continueShopping").addEventListener("click", () => { closePanels(); window.scrollTo({ top: 0, behavior: "smooth" }) });
$("#newsletterForm").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); showToast("Thanks! Newsletter is demo-only right now.") });

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target) } }), { threshold: .15 });
$$(".reveal").forEach(el => observer.observe(el));
renderProducts(); renderSearch(); updateCount();
