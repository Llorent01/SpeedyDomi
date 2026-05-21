/* ═══════════════════════════════════════════════
   SPEEDYDOMI — APPLICATION LOGIC
═══════════════════════════════════════════════ */

'use strict';

const SEED_RESTAURANTS = [
  {
    id: 'rest1',
    name: 'La Paloma',
    description: 'Cocina mediterránea con ingredientes frescos y vistas al jardín. Un refugio de sabor en el corazón de la ciudad.',
    address: 'Cra. 13 #85-46, Bogotá',
    schedule: 'Lun–Vie 12:00–22:00 · Sáb–Dom 11:00–23:00',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    status: 'open', cuisine: 'Mediterránea', rating: 4.8,
  },
  {
    id: 'rest2',
    name: 'Bistró 1847',
    description: 'Sabores clásicos de la cocina francesa en un ambiente íntimo y elegante. Ideal para ocasiones especiales.',
    address: 'Cl. 93 #11-27, Bogotá',
    schedule: 'Mar–Dom 13:00–23:30',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    status: 'open', cuisine: 'Francesa', rating: 4.6,
  },
  {
    id: 'rest3',
    name: 'Grupo SG',
    description: 'Gastronomía de autor con una propuesta creativa e innovadora. Carta de temporada y maridajes exclusivos.',
    address: 'Av. El Dorado #68B-31, Bogotá',
    schedule: 'Lun–Dom 12:00–00:00',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    status: 'closed', cuisine: 'Fusión', rating: 4.9,
  },
  {
    id: 'rest4',
    name: 'El Rincón Caribeño',
    description: 'Lo mejor de la costa en la capital. Mariscos frescos, ceviche artesanal y música en vivo los fines de semana.',
    address: 'Cra. 7 #115-50, Bogotá',
    schedule: 'Mié–Dom 12:00–22:00',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
    status: 'open', cuisine: 'Caribeña', rating: 4.5,
  },
];

const SEED_TABLES = [
  { id: 't1',  number: 1,  capacity: 2,  location: 'Interior', status: 'free',        restaurantId: 'rest1' },
  { id: 't2',  number: 2,  capacity: 4,  location: 'Interior', status: 'occupied',    restaurantId: 'rest1' },
  { id: 't3',  number: 3,  capacity: 4,  location: 'Terraza',  status: 'free',        restaurantId: 'rest1' },
  { id: 't4',  number: 4,  capacity: 6,  location: 'Terraza',  status: 'reserved',    restaurantId: 'rest1' },
  { id: 't5',  number: 5,  capacity: 2,  location: 'Bar',      status: 'free',        restaurantId: 'rest1' },
  { id: 't6',  number: 6,  capacity: 8,  location: 'VIP',      status: 'free',        restaurantId: 'rest2' },
  { id: 't7',  number: 7,  capacity: 4,  location: 'Interior', status: 'occupied',    restaurantId: 'rest2' },
  { id: 't8',  number: 8,  capacity: 6,  location: 'Terraza',  status: 'free',        restaurantId: 'rest2' },
  { id: 't9',  number: 9,  capacity: 2,  location: 'Bar',      status: 'maintenance', restaurantId: 'rest3' },
  { id: 't10', number: 10, capacity: 10, location: 'VIP',      status: 'reserved',    restaurantId: 'rest3' },
  { id: 't11', number: 1,  capacity: 4,  location: 'Interior', status: 'free',        restaurantId: 'rest4' },
  { id: 't12', number: 2,  capacity: 6,  location: 'Terraza',  status: 'free',        restaurantId: 'rest4' },
];

const SEED_USERS = [
  { id: 'u_admin',   name: 'Administrador', email: 'admin@speedydomi.com',   phone: '+57 300 000 0001', password: 'Admin123!',   role: 'admin'   },
  { id: 'u_cliente', name: 'Andy Bonilla',   email: 'andy@speedydomi.com', phone: '+57 300 000 0002', password: 'Cliente123!', role: 'cliente' },
];

const SEED_RESERVATIONS = [
  { id: 'r1', userId: 'u_cliente', tableId: 't2',  restaurantId: 'rest1', date: getTodayStr(),   time: '12:00', guests: 3, status: 'confirmed', notes: 'Cumpleaños',        createdAt: new Date().toISOString() },
  { id: 'r2', userId: 'u_cliente', tableId: 't4',  restaurantId: 'rest1', date: getFutureDate(2), time: '19:00', guests: 5, status: 'confirmed', notes: '',                  createdAt: new Date().toISOString() },
  { id: 'r3', userId: 'u_cliente', tableId: 't7',  restaurantId: 'rest2', date: getPastDate(3),  time: '20:00', guests: 4, status: 'completed', notes: 'Mesa con vista',    createdAt: new Date().toISOString() },
  { id: 'r4', userId: 'u_admin',   tableId: 't10', restaurantId: 'rest3', date: getTodayStr(),   time: '21:00', guests: 8, status: 'confirmed', notes: 'Evento corporativo', createdAt: new Date().toISOString() },
  { id: 'r5', userId: 'u_cliente', tableId: 't3',  restaurantId: 'rest1', date: getPastDate(7),  time: '13:00', guests: 2, status: 'cancelled', notes: '',                  createdAt: new Date().toISOString() },
  { id: 'r6', userId: 'u_admin',   tableId: 't6',  restaurantId: 'rest2', date: getFutureDate(1), time: '19:00', guests: 6, status: 'pending',   notes: '',                  createdAt: new Date().toISOString() },
];

// ── Date Helpers ──
function getTodayStr() { return new Date().toISOString().split('T')[0]; }
function getFutureDate(days) { const d = new Date(); d.setDate(d.getDate()+days); return d.toISOString().split('T')[0]; }
function getPastDate(days)   { const d = new Date(); d.setDate(d.getDate()-days); return d.toISOString().split('T')[0]; }
function formatDate(str) {
  if (!str) return '';
  return new Date(str+'T00:00:00').toLocaleDateString('es-CO', { day:'numeric', month:'short', year:'numeric' });
}
function formatDay(str)   { if (!str) return '--'; return new Date(str+'T00:00:00').getDate(); }
function formatMonth(str) { if (!str) return ''; return new Date(str+'T00:00:00').toLocaleDateString('es-CO',{month:'short'}).toUpperCase(); }
function formatTime(t) {
  if (!t) return '';
  const [h,m] = t.split(':');
  const hour = parseInt(h);
  return `${hour>12?hour-12:hour}:${m} ${hour>=12?'PM':'AM'}`;
}

