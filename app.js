// ── STATE ──────────────────────────────────────────────────────────────────
const state = {
  cart: [],
  selectedProduct: null,
  selectedSize: null,
  selectedAddress: 0,
  selectedPayment: 'cod',
  orderPlaced: false,
  showAddressForm: false,
  addressForm: { name:'', phone:'', line:'', city:'', postal:'' },
};

// ── MOCK DATA ──────────────────────────────────────────────────────────────
const products = [
  { id:1, brand:'ZARA', name:'Floral Wrap Midi Dress', price:1299, original:2199, discount:41, emoji:'👗', sizes:['XS','S','M','L','XL'] },
  { id:2, brand:'H&M', name:'Slim Fit Chino Trousers', price:799, original:1299, discount:38, emoji:'👖', sizes:['28','30','32','34','36'] },
  { id:3, brand:'MANGO', name:'Ribbed Knit Turtleneck', price:999, original:1599, discount:37, emoji:'🧥', sizes:['XS','S','M','L'] },
  { id:4, brand:'ADIDAS', name:'Ultraboost 22 Sneakers', price:5499, original:7999, discount:31, emoji:'👟', sizes:['6','7','8','9','10','11'] },
  { id:5, brand:'LEVI\'S', name:'501 Original Fit Jeans', price:2199, original:3499, discount:37, emoji:'👖', sizes:['28','30','32','34'] },
  { id:6, brand:'NIKE', name:'Air Force 1 Low White', price:4299, original:5999, discount:28, emoji:'👟', sizes:['6','7','8','9','10'] },
  { id:7, brand:'UNIQLO', name:'Heattech Crewneck T-Shirt', price:499, original:799, discount:37, emoji:'👕', sizes:['XS','S','M','L','XL','XXL'] },
  { id:8, brand:'CHARLES & KEITH', name:'Quilted Chain Shoulder Bag', price:2799, original:3999, discount:30, emoji:'👜', sizes:['ONE SIZE'] },
];

const addresses = [
  { name:'[Name]', phone:'[Phone]', line:'123 Sample Street, Barangay Example', city:'Makati City', postal:'1200' },
  { name:'[Name] (Office)', phone:'[Phone]', line:'456 Business Ave, BGC', city:'Taguig City', postal:'1634' },
];

const paymentMethods = [
  { id:'card', icon:'💳', label:'Credit / Debit Card', sub:'Visa, Mastercard, JCB' },
  { id:'gcash', icon:'📱', label:'GCash', sub:'Pay via GCash e-wallet' },
  { id:'cod', icon:'💵', label:'Cash on Delivery', sub:'Pay when you receive' },
];

// ── HELPERS ────────────────────────────────────────────────────────────────
function fmt(n) { return '₱' + n.toLocaleString(); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + id);
  if (el) { el.classList.add('active'); el.scrollTop = 0; }
  updateNavActive(id);
}

function updateNavActive(id) {
  document.querySelectorAll('.bottom-nav button').forEach(b => b.classList.remove('active'));
  const map = { home:'nav-home', categories:'nav-cat', cart:'nav-cart', wishlist:'nav-wish', profile:'nav-profile' };
  if (map[id]) { const el = document.getElementById(map[id]); if (el) el.classList.add('active'); }
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function cartTotal() { return state.cart.reduce((s, i) => s + i.price * i.qty, 0); }
function cartCount() { return state.cart.reduce((s, i) => s + i.qty, 0); }

function updateCartBadge() {
  const c = cartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = c;
    el.style.display = c > 0 ? 'flex' : 'none';
  });
}

// ── RENDER FUNCTIONS ───────────────────────────────────────────────────────

function renderSignIn() {
  return `
  <div class="screen active" id="screen-signin">
    <div class="signin-inner">
      <div class="zalora-logo"><span>Z<em>A</em>LOR<em>A</em></span></div>
      <div class="input-group">
        <label>Email Address</label>
        <input type="email" placeholder="you@example.com"/>
      </div>
      <div class="input-group">
        <label>Password</label>
        <input type="password" placeholder="••••••••"/>
      </div>
      <div class="signin-links">
        <a>Forgot Password?</a>
        <a onclick="showScreen('home')">Create Account</a>
      </div>
      <button class="btn-red" onclick="showScreen('home')">Sign In</button>
      <div class="divider-text">OR CONTINUE WITH</div>
      <div class="social-login">
        <button class="social-btn">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Google
        </button>
        <button class="social-btn">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          Facebook
        </button>
      </div>
    </div>
  </div>`;
}