// ── Store ──
const Store = {
  _get(key, fallback) { try { const r=localStorage.getItem(key); return r?JSON.parse(r):fallback; } catch { return fallback; } },
  _set(key, val)      { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
  get users()              { return this._get('sd_users', SEED_USERS); },
  set users(v)             { this._set('sd_users', v); },
  get tables()             { return this._get('sd_tables', SEED_TABLES); },
  set tables(v)            { this._set('sd_tables', v); },
  get reservations()       { return this._get('sd_reservations', SEED_RESERVATIONS); },
  set reservations(v)      { this._set('sd_reservations', v); },
  get session()            { return this._get('sd_session', null); },
  set session(v)           { this._set('sd_session', v); },
  get restaurants()        { return this._get('sd_restaurants', SEED_RESTAURANTS); },
  set restaurants(v)       { this._set('sd_restaurants', v); },
  get activeRestaurantId() { return this._get('sd_active_restaurant', null); },
  set activeRestaurantId(v){ this._set('sd_active_restaurant', v); },
};

(function initStore() {
  if (!localStorage.getItem('sd_users'))        Store.users        = SEED_USERS;
  if (!localStorage.getItem('sd_tables'))       Store.tables       = SEED_TABLES;
  if (!localStorage.getItem('sd_reservations')) Store.reservations = SEED_RESERVATIONS;
  if (!localStorage.getItem('sd_restaurants'))  Store.restaurants  = SEED_RESTAURANTS;
})();

// ── Session ──
let currentUser = null;
let activeRestaurantId = null;

function getActiveRestaurant() {
  const id = activeRestaurantId || Store.activeRestaurantId;
  if (!id) return null;
  return Store.restaurants.find(r => r.id === id) || null;
}
function setActiveRestaurant(id)  { activeRestaurantId = id; Store.activeRestaurantId = id; }
function clearActiveRestaurant()  { activeRestaurantId = null; Store.activeRestaurantId = null; }
function getSession()             { return Store.session; }
function setSession(user)         { currentUser = user; Store.session = user; }
function clearSession()           { currentUser = null; Store.session = null; }
function requireAuth() {
  const session = getSession();
  if (!session) return null;
  return Store.users.find(u => u.id === session.id) || null;
}

// ── Page Navigation ──
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.style.display = 'none'; });
  const pageMap = {
    landing: 'page-landing', login: 'page-login', register: 'page-register',
    restaurants: 'page-restaurants', 'dashboard-client': 'page-dashboard-client', 'dashboard-admin': 'page-dashboard-admin',
  };
  const id = pageMap[name];
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'block';
  requestAnimationFrame(() => el.classList.add('active'));
  window.scrollTo(0, 0);
  if (name === 'landing')           initLanding();
  if (name === 'restaurants')       initRestaurantsPage();
  if (name === 'dashboard-client')  initClientDashboard();
  if (name === 'dashboard-admin')   initAdminDashboard();
}

// ── Landing ──
function initLanding() {
  initReveal();
  initNavScroll();
  animateCounters();
  animatePreviewCounters();
  setTodayDate();
}

// ── Reveal Animation ──
// FIX: called from both landing AND restaurants page
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── Restaurants Page ──
function initRestaurantsPage() {
  const user = requireAuth();
  if (!user) { showPage('login'); return; }
  renderRestaurantsList();
  // FIX: trigger reveal for dynamically rendered cards
  setTimeout(initReveal, 50);
  const initials = getInitials(user.name);
  const av = document.getElementById('restaurants-topbar-avatar');
  if (av) av.textContent = initials;
  const nm = document.getElementById('restaurants-topbar-name');
  if (nm) nm.textContent = user.name.split(' ')[0];
}

function renderRestaurantsList() {
  const container = document.getElementById('restaurants-list');
  if (!container) return;
  let restaurants = Store.restaurants;
  const searchEl = document.getElementById('rest-search');
  const statusEl = document.getElementById('rest-status-filter');
  const q = (searchEl?.value || '').toLowerCase().trim();
  const status = statusEl?.value || 'all';

  if (q) restaurants = restaurants.filter(r =>
    r.name.toLowerCase().includes(q) ||
    r.cuisine.toLowerCase().includes(q) ||
    r.address.toLowerCase().includes(q)
  );
  if (status !== 'all') restaurants = restaurants.filter(r => r.status === status);

  if (!restaurants.length) {
    container.innerHTML = emptyState('🍽️', 'Sin restaurantes', 'No hay restaurantes que coincidan con tu búsqueda');
    return;
  }

  // FIX: cards rendered WITHOUT the 'reveal' class so they are always visible
  container.innerHTML = restaurants.map(r => restaurantCard(r)).join('');

  // Re-run reveal for any remaining .reveal elements
  setTimeout(initReveal, 50);
}

function restaurantCard(r) {
  const isOpen = r.status === 'open';
  // FIX: removed 'reveal' class — cards are dynamically injected and won't be observed in time
  return `
    <div class="restaurant-card" id="rcard-${r.id}">
      <div class="restaurant-img-wrap">
        <img src="${r.image}" alt="${r.name}" class="restaurant-img" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=60'" />
        <div class="restaurant-status-badge ${isOpen ? 'open' : 'closed'}">
          <span class="status-dot"></span>
          ${isOpen ? 'Abierto' : 'Cerrado'}
        </div>
        <div class="restaurant-cuisine-badge">${r.cuisine}</div>
      </div>
      <div class="restaurant-body">
        <div class="restaurant-header-row">
          <h3 class="restaurant-name">${r.name}</h3>
          <div class="restaurant-rating">⭐ ${r.rating}</div>
        </div>
        <p class="restaurant-desc">${r.description}</p>
        <div class="restaurant-meta">
          <span class="restaurant-meta-item">📍 ${r.address}</span>
          <span class="restaurant-meta-item">🕐 ${r.schedule}</span>
        </div>
        <div class="restaurant-footer">
          <button class="btn btn-primary" onclick="selectRestaurant('${r.id}')" ${!isOpen ? 'disabled title="Este restaurante está cerrado"' : ''}>
            Ver restaurante
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectRestaurant(id) {
  const user = requireAuth();
  if (!user) { showPage('login'); return; }
  setActiveRestaurant(id);
  const rest = getActiveRestaurant();
  showToast('success', `${rest.name}`, 'Restaurante seleccionado');
  if (user.role === 'admin') showPage('dashboard-admin');
  else showPage('dashboard-client');
}

function goBackToRestaurants() { showPage('restaurants'); }

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const handler = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', handler, { passive: true });
  handler();
}

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const step = target / (2000/16);
    let current = 0;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          counter.textContent = Math.floor(current).toLocaleString('es-CO');
          if (current >= target) clearInterval(timer);
        }, 16);
        obs.disconnect();
      }
    });
    obs.observe(counter);
  });
}

function animatePreviewCounters() {
  const els = document.querySelectorAll('.pstat-value[data-count]');
  els.forEach(el => {
    const target = parseInt(el.dataset.count);
    let c = 0;
    const interval = setInterval(() => {
      c = Math.min(c + Math.ceil(target/30), target);
      el.textContent = c;
      if (c >= target) clearInterval(interval);
    }, 40);
  });
}

// ── Auth Login ──
function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const btn      = document.getElementById('login-btn');
  setButtonLoading(btn, true);
  setTimeout(() => {
    const user = Store.users.find(u => u.email === email && u.password === password);
    if (!user) { setButtonLoading(btn, false); showToast('error','Credenciales incorrectas','Verifica tu email y contraseña'); return; }
    setSession(user);
    setButtonLoading(btn, false);
    showToast('success', `Bienvenido, ${user.name.split(' ')[0]}!`, 'Acceso autorizado');
    setTimeout(() => { if (user.role === 'admin') showPage('dashboard-admin'); else showPage('restaurants'); }, 600);
  }, 800);
}

function quickLogin(role) {
  const user = Store.users.find(u => u.role === role);
  if (!user) return;
  setSession(user);
  showToast('success', `Demo ${role}`, 'Accediendo...');
  setTimeout(() => { if (user.role === 'admin') showPage('dashboard-admin'); else showPage('restaurants'); }, 500);
}

function demoLogin() { quickLogin('cliente'); }

// ── Auth Register ──
function handleRegister(e) {
  e.preventDefault();
  const name     = document.getElementById('reg-name').value.trim();
  const phone    = document.getElementById('reg-phone').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const btn      = document.getElementById('register-btn');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('error','Email inválido','Ingresa un correo electrónico válido'); return; }
  const users = Store.users;
  if (users.find(u => u.email === email)) { showToast('error','Ya existe una cuenta','Este email ya está registrado'); return; }
  if (password.length < 8) { showToast('error','Contraseña débil','Mínimo 8 caracteres'); return; }
  setButtonLoading(btn, true);
  setTimeout(() => {
    const newUser = { id:'u_'+Date.now(), name, phone, email, password, role:'cliente' };
    Store.users = [...users, newUser];
    setSession(newUser);
    setButtonLoading(btn, false);
    showToast('success', '¡Cuenta creada!', `Bienvenido a SpeedyDomi, ${name.split(' ')[0]}`);
    setTimeout(() => showPage('restaurants'), 600);
  }, 900);
}

// ── Logout ──
function logout() {
  clearSession();
  showToast('info','Sesión cerrada','Hasta pronto');
  setTimeout(() => showPage('landing'), 400);
}

// ── Client Dashboard ──
function initClientDashboard() {
  const user = requireAuth();
  if (!user) { showPage('login'); return; }
  const rest = getActiveRestaurant();
  if (!rest) { showPage('restaurants'); return; }
  currentUser = user;
  const initials = getInitials(user.name);
  setEls({ 'client-avatar': initials, 'client-name': user.name, 'topbar-avatar': initials });
  updateRestaurantBreadcrumb('client');
  setTodayDate();
  setDefaultDate();
  loadAvailability();
  renderMyReservations();
  renderHistory();
  populateTableSelect();
}

function setTodayDate() {
  const el = document.getElementById('topbar-date');
  if (el) el.textContent = new Date().toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'});
}

function updateRestaurantBreadcrumb(role) {
  const rest = getActiveRestaurant();
  const el = document.getElementById(`${role}-restaurant-breadcrumb`);
  if (el && rest) {
    el.innerHTML = `
      <button class="breadcrumb-back" onclick="goBackToRestaurants()">← Restaurantes</button>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">
        <span class="breadcrumb-dot ${rest.status}"></span>
        ${rest.name}
      </span>`;
    el.style.display = 'flex';
  }
}

function setDefaultDate() {
  const today = getTodayStr();
  const avail = document.getElementById('avail-date'); if (avail) avail.value = today;
  const res   = document.getElementById('res-date');   if (res)   res.value   = today;
}

function loadAvailability() {
  const date   = document.getElementById('avail-date')?.value;
  const time   = document.getElementById('avail-time')?.value;
  const guests = parseInt(document.getElementById('avail-guests')?.value) || 0;
  const restId = Store.activeRestaurantId;
  const tables = Store.tables.filter(t => !restId || t.restaurantId === restId);
  const reservedTableIds = new Set(
    Store.reservations.filter(r => r.date === date && (!time || r.time === time) && r.status !== 'cancelled').map(r => r.tableId)
  );
  const grid = document.getElementById('tables-grid-client');
  if (!grid) return;
  let filtered = tables.filter(t => !guests || t.capacity >= guests);
  grid.innerHTML = '';
  filtered.forEach((table, i) => {
    let displayStatus = table.status;
    if (reservedTableIds.has(table.id) && table.status === 'free') displayStatus = 'reserved';
    const card = document.createElement('div');
    card.className = `table-card ${displayStatus}`;
    card.style.animationDelay = `${i*40}ms`;
    card.innerHTML = `
      <div class="table-number">T${table.number}</div>
      <div class="table-capacity">👥 ${table.capacity} personas</div>
      <div class="table-location">📍 ${table.location}</div>
      <div class="table-status-badge badge-${displayStatus}">${statusLabel(displayStatus)}</div>`;
    if (displayStatus === 'free') { card.title = 'Clic para reservar'; card.addEventListener('click', () => preSelectTable(table)); }
    grid.appendChild(card);
  });
  if (!filtered.length) grid.innerHTML = emptyState('🪑','Sin resultados','No hay mesas que coincidan con los filtros');
}

function preSelectTable(table) {
  const navItem = document.querySelector('[data-tab="new-reservation"]');
  if (navItem) navItem.click();
  setTimeout(() => { const sel = document.getElementById('res-table'); if (sel) sel.value = table.id; }, 200);
}

function populateTableSelect() {
  const sel = document.getElementById('res-table');
  if (!sel) return;
  const restId = Store.activeRestaurantId;
  const tables = Store.tables.filter(t => t.status === 'free' && (!restId || t.restaurantId === restId));
  sel.innerHTML = '<option value="">Seleccionar mesa</option>' +
    tables.map(t => `<option value="${t.id}">Mesa ${t.number} — ${t.capacity} personas (${t.location})</option>`).join('');
}

function filterTablesByGuests() {
  const guests = parseInt(document.getElementById('res-guests')?.value) || 0;
  const sel = document.getElementById('res-table');
  if (!sel) return;
  const restId = Store.activeRestaurantId;
  const tables = Store.tables.filter(t => t.status === 'free' && (!guests || t.capacity >= guests) && (!restId || t.restaurantId === restId));
  sel.innerHTML = '<option value="">Seleccionar mesa</option>' +
    tables.map(t => `<option value="${t.id}">Mesa ${t.number} — ${t.capacity} personas (${t.location})</option>`).join('');
}

// ── New Reservation ──
function handleNewReservation(e) {
  e.preventDefault();
  const user = requireAuth(); if (!user) return;
  const date    = document.getElementById('res-date').value;
  const time    = document.getElementById('res-time').value;
  const guests  = document.getElementById('res-guests').value;
  const tableId = document.getElementById('res-table').value;
  const notes   = document.getElementById('res-notes').value.trim();
  if (date < getTodayStr()) { showToast('error','Fecha inválida','No puedes reservar en fechas pasadas'); return; }
  const conflict = Store.reservations.find(r => r.tableId === tableId && r.date === date && r.time === time && r.status !== 'cancelled');
  if (conflict) { showToast('warning','Mesa no disponible','Esa mesa ya está reservada en ese horario'); return; }
  const newRes = {
    id: 'r_'+Date.now(), userId: user.id, restaurantId: Store.activeRestaurantId||null,
    tableId, date, time, guests: parseInt(guests), status: 'confirmed', notes, createdAt: new Date().toISOString()
  };
  Store.reservations = [...Store.reservations, newRes];
  showToast('success','¡Reserva confirmada!',`Mesa reservada para el ${formatDate(date)} a las ${formatTime(time)}`);
  document.getElementById('reservation-form').reset();
  setDefaultDate();
  setTimeout(() => { const n = document.querySelector('[data-tab="my-reservations"]'); if (n) n.click(); }, 800);
}

// ── My Reservations ──
function renderMyReservations() {
  const user = requireAuth(); if (!user) return;
  const container = document.getElementById('my-reservations-list'); if (!container) return;
  const restId = Store.activeRestaurantId;
  const reservations = Store.reservations.filter(r =>
    r.userId === user.id && ['confirmed','pending'].includes(r.status) && (!restId || r.restaurantId === restId)
  );
  if (!reservations.length) { container.innerHTML = emptyState('📋','Sin reservas activas','Crea una reserva para verla aquí'); return; }
  const tables = Store.tables;
  container.innerHTML = '<div class="reservation-list">' +
    reservations.map(r => { const table = tables.find(t => t.id === r.tableId)||{}; return reservationCard(r, table, true); }).join('') +
  '</div>';
}

function renderHistory() {
  const user = requireAuth(); if (!user) return;
  const filter = document.getElementById('history-filter')?.value || 'all';
  const container = document.getElementById('history-list'); if (!container) return;
  const restId = Store.activeRestaurantId;
  let reservations = Store.reservations.filter(r => r.userId === user.id && (!restId || r.restaurantId === restId));
  if (filter !== 'all') reservations = reservations.filter(r => r.status === filter);
  reservations.sort((a,b) => new Date(b.date)-new Date(a.date));
  if (!reservations.length) { container.innerHTML = emptyState('📅','Sin historial','Aquí aparecerán todas tus reservas'); return; }
  const tables = Store.tables;
  container.innerHTML = '<div class="reservation-list">' +
    reservations.map(r => { const table = tables.find(t => t.id === r.tableId)||{}; return reservationCard(r, table, false); }).join('') +
  '</div>';
}

function reservationCard(r, table, showActions) {
  const canModify = showActions && ['confirmed','pending'].includes(r.status);
  return `
    <div class="reservation-card" id="rcard-${r.id}">
      <div class="res-date-block">
        <div class="res-date-day">${formatDay(r.date)}</div>
        <div class="res-date-month">${formatMonth(r.date)}</div>
      </div>
      <div class="res-divider"></div>
      <div class="res-info">
        <div class="res-title">Mesa ${table.number||'?'} — ${table.location||''}</div>
        <div class="res-meta">⏰ ${formatTime(r.time)} &nbsp;·&nbsp; 👥 ${r.guests} personas &nbsp;·&nbsp; ${formatDate(r.date)}</div>
        ${r.notes ? `<div class="res-notes">💬 ${r.notes}</div>` : ''}
      </div>
      <div class="res-actions">
        <span class="status-badge status-${r.status}">${statusLabel(r.status)}</span>
        ${canModify ? `
          <button class="btn btn-ghost btn-sm" onclick="openEditModal('${r.id}')">✏️ Editar</button>
          <button class="btn btn-ghost btn-sm" onclick="openCancelModal('${r.id}')">✕ Cancelar</button>
        ` : ''}
      </div>
    </div>`;
}

// ── Cancel ──
function openCancelModal(resId) { document.getElementById('cancel-res-id').value = resId; openModal('modal-cancel'); }
function confirmCancel() {
  updateReservationStatus(document.getElementById('cancel-res-id').value, 'cancelled');
  closeModal('modal-cancel');
  showToast('info','Reserva cancelada','Tu reserva ha sido cancelada exitosamente');
  renderMyReservations(); renderHistory();
}

// ── Edit ──
function openEditModal(resId) {
  const res = Store.reservations.find(r => r.id === resId); if (!res) return;
  document.getElementById('edit-res-id').value  = resId;
  document.getElementById('edit-date').value    = res.date;
  document.getElementById('edit-time').value    = res.time;
  document.getElementById('edit-notes').value   = res.notes||'';
  openModal('modal-edit');
}
function confirmEdit(e) {
  e.preventDefault();
  const id    = document.getElementById('edit-res-id').value;
  const date  = document.getElementById('edit-date').value;
  const time  = document.getElementById('edit-time').value;
  const notes = document.getElementById('edit-notes').value.trim();
  if (date < getTodayStr()) { showToast('error','Fecha inválida','No puedes reservar en fechas pasadas'); return; }
  Store.reservations = Store.reservations.map(r => r.id === id ? {...r, date, time, notes} : r);
  closeModal('modal-edit');
  showToast('success','Reserva actualizada','Los cambios han sido guardados');
  renderMyReservations(); renderHistory();
}

function updateReservationStatus(id, status) {
  Store.reservations = Store.reservations.map(r => r.id === id ? {...r, status} : r);
}

// ── Admin Dashboard ──
function initAdminDashboard() {
  const user = requireAuth();
  if (!user || user.role !== 'admin') { showPage('login'); return; }
  currentUser = user;
  const initials = getInitials(user.name);
  setEls({'admin-avatar':initials,'admin-name':user.name,'admin-topbar-avatar':initials});
  const rest = getActiveRestaurant();
  if (rest) updateRestaurantBreadcrumb('admin');
  setTodayDate();
  renderAdminOverview();
  renderAdminReservations();
  renderAdminTables();
  renderAnalytics();
  renderAdminRestaurants();
}

function renderAdminOverview() {
  const reservations = Store.reservations;
  const tables = Store.tables;
  const today  = getTodayStr();
  const restId = Store.activeRestaurantId;
  const filteredRes    = restId ? reservations.filter(r => r.restaurantId === restId) : reservations;
  const filteredTables = restId ? tables.filter(t => t.restaurantId === restId) : tables;
  const todayRes = filteredRes.filter(r => r.date === today && r.status !== 'cancelled');
  const weekStart = new Date(); weekStart.setDate(weekStart.getDate()-weekStart.getDay());
  const weekRes = filteredRes.filter(r => new Date(r.date) >= weekStart && r.status !== 'cancelled');
  animateKPI('kpi-today',  todayRes.length);
  animateKPI('kpi-week',   weekRes.length);
  animateKPI('kpi-tables', filteredTables.filter(t => t.status !== 'maintenance').length);
  animateKPI('kpi-clients', new Set(filteredRes.map(r => r.userId)).size);

  const container = document.getElementById('recent-reservations-overview');
  if (container) {
    const recent = [...filteredRes].sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);
    container.innerHTML = recent.length ? recent.map(r => {
      const table = Store.tables.find(t => t.id === r.tableId)||{};
      const user  = Store.users.find(u => u.id === r.userId)||{};
      return `<div class="reservation-card" style="padding:14px 16px;">
        <div class="res-date-block"><div class="res-date-day" style="font-size:20px">${formatDay(r.date)}</div><div class="res-date-month">${formatMonth(r.date)}</div></div>
        <div class="res-info"><div class="res-title">${user.name||'Cliente'} — Mesa ${table.number||'?'}</div><div class="res-meta">${formatTime(r.time)} · ${r.guests} personas</div></div>
        <span class="status-badge status-${r.status}">${statusLabel(r.status)}</span>
      </div>`;
    }).join('') : emptyState('📋','Sin reservas','');
  }
  const miniGrid = document.getElementById('tables-mini');
  if (miniGrid) {
    miniGrid.innerHTML = filteredTables.map(t =>
      `<div class="table-mini ${t.status}">T${t.number}<br/><small>${statusLabel(t.status)}</small></div>`
    ).join('');
  }
}

function animateKPI(id, target) {
  const el = document.getElementById(id); if (!el) return;
  let c = 0; const step = Math.max(1, Math.ceil(target/20));
  const timer = setInterval(() => { c = Math.min(c+step, target); el.textContent = c; if (c >= target) clearInterval(timer); }, 40);
}

function renderAdminReservations() {
  const filter = document.getElementById('admin-res-filter')?.value || 'all';
  const container = document.getElementById('admin-reservations-list'); if (!container) return;
  const restId = Store.activeRestaurantId;
  let reservations = restId ? Store.reservations.filter(r => r.restaurantId === restId) : Store.reservations;
  if (filter !== 'all') reservations = reservations.filter(r => r.status === filter);
  reservations = [...reservations].sort((a,b) => new Date(b.date)-new Date(a.date));
  if (!reservations.length) { container.innerHTML = emptyState('📋','Sin reservas','No hay reservas que coincidan'); return; }
  const tables = Store.tables; const users = Store.users;
  container.innerHTML = `<table class="admin-res-table"><thead><tr>
    <th>Cliente</th><th>Fecha</th><th>Hora</th><th>Mesa</th><th>Personas</th><th>Estado</th><th>Acciones</th>
  </tr></thead><tbody>${reservations.map(r => {
    const table = tables.find(t => t.id === r.tableId)||{};
    const user  = users.find(u => u.id === r.userId)||{name:'Desconocido'};
    return `<tr>
      <td>${user.name}</td><td>${formatDate(r.date)}</td><td>${formatTime(r.time)}</td>
      <td>Mesa ${table.number||'?'} (${table.location||''})</td><td>👥 ${r.guests}</td>
      <td><span class="status-badge status-${r.status}">${statusLabel(r.status)}</span></td>
      <td><div class="table-actions">
        ${r.status==='pending'    ? `<button class="btn btn-sm btn-outline" onclick="adminConfirmRes('${r.id}')">✓ Confirmar</button>` : ''}
        ${r.status!=='cancelled'  ? `<button class="btn btn-sm btn-ghost" onclick="openReassignModal('${r.id}')">⟳ Reasignar</button>` : ''}
        ${r.status!=='cancelled'  ? `<button class="btn btn-sm btn-ghost" style="color:var(--danger)" onclick="adminCancelRes('${r.id}')">✕</button>` : ''}
      </div></td>
    </tr>`;
  }).join('')}</tbody></table>`;
}

function adminConfirmRes(id) { updateReservationStatus(id,'confirmed'); showToast('success','Reserva confirmada','El cliente ha sido notificado'); renderAdminReservations(); renderAdminOverview(); }
function adminCancelRes(id)  { updateReservationStatus(id,'cancelled'); showToast('info','Reserva cancelada','La reserva fue cancelada'); renderAdminReservations(); renderAdminOverview(); }

function openReassignModal(resId) {
  const reservation = Store.reservations.find(r => r.id === resId);
  if (!reservation) return;
  document.getElementById('reassign-res-id').value = resId;
  const sel = document.getElementById('reassign-table');
  sel.innerHTML = Store.tables.filter(t => t.status !== 'maintenance' && t.restaurantId === reservation.restaurantId).map(t =>
    `<option value="${t.id}">Mesa ${t.number} — ${t.capacity} personas (${t.location})</option>`
  ).join('');
  if (!sel.innerHTML) sel.innerHTML = '<option value="">No hay mesas disponibles para este restaurante</option>';
  openModal('modal-reassign');
}
function confirmReassign() {
  const id = document.getElementById('reassign-res-id').value;
  const tableId = document.getElementById('reassign-table').value;
  if (!tableId) { showToast('warning','Sin mesas','Crea una mesa para este restaurante primero'); return; }
  Store.reservations = Store.reservations.map(r => r.id === id ? {...r, tableId} : r);
  closeModal('modal-reassign');
  showToast('success','Mesa reasignada','La reserva fue actualizada exitosamente');
  renderAdminReservations();
}

function renderAdminTables() {
  const container = document.getElementById('tables-admin-grid'); if (!container) return;
  const restId = Store.activeRestaurantId;
  if (!restId) {
    container.innerHTML = emptyState('🍽️','Selecciona un restaurante','Elige un restaurante para ver y crear sus mesas');
    return;
  }
  const tables = Store.tables.filter(t => t.restaurantId === restId);
  if (!tables.length) {
    container.innerHTML = emptyState('🪑','Sin mesas','Crea la primera mesa para este restaurante');
    return;
  }
  container.innerHTML = tables.map(t => `
    <div class="table-admin-card" id="tcard-${t.id}">
      <div class="tac-header">
        <div class="tac-number">Mesa ${t.number}</div>
        <div class="tac-actions">
          <button class="icon-btn" onclick="openTableModal('${t.id}')">✏️</button>
          <button class="icon-btn danger" onclick="deleteTable('${t.id}')">🗑️</button>
        </div>
      </div>
      <div class="tac-capacity">👥 ${t.capacity} personas</div>
      <div class="tac-info">📍 ${t.location}</div>
      <span class="table-status-badge badge-${t.status}">${statusLabel(t.status)}</span>
    </div>`).join('');
}
function openTableModal(tableId) {
  const restId = Store.activeRestaurantId;
  if (!restId && !tableId) {
    showToast('warning','Selecciona un restaurante','Primero elige el restaurante donde crearás la mesa');
    const nav = document.querySelector('[data-tab="admin-restaurants"]');
    if (nav) switchTab(nav, 'admin');
    return;
  }
  const title = document.getElementById('table-modal-title');
  document.getElementById('table-form').reset();
  document.getElementById('table-id').value = '';
  if (tableId) {
    const table = Store.tables.find(t => t.id === tableId); if (!table) return;
    title.textContent = 'Editar mesa';
    document.getElementById('table-id').value       = table.id;
    document.getElementById('table-number').value   = table.number;
    document.getElementById('table-capacity').value = table.capacity;
    document.getElementById('table-location').value = table.location;
    document.getElementById('table-status').value   = table.status;
  } else { title.textContent = 'Nueva mesa'; }
  openModal('modal-table');
}

function saveTable(e) {
  e.preventDefault();
  const id       = document.getElementById('table-id').value;
  const number   = parseInt(document.getElementById('table-number').value);
  const capacity = parseInt(document.getElementById('table-capacity').value);
  const location = document.getElementById('table-location').value;
  const status   = document.getElementById('table-status').value;
  const restId   = Store.activeRestaurantId;
  let tables = Store.tables;
  if (id) {
    const current = tables.find(t => t.id === id);
    const tableRestId = current?.restaurantId || restId;
    if (tables.some(t => t.id !== id && t.restaurantId === tableRestId && t.number === number)) {
      showToast('error','Número duplicado',`Ya existe una mesa con el número ${number} en este restaurante`);
      return;
    }
    tables = tables.map(t => t.id === id ? {...t, number, capacity, location, status, restaurantId: tableRestId} : t);
    showToast('success','Mesa actualizada',`Mesa ${number} fue modificada exitosamente`);
  } else {
    if (!restId) {
      showToast('warning','Selecciona un restaurante','Primero elige el restaurante donde crearás la mesa');
      return;
    }
    if (tables.find(t => t.restaurantId === restId && t.number === number)) {
      showToast('error','Número duplicado',`Ya existe una mesa con el número ${number} en este restaurante`);
      return;
    }
    tables = [...tables, {id:'t_'+Date.now(), number, capacity, location, status, restaurantId: restId}];
    showToast('success','Mesa creada',`Mesa ${number} agregada exitosamente`);
  }
  Store.tables = tables; closeModal('modal-table'); renderAdminTables(); renderAdminOverview();
}
function deleteTable(id) {
  const table = Store.tables.find(t => t.id === id); if (!table) return;
  if (Store.reservations.some(r => r.tableId === id && ['confirmed','pending'].includes(r.status))) { showToast('warning','Mesa en uso','No puedes eliminar una mesa con reservas activas'); return; }
  Store.tables = Store.tables.filter(t => t.id !== id);
  showToast('info','Mesa eliminada',`Mesa ${table.number} fue eliminada`);
  renderAdminTables(); renderAdminOverview();
}

// ── Admin Restaurants ──
function renderAdminRestaurants() {
  const container = document.getElementById('admin-restaurants-grid'); if (!container) return;
  const restaurants = Store.restaurants;
  if (!restaurants.length) { container.innerHTML = emptyState('🍽️','Sin restaurantes','Agrega tu primer restaurante'); return; }
  container.innerHTML = restaurants.map(r => `
    <div class="rest-admin-card" id="restad-${r.id}">
      <div class="rest-admin-img">
        <img src="${r.image}" alt="${r.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=60'" />
        <span class="restaurant-status-badge ${r.status}"><span class="status-dot"></span>${r.status==='open'?'Abierto':'Cerrado'}</span>
      </div>
      <div class="rest-admin-body">
        <div class="rest-admin-header">
          <div><div class="rest-admin-name">${r.name}</div><div class="rest-admin-cuisine">${r.cuisine}</div></div>
          <div class="tac-actions">
            <button class="icon-btn" onclick="openRestaurantModal('${r.id}')">✏️</button>
            <button class="icon-btn danger" onclick="deleteRestaurant('${r.id}')">🗑️</button>
          </div>
        </div>
        <p class="rest-admin-desc">${r.description}</p>
        <div class="rest-admin-meta"><span>📍 ${r.address}</span><span>🕐 ${r.schedule}</span></div>
        <div class="rest-admin-footer">
          <button class="btn btn-outline btn-sm" onclick="selectRestaurantAdmin('${r.id}')">Gestionar este restaurante</button>
          <div class="rest-admin-rating">⭐ ${r.rating}</div>
        </div>
      </div>
    </div>`).join('');
}

function selectRestaurantAdmin(id) {
  setActiveRestaurant(id);
  const rest = getActiveRestaurant();
  showToast('success',`${rest.name}`,'Restaurante activo para gestión');
  updateRestaurantBreadcrumb('admin');
  renderAdminTables();
  const nav = document.querySelector('[data-tab="admin-overview"]');
  if (nav) switchTab(nav, 'admin');
}

function openRestaurantModal(restId) {
  const titleEl = document.getElementById('restaurant-modal-title');
  document.getElementById('restaurant-form').reset();
  document.getElementById('rest-id').value = '';
  document.getElementById('rest-preview-img').src = '';
  document.getElementById('rest-preview-img').style.display = 'none';
  if (restId) {
    const rest = Store.restaurants.find(r => r.id === restId); if (!rest) return;
    titleEl.textContent = 'Editar restaurante';
    document.getElementById('rest-id').value             = rest.id;
    document.getElementById('rest-modal-name').value     = rest.name;
    document.getElementById('rest-modal-description').value = rest.description;
    document.getElementById('rest-modal-address').value  = rest.address;
    document.getElementById('rest-modal-schedule').value = rest.schedule;
    document.getElementById('rest-modal-cuisine').value  = rest.cuisine;
    document.getElementById('rest-modal-image').value    = rest.image;
    document.getElementById('rest-modal-status').value   = rest.status;
    document.getElementById('rest-modal-rating').value   = rest.rating;
    const prev = document.getElementById('rest-preview-img');
    if (rest.image) { prev.src = rest.image; prev.style.display = 'block'; }
  } else { titleEl.textContent = 'Nuevo restaurante'; }
  openModal('modal-restaurant');
}

function previewRestImage() {
  const url = document.getElementById('rest-modal-image').value.trim();
  const prev = document.getElementById('rest-preview-img');
  if (url) { prev.src = url; prev.style.display = 'block'; } else { prev.style.display = 'none'; }
}

function saveRestaurant(e) {
  e.preventDefault();
  const id          = document.getElementById('rest-id').value;
  const name        = document.getElementById('rest-modal-name').value.trim();
  const description = document.getElementById('rest-modal-description').value.trim();
  const address     = document.getElementById('rest-modal-address').value.trim();
  const schedule    = document.getElementById('rest-modal-schedule').value.trim();
  const cuisine     = document.getElementById('rest-modal-cuisine').value.trim();
  const image       = document.getElementById('rest-modal-image').value.trim();
  const status      = document.getElementById('rest-modal-status').value;
  const rating      = parseFloat(document.getElementById('rest-modal-rating').value)||4.5;
  let restaurants = Store.restaurants;
  if (id) {
    restaurants = restaurants.map(r => r.id === id ? {...r, name, description, address, schedule, cuisine, image, status, rating} : r);
    showToast('success','Restaurante actualizado',`${name} fue modificado exitosamente`);
  } else {
    restaurants = [...restaurants, {id:'rest_'+Date.now(), name, description, address, schedule, cuisine, image, status, rating}];
    showToast('success','Restaurante creado',`${name} fue agregado al sistema`);
  }
  Store.restaurants = restaurants; closeModal('modal-restaurant'); renderAdminRestaurants();
}

function deleteRestaurant(id) {
  const rest = Store.restaurants.find(r => r.id === id); if (!rest) return;
  document.getElementById('delete-rest-id').value = id;
  document.getElementById('delete-rest-name').textContent = rest.name;
  openModal('modal-delete-restaurant');
}

function confirmDeleteRestaurant() {
  const id = document.getElementById('delete-rest-id').value;
  const rest = Store.restaurants.find(r => r.id === id);
  Store.restaurants = Store.restaurants.filter(r => r.id !== id);
  if (Store.activeRestaurantId === id) clearActiveRestaurant();
  closeModal('modal-delete-restaurant');
  showToast('info','Restaurante eliminado',`${rest?.name||''} fue eliminado`);
  renderAdminRestaurants();
}

// ── Analytics ──
function renderAnalytics() { drawWeeklyChart(); drawHoursChart(); renderFrequentClients(); renderMonthMetrics(); }

function drawWeeklyChart() {
  const canvas = document.getElementById('chart-weekly'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth||600; const H = 220;
  canvas.width = W; canvas.height = H;
  const days = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  const data = [8,12,6,15,20,28,18];
  const maxVal = Math.max(...data);
  ctx.clearRect(0,0,W,H);
  const pad = {top:20,right:20,bottom:40,left:40};
  const chartW = W-pad.left-pad.right; const chartH = H-pad.top-pad.bottom;
  const barW = chartW/days.length;
  for (let i=0;i<=4;i++) { const y=pad.top+(chartH/4)*i; ctx.strokeStyle='rgba(255,255,255,0.05)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(pad.left,y); ctx.lineTo(W-pad.right,y); ctx.stroke(); }
  data.forEach((val,i) => {
    const x=pad.left+barW*i+barW*0.2; const bW=barW*0.6; const bH=(val/maxVal)*chartH; const y=pad.top+chartH-bH;
    const grad=ctx.createLinearGradient(0,y,0,y+bH); grad.addColorStop(0,'rgba(245,166,35,0.9)'); grad.addColorStop(1,'rgba(0,212,170,0.6)');
    ctx.fillStyle=grad; ctx.beginPath(); ctx.roundRect(x,y,bW,bH,[6,6,0,0]); ctx.fill();
    ctx.fillStyle='rgba(240,240,248,0.7)'; ctx.font='11px DM Sans,sans-serif'; ctx.textAlign='center'; ctx.fillText(val,x+bW/2,y-6);
    ctx.fillStyle='rgba(153,153,184,0.8)'; ctx.fillText(days[i],x+bW/2,H-10);
  });
}

function drawHoursChart() {
  const canvas = document.getElementById('chart-hours'); if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth||600; const H = 220;
  canvas.width = W; canvas.height = H;
  const hours = ['12','13','14','19','20','21']; const data = [15,22,18,30,35,25];
  const maxVal = Math.max(...data);
  const pad = {top:20,right:20,bottom:40,left:40};
  const chartW = W-pad.left-pad.right; const chartH = H-pad.top-pad.bottom;
  ctx.clearRect(0,0,W,H);
  const points = data.map((val,i) => ({x:pad.left+(chartW/(data.length-1))*i, y:pad.top+chartH-(val/maxVal)*chartH}));
  const areaGrad = ctx.createLinearGradient(0,pad.top,0,pad.top+chartH);
  areaGrad.addColorStop(0,'rgba(0,212,170,0.25)'); areaGrad.addColorStop(1,'rgba(0,212,170,0)');
  ctx.beginPath(); ctx.moveTo(points[0].x,pad.top+chartH); points.forEach(p => ctx.lineTo(p.x,p.y)); ctx.lineTo(points[points.length-1].x,pad.top+chartH); ctx.closePath(); ctx.fillStyle=areaGrad; ctx.fill();
  ctx.beginPath(); ctx.moveTo(points[0].x,points[0].y); points.forEach(p => ctx.lineTo(p.x,p.y)); ctx.strokeStyle='rgba(0,212,170,0.9)'; ctx.lineWidth=2.5; ctx.lineJoin='round'; ctx.stroke();
  points.forEach((p,i) => {
    ctx.beginPath(); ctx.arc(p.x,p.y,5,0,Math.PI*2); ctx.fillStyle='#00d4aa'; ctx.fill(); ctx.strokeStyle='#18181f'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle='rgba(240,240,248,0.7)'; ctx.font='11px DM Sans,sans-serif'; ctx.textAlign='center'; ctx.fillText(data[i],p.x,p.y-10);
    ctx.fillStyle='rgba(153,153,184,0.8)'; ctx.fillText(hours[i]+'h',p.x,H-10);
  });
}

function renderFrequentClients() {
  const container = document.getElementById('frequent-clients'); if (!container) return;
  const counts = {};
  Store.reservations.filter(r => r.status !== 'cancelled').forEach(r => { counts[r.userId]=(counts[r.userId]||0)+1; });
  const sorted = Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,5);
  container.innerHTML = sorted.map(([uid,count],i) => {
    const user = Store.users.find(u => u.id === uid)||{name:'Desconocido'};
    return `<div class="client-row"><div class="client-rank">#${i+1}</div><div class="author-avatar small">${getInitials(user.name)}</div><div class="client-name">${user.name}</div><div class="client-count">${count} reservas</div></div>`;
  }).join('')||emptyState('👥','Sin datos','');
}