function renderHome() {
  const grid = products.map(p => `
    <div class="product-card" onclick="openProduct(${p.id})">
      <div class="product-img">
        <div class="placeholder-img">${p.emoji}</div>
        <div class="discount-badge">-${p.discount}%</div>
        <button class="wishlist-btn" onclick="event.stopPropagation();showToast('Added to Wishlist')">♡</button>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">
          <span class="price-current">${fmt(p.price)}</span>
          <span class="price-original">${fmt(p.original)}</span>
        </div>
      </div>
    </div>`).join('');

  return `
  <div class="screen" id="screen-home">
    <div class="search-bar">
      <div class="search-input-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input placeholder="Search brands, products..."/>
      </div>
      <button class="filter-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
      </button>
    </div>
    <div class="banner">
      <div class="banner-text"><h3>END OF SEASON</h3><p>Up to 70% Off</p></div>
      <div class="banner-tag">SALE</div>
    </div>
    <div class="categories">
      ${[['👗','Women'],['👔','Men'],['👶','Kids'],['👟','Shoes'],['👜','Bags'],['💄','Beauty'],['🏃','Sports'],['🕶️','Accessories']].map(([ic,lb])=>`
      <div class="cat-item"><div class="cat-icon">${ic}</div><span>${lb}</span></div>`).join('')}
    </div>
    <div class="section-header"><h3>New Arrivals</h3><a>See All</a></div>
    <div class="product-grid">${grid}</div>
    ${renderBottomNav('home')}
  </div>`;
}