function renderMonthMetrics() {
  const container = document.getElementById('month-metrics'); if (!container) return;
  const reservations = Store.reservations;
  const total     = reservations.length;
  const confirmed = reservations.filter(r=>r.status==='confirmed').length;
  const cancelled = reservations.filter(r=>r.status==='cancelled').length;
  const rate = total ? Math.round((confirmed/total)*100) : 0;
  container.innerHTML = [
    ['Total reservas',total],['Confirmadas',confirmed],['Canceladas',cancelled],
    ['Tasa de confirmación',rate+'%'],['Mesas totales',Store.tables.length],
    ['En mantenimiento',Store.tables.filter(t=>t.status==='maintenance').length],
  ].map(([label,val]) => `<div class="metric-row"><span class="metric-label">${label}</span><span class="metric-value">${val}</span></div>`).join('');
}

// ── Tab Switching ──
function switchTab(el, role) {
  el.preventDefault ? el.preventDefault() : null;
  const tabId = el.dataset ? el.dataset.tab : el;
  const sidebar = document.getElementById(`${role}-sidebar`)||document.getElementById('client-sidebar');
  if (sidebar) {
    sidebar.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const activeItem = sidebar.querySelector(`[data-tab="${tabId}"]`);
    if (activeItem) activeItem.classList.add('active');
  }
  const page = role==='admin' ? 'page-dashboard-admin' : 'page-dashboard-client';
  document.querySelectorAll(`#${page} .tab-content`).forEach(t => t.classList.remove('active'));
  const target = document.getElementById(`tab-${tabId}`);
  if (target) target.classList.add('active');
  const titleEl = document.getElementById(`${role}-page-title`);
  if (titleEl && el.querySelector) titleEl.textContent = el.querySelector('span:last-child')?.textContent||tabId;
  if (tabId==='my-reservations')    renderMyReservations();
  if (tabId==='history')            renderHistory();
  if (tabId==='availability')       loadAvailability();
  if (tabId==='admin-overview')     renderAdminOverview();
  if (tabId==='admin-reservations') renderAdminReservations();
  if (tabId==='admin-tables')       renderAdminTables();
  if (tabId==='admin-analytics')    setTimeout(renderAnalytics, 50);
  if (tabId==='admin-restaurants')  renderAdminRestaurants();
  if (window.innerWidth <= 768) document.getElementById(`${role}-sidebar`)?.classList.remove('open');
}
function switchToAdminTab(tabId) { const n=document.querySelector(`[data-tab="${tabId}"]`); if(n) switchTab(n,'admin'); }

// ── Modals ──
function openModal(id)  { const el=document.getElementById(id); if(!el) return; el.classList.add('open'); document.body.style.overflow='hidden'; }
function closeModal(id) { const el=document.getElementById(id); if(!el) return; el.classList.remove('open'); document.body.style.overflow=''; }
document.addEventListener('keydown', e => { if(e.key==='Escape') { document.querySelectorAll('.modal-overlay.open').forEach(m=>m.classList.remove('open')); document.body.style.overflow=''; } });

// ── Sidebar ──
function toggleSidebar(id) { const sb=document.getElementById(id); if(!sb) return; sb.classList.toggle('open'); }

// ── Toasts ──
const TOAST_ICONS = {success:'✅',error:'❌',warning:'⚠️',info:'ℹ️'};
function showToast(type, title, message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${TOAST_ICONS[type]||'ℹ️'}</span><div class="toast-body"><div class="toast-title">${title}</div>${message?`<div class="toast-msg">${message}</div>`:''}</div><span class="toast-close" onclick="dismissToast(this)">✕</span>`;
  container.appendChild(toast);
  setTimeout(() => dismissToast(toast.querySelector('.toast-close')), 4000);
}
function dismissToast(closeBtn) { const toast=closeBtn.closest('.toast'); if(!toast) return; toast.classList.add('exit'); setTimeout(()=>toast.remove(),300); }

// ── Password ──
function togglePassword(inputId, btn) { const input=document.getElementById(inputId); if(!input) return; const isPass=input.type==='password'; input.type=isPass?'text':'password'; btn.textContent=isPass?'🙈':'👁'; }
function checkPasswordStrength(val) {
  const fill=document.getElementById('strength-fill'); const text=document.getElementById('strength-text'); if(!fill||!text) return;
  let score=0;
  if(val.length>=8) score++; if(/[A-Z]/.test(val)) score++; if(/[0-9]/.test(val)) score++; if(/[^A-Za-z0-9]/.test(val)) score++;
  const levels=[{w:'0%',color:'transparent',label:'Muy débil'},{w:'25%',color:'#ff4d6d',label:'Débil'},{w:'50%',color:'#f59e0b',label:'Regular'},{w:'75%',color:'#00c896',label:'Fuerte'},{w:'100%',color:'#00d4aa',label:'Muy fuerte ✓'}];
  const lvl=levels[score]; fill.style.width=lvl.w; fill.style.background=lvl.color; text.textContent=val?lvl.label:'Escribe una contraseña'; text.style.color=lvl.color||'var(--text-muted)';
}

// ── Utilities ──
function setButtonLoading(btn, loading) {
  if(!btn) return;
  const text=btn.querySelector('.btn-text'); const loader=btn.querySelector('.btn-loader'); if(!text||!loader) return;
  btn.disabled=loading; text.classList.toggle('hidden',loading); loader.classList.toggle('hidden',!loading);
}
function setEls(map) { Object.entries(map).forEach(([id,val])=>{ const el=document.getElementById(id); if(el) el.textContent=val; }); }
function getInitials(name) { if(!name) return '??'; return name.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase(); }
function statusLabel(status) {
  const map={free:'Disponible',occupied:'Ocupada',reserved:'Reservada',maintenance:'Mantenimiento',confirmed:'Confirmada',pending:'Pendiente',cancelled:'Cancelada',completed:'Completada'};
  return map[status]||status;
}
function emptyState(icon, title, subtitle) {
  return `<div class="empty-state"><div class="empty-state-icon">${icon}</div><h4>${title}</h4>${subtitle?`<p>${subtitle}</p>`:''}</div>`;
}

// ── Nav toggle ──
document.getElementById('nav-toggle')?.addEventListener('click', function() {
  const links=document.querySelector('.nav-links'); const actions=document.querySelector('.nav-actions');
  if(links) links.style.display=links.style.display==='flex'?'none':'flex';
  if(actions) actions.style.display=actions.style.display==='flex'?'none':'flex';
});

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const href=this.getAttribute('href'); if(href==='#') return;
    const target=document.querySelector(href); if(target) { e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});

// ── Init ──
(function init() {
  const session = getSession();
  const storedRestId = Store.activeRestaurantId;
  if (storedRestId) activeRestaurantId = storedRestId;
  if (session) {
    const user = Store.users.find(u => u.id === session.id);
    if (user) {
      currentUser = user;
      if (user.role === 'admin') showPage('dashboard-admin');
      else if (activeRestaurantId) showPage('dashboard-client');
      else showPage('restaurants');
      return;
    }
  }
  showPage('landing');
})();