function renderProductDetail(p) {
  return `
  <div class="screen" id="screen-detail">
    <div class="top-bar">
      <button class="back-btn" onclick="showScreen('home')">←</button>
      <h2>${p.brand}</h2>
      <button class="right-icon" onclick="showToast('Added to Wishlist')">♡</button>
    </div>
    <div style="flex:1;overflow-y:auto;padding-bottom:80px">
      <div class="product-detail-img"><div class="placeholder-img">${p.emoji}</div></div>
      <div class="detail-body">
        <div class="detail-brand">${p.brand}</div>
        <div class="detail-name">${p.name}</div>
        <div class="detail-price">
          <span class="price-current">${fmt(p.price)}</span>
          <span class="price-original">${fmt(p.original)}</span>
        </div>
        <div class="detail-discount">${p.discount}% OFF</div>
        <div class="divider"></div>
        <div class="size-label">Select Size</div>
        <div class="size-options" id="size-options">
          ${p.sizes.map(s=>`<button class="size-btn" onclick="selectSize('${s}',this)">${s}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="detail-actions">
      <button class="wishlist-action" onclick="showToast('Added to Wishlist')">♡</button>
      <button class="btn-red" onclick="addToCart(${p.id})">ADD TO CART</button>
    </div>
  </div>`;
}

function renderCart() {
  const items = state.cart;
  const subtotal = cartTotal();
  const shipping = subtotal > 0 ? (subtotal >= 1500 ? 0 : 99) : 0;
  const total = subtotal + shipping;

  const body = items.length === 0
    ? `<div class="empty-state">
        <div class="empty-icon">🛒</div>
        <h3>Your Cart is Empty</h3>
        <p>Looks like you haven't added anything yet. Start shopping!</p>
        <button class="btn-red" style="width:auto;padding:14px 32px;margin-top:8px" onclick="showScreen('home')">SHOP NOW</button>
       </div>`
    : `<div class="cart-list">
        ${items.map(item => `
        <div class="cart-item">
          <div class="cart-item-img">${item.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-brand">${item.brand}</div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-size">Size: ${item.size}</div>
            <div class="qty-control">
              <button class="qty-btn" onclick="changeQty(${item.id},'${item.size}',-1)">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="changeQty(${item.id},'${item.size}',1)">+</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;justify-content:space-between">
            <button class="remove-btn" onclick="removeFromCart(${item.id},'${item.size}')">×</button>
            <span class="cart-item-price">${fmt(item.price * item.qty)}</span>
          </div>
        </div>`).join('')}
       </div>
       <div class="order-summary">
         <div class="summary-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
         <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : fmt(shipping)}</span></div>
         <div class="summary-row total"><span>Total</span><span>${fmt(total)}</span></div>
       </div>
       <div class="checkout-wrap"><button class="btn-red" onclick="showScreen('address')">CHECKOUT</button></div>`;

  return `
  <div class="screen" id="screen-cart">
    <div class="top-bar">
      <h2 style="text-align:left;flex:1">My Cart ${items.length > 0 ? '('+items.length+')' : ''}</h2>
    </div>
    ${body}
    ${renderBottomNav('cart')}
  </div>`;
}

function renderAddress() {
  const f = state.addressForm;
  return `
  <div class="screen" id="screen-address">
    <div class="top-bar">
      <button class="back-btn" onclick="showScreen('cart')">←</button>
      <h2>Delivery Address</h2>
      <span></span>
    </div>
    <div style="flex:1;overflow-y:auto;padding-bottom:80px">

      ${addresses.length > 0 ? `
      <div class="address-list">
        ${addresses.map((a,i) => `
        <div class="address-card ${state.selectedAddress===i?'selected':''}" onclick="selectAddress(${i})">
          <div class="selected-dot"></div>
          <div class="address-name">${a.name} · ${a.phone}</div>
          <div class="address-detail">${a.line}<br>${a.city} ${a.postal}</div>
        </div>`).join('')}
      </div>` : ''}

      <div class="add-form-toggle" onclick="toggleAddressForm()">
        <span style="font-size:18px">${state.showAddressForm ? '−' : '+'}</span>
        ${state.showAddressForm ? 'Cancel' : 'Add New Address'}
      </div>

      ${state.showAddressForm ? `
      <div class="form-section">
        <div class="input-group">
          <label>Full Name</label>
          <input id="af-name" type="text" placeholder="e.g. Juan Dela Cruz" value="${f.name}"/>
        </div>
        <div class="input-group">
          <label>Phone Number</label>
          <input id="af-phone" type="tel" placeholder="e.g. 09171234567" value="${f.phone}"/>
        </div>
        <div class="input-group">
          <label>Address (Street, Barangay)</label>
          <input id="af-line" type="text" placeholder="e.g. 123 Rizal St, Brgy. San Jose" value="${f.line}"/>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div class="input-group">
            <label>City / Municipality</label>
            <input id="af-city" type="text" placeholder="e.g. Makati City" value="${f.city}"/>
          </div>
          <div class="input-group">
            <label>Postal Code</label>
            <input id="af-postal" type="text" placeholder="e.g. 1200" value="${f.postal}"/>
          </div>
        </div>
        <button class="btn-red" style="margin-top:8px" onclick="saveNewAddress()">SAVE ADDRESS</button>
      </div>` : ''}

    </div>
    <div class="continue-wrap">
      <button class="btn-red" onclick="proceedToPayment()">CONTINUE</button>
    </div>
  </div>`;
}

function renderPayment() {
  const subtotal = cartTotal();
  const shipping = subtotal >= 1500 ? 0 : 99;
  const total = subtotal + shipping;

  return `
  <div class="screen" id="screen-payment">
    <div class="top-bar">
      <button class="back-btn" onclick="showScreen('address')">←</button>
      <h2>Payment</h2>
      <span></span>
    </div>
    <div style="flex:1;overflow-y:auto;padding-bottom:80px">
      <div class="payment-list">
        ${paymentMethods.map(m => `
        <div class="payment-option" onclick="selectPayment('${m.id}')">
          <div class="payment-radio ${state.selectedPayment===m.id?'selected':''}"></div>
          <div class="payment-icon">${m.icon}</div>
          <div class="payment-label"><strong>${m.label}</strong><span>${m.sub}</span></div>
        </div>`).join('')}
      </div>
      <div class="divider"></div>
      <div class="order-summary">
        <div class="summary-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping===0?'FREE':fmt(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${fmt(total)}</span></div>
      </div>
    </div>
    <div class="continue-wrap"><button class="btn-red" onclick="placeOrder()">PLACE ORDER</button></div>
  </div>`;
}

function renderTracking() {
  const steps = [
    { title:'Order Placed', desc:'We received your order', done:true, active:false },
    { title:'Processing', desc:'Your order is being prepared', done:true, active:false },
    { title:'Packed', desc:'Items packed and ready', done:false, active:true },
    { title:'Shipped', desc:'On the way to courier', done:false, active:false },
    { title:'Out for Delivery', desc:'With delivery rider', done:false, active:false },
    { title:'Delivered', desc:'Package received', done:false, active:false },
  ];
  const orderNum = 'ZLR-' + Math.floor(Math.random()*900000+100000);
  const item = state.cart[0] || products[0];

  return `
  <div class="screen" id="screen-tracking">
    <div class="top-bar">
      <button class="back-btn" onclick="showScreen('home')">←</button>
      <h2>Order Status</h2>
      <span></span>
    </div>
    <div style="flex:1;overflow-y:auto;padding-bottom:20px">
      <div class="tracking-header">
        <div class="order-num">Order #${orderNum}</div>
        <div class="order-date">Placed on ${new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'})}</div>
        <div class="est-delivery">Estimated Delivery: <strong>April 2–4, 2026</strong></div>
      </div>
      <div class="step-tracker">
        ${steps.map(s=>`
        <div class="step ${s.done?'done':''} ${s.active?'active':''}">
          <div class="step-dot"></div>
          <div class="step-content">
            <div class="step-title">${s.title}</div>
            <div class="step-desc">${s.desc}</div>
          </div>
        </div>`).join('')}
      </div>
      <div class="tracking-items">
        <h4>Items in this Order</h4>
        <div class="tracking-item">
          <div class="tracking-item-img">${item.emoji}</div>
          <div class="tracking-item-info">
            <div class="brand">${item.brand}</div>
            <div class="name">${item.name}</div>
            <div class="meta">Size: ${item.size || 'M'} · Qty: ${item.qty || 1} · ${fmt(item.price)}</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderBottomNav(active) {
  const navItems = [
    { id:'home', label:'Home', icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
    { id:'categories', label:'Categories', icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>` },
    { id:'cart', label:'Cart', icon:`<div class="cart-badge" style="position:relative"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span class="cart-count" style="display:none">0</span></div>` },
    { id:'wishlist', label:'Wishlist', icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>` },
    { id:'profile', label:'Profile', icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>` },
  ];
  return `<nav class="bottom-nav">
    ${navItems.map(n=>`
    <button id="nav-${n.id}" class="${active===n.id?'active':''}" onclick="navTo('${n.id}')">
      ${n.icon}<span>${n.label}</span>
    </button>`).join('')}
  </nav>`;
}

// ── ACTIONS ────────────────────────────────────────────────────────────────

function openProduct(id) {
  state.selectedProduct = products.find(p => p.id === id);
  state.selectedSize = null;
  rerender('detail');
  showScreen('detail');
}

function selectSize(size, btn) {
  state.selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addToCart(id) {
  if (!state.selectedSize) { showToast('Please select a size'); return; }
  const p = products.find(x => x.id === id);
  const existing = state.cart.find(i => i.id === id && i.size === state.selectedSize);
  if (existing) { existing.qty++; }
  else { state.cart.push({ ...p, size: state.selectedSize, qty: 1 }); }
  updateCartBadge();
  showToast('Added to cart');
  setTimeout(() => { rerender('cart'); showScreen('cart'); }, 600);
}

function changeQty(id, size, delta) {
  const item = state.cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id, size); return; }
  rerender('cart');
}

function removeFromCart(id, size) {
  state.cart = state.cart.filter(i => !(i.id === id && i.size === size));
  updateCartBadge();
  rerender('cart');
}

function selectAddress(i) {
  state.selectedAddress = i;
  rerender('address');
}

function toggleAddressForm() {
  state.showAddressForm = !state.showAddressForm;
  rerender('address');
}

function saveNewAddress() {
  const name   = document.getElementById('af-name').value.trim();
  const phone  = document.getElementById('af-phone').value.trim();
  const line   = document.getElementById('af-line').value.trim();
  const city   = document.getElementById('af-city').value.trim();
  const postal = document.getElementById('af-postal').value.trim();

  if (!name || !phone || !line || !city || !postal) {
    showToast('Please fill in all fields');
    return;
  }
  addresses.push({ name, phone, line, city, postal });
  state.selectedAddress = addresses.length - 1;
  state.showAddressForm = false;
  state.addressForm = { name:'', phone:'', line:'', city:'', postal:'' };
  rerender('address');
  showToast('Address saved');
}

function proceedToPayment() {
  if (addresses.length === 0) {
    showToast('Please add a delivery address');
    return;
  }
  showScreen('payment');
}

function selectPayment(id) {
  state.selectedPayment = id;
  rerender('payment');
}

function placeOrder() {
  state.orderPlaced = true;
  rerender('tracking');
  state.cart = [];
  updateCartBadge();
  showScreen('tracking');
}

function navTo(id) {
  if (id === 'cart') { rerender('cart'); }
  showScreen(id);
}

// ── RERENDER ───────────────────────────────────────────────────────────────

function rerender(screenId) {
  const old = document.getElementById('screen-' + screenId);
  const wasActive = old && old.classList.contains('active');
  const tmp = document.createElement('div');
  const map = {
    home: renderHome,
    detail: () => renderProductDetail(state.selectedProduct || products[0]),
    cart: renderCart,
    address: renderAddress,
    payment: renderPayment,
    tracking: renderTracking,
  };
  if (!map[screenId]) return;
  tmp.innerHTML = map[screenId]();
  const newEl = tmp.firstElementChild;
  if (wasActive) newEl.classList.add('active');
  if (old) old.replaceWith(newEl);
  else document.getElementById('app').appendChild(newEl);
  updateCartBadge();
}

// ── INIT ───────────────────────────────────────────────────────────────────

function init() {
  const app = document.getElementById('app');
  app.innerHTML = `
    ${renderSignIn()}
    ${renderHome()}
    <div id="screen-detail" class="screen"></div>
    ${renderCart()}
    ${renderAddress()}
    ${renderPayment()}
    <div id="screen-tracking" class="screen"></div>
    <div id="toast" class="toast"></div>
  `;
  updateCartBadge();
}

init();
