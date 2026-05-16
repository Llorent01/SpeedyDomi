/* ═══════════════════════════════════════════════
   SPEEDYDOMI — APPLICATION LOGIC
   Modular, clean, commented JavaScript
═══════════════════════════════════════════════ */

'use strict';

// ─────────────────────────────────────────────
// SEED DATA
// ─────────────────────────────────────────────

const SEED_TABLES = [
  { id: 't1', number: 1, capacity: 2, location: 'Interior', status: 'free' },
  { id: 't2', number: 2, capacity: 4, location: 'Interior', status: 'occupied' },
  { id: 't3', number: 3, capacity: 4, location: 'Terraza', status: 'free' },
  { id: 't4', number: 4, capacity: 6, location: 'Terraza', status: 'reserved' },
  { id: 't5', number: 5, capacity: 2, location: 'Bar', status: 'free' },
  { id: 't6', number: 6, capacity: 8, location: 'VIP', status: 'free' },
  { id: 't7', number: 7, capacity: 4, location: 'Interior', status: 'occupied' },
  { id: 't8', number: 8, capacity: 6, location: 'Terraza', status: 'free' },
  { id: 't9', number: 9, capacity: 2, location: 'Bar', status: 'maintenance' },
  { id: 't10', number: 10, capacity: 10, location: 'VIP', status: 'reserved' },
];

const SEED_USERS = [
  { id: 'u_admin', name: 'Administrador', email: 'admin@speedydomi.com', phone: '+57 300 000 0001', password: 'Admin123!', role: 'admin' },
  { id: 'u_cliente', name: 'Juan García', email: 'cliente@speedydomi.com', phone: '+57 300 000 0002', password: 'Cliente123!', role: 'cliente' },
];

const SEED_RESERVATIONS = [
  { id: 'r1', userId: 'u_cliente', tableId: 't2', date: getTodayStr(), time: '12:00', guests: 3, status: 'confirmed', notes: 'Cumpleaños', createdAt: new Date().toISOString() },
  { id: 'r2', userId: 'u_cliente', tableId: 't4', date: getFutureDate(2), time: '19:00', guests: 5, status: 'confirmed', notes: '', createdAt: new Date().toISOString() },
  { id: 'r3', userId: 'u_cliente', tableId: 't7', date: getPastDate(3), time: '20:00', guests: 4, status: 'completed', notes: 'Mesa con vista', createdAt: new Date().toISOString() },
  { id: 'r4', userId: 'u_admin', tableId: 't10', date: getTodayStr(), time: '21:00', guests: 8, status: 'confirmed', notes: 'Evento corporativo', createdAt: new Date().toISOString() },
  { id: 'r5', userId: 'u_cliente', tableId: 't3', date: getPastDate(7), time: '13:00', guests: 2, status: 'cancelled', notes: '', createdAt: new Date().toISOString() },
  { id: 'r6', userId: 'u_admin', tableId: 't6', date: getFutureDate(1), time: '19:00', guests: 6, status: 'pending', notes: '', createdAt: new Date().toISOString() },
];

// ─────────────────────────────────────────────
// DATE HELPERS
// ─────────────────────────────────────────────

function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}
function getFutureDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}
function getPastDate(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
}
function formatDate(str) {
  if (!str) return '';
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
}
function formatDay(str) {
  if (!str) return '--';
  return new Date(str + 'T00:00:00').getDate();
}
function formatMonth(str) {
  if (!str) return '';
  return new Date(str + 'T00:00:00').toLocaleDateString('es-CO', { month: 'short' }).toUpperCase();
}
function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':');
  const hour = parseInt(h);
  return `${hour > 12 ? hour - 12 : hour}:${m} ${hour >= 12 ? 'PM' : 'AM'}`;
}

// ─────────────────────────────────────────────
// STORAGE (localStorage with fallback)
// ─────────────────────────────────────────────

const Store = {
  _get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  _set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  },

  get users() { return this._get('sd_users', SEED_USERS); },
  set users(v) { this._set('sd_users', v); },

  get tables() { return this._get('sd_tables', SEED_TABLES); },
  set tables(v) { this._set('sd_tables', v); },

  get reservations() { return this._get('sd_reservations', SEED_RESERVATIONS); },
  set reservations(v) { this._set('sd_reservations', v); },

  get session() { return this._get('sd_session', null); },
  set session(v) { this._set('sd_session', v); },
};

// Initialize seed data on first load
(function initStore() {
  if (!localStorage.getItem('sd_users')) Store.users = SEED_USERS;
  if (!localStorage.getItem('sd_tables')) Store.tables = SEED_TABLES;
  if (!localStorage.getItem('sd_reservations')) Store.reservations = SEED_RESERVATIONS;
})();

// ─────────────────────────────────────────────
// SESSION / AUTH
// ─────────────────────────────────────────────

let currentUser = null;

function getSession() {
  return Store.session;
}
function setSession(user) {
  currentUser = user;
  Store.session = user;
}
function clearSession() {
  currentUser = null;
  Store.session = null;
}
function requireAuth() {
  const session = getSession();
  if (!session) return null;
  const users = Store.users;
  return users.find(u => u.id === session.id) || null;
}

// ─────────────────────────────────────────────
// PAGE NAVIGATION
// ─────────────────────────────────────────────

function showPage(name) {
  // Hide all
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });

  const pageMap = {
    landing: 'page-landing',
    login: 'page-login',
    register: 'page-register',
    'dashboard-client': 'page-dashboard-client',
    'dashboard-admin': 'page-dashboard-admin',
  };

  const id = pageMap[name];
  if (!id) return;

  const el = document.getElementById(id);
  if (!el) return;

  // Force reflow for animation
  el.style.display = 'block';
  requestAnimationFrame(() => {
    el.classList.add('active');
  });

  // Scroll to top
  window.scrollTo(0, 0);

  // Page-specific init
  if (name === 'landing') initLanding();
  if (name === 'dashboard-client') initClientDashboard();
  if (name === 'dashboard-admin') initAdminDashboard();
}

// ─────────────────────────────────────────────
// LANDING PAGE
// ─────────────────────────────────────────────

function initLanding() {
  initReveal();
  initNavScroll();
  animateCounters();
  animatePreviewCounters();
  setTodayDate();
}

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const handler = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handler, { passive: true });
  handler();
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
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
      c = Math.min(c + Math.ceil(target / 30), target);
      el.textContent = c;
      if (c >= target) clearInterval(interval);
    }, 40);
  });
}

// ─────────────────────────────────────────────
// AUTH — LOGIN
// ─────────────────────────────────────────────

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const btn = document.getElementById('login-btn');

  setButtonLoading(btn, true);

  // Simulate async auth
  setTimeout(() => {
    const users = Store.users;
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      setButtonLoading(btn, false);
      showToast('error', 'Credenciales incorrectas', 'Verifica tu email y contraseña');
      return;
    }

    setSession(user);
    setButtonLoading(btn, false);
    showToast('success', `Bienvenido, ${user.name.split(' ')[0]}!`, 'Acceso autorizado');

    setTimeout(() => {
      if (user.role === 'admin') showPage('dashboard-admin');
      else showPage('dashboard-client');
    }, 600);
  }, 800);
}

function quickLogin(role) {
  const users = Store.users;
  const user = users.find(u => u.role === role);
  if (!user) return;
  setSession(user);
  showToast('success', `Demo ${role}`, 'Accediendo...');
  setTimeout(() => {
    if (user.role === 'admin') showPage('dashboard-admin');
    else showPage('dashboard-client');
  }, 500);
}

function demoLogin() {
  quickLogin('cliente');
}

// ─────────────────────────────────────────────
// AUTH — REGISTER
// ─────────────────────────────────────────────

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const btn = document.getElementById('register-btn');

  // Validate email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('error', 'Email inválido', 'Ingresa un correo electrónico válido');
    return;
  }

  // Check duplicate
  const users = Store.users;
  if (users.find(u => u.email === email)) {
    showToast('error', 'Ya existe una cuenta', 'Este email ya está registrado');
    return;
  }

  // Password strength
  if (password.length < 8) {
    showToast('error', 'Contraseña débil', 'Mínimo 8 caracteres');
    return;
  }

  setButtonLoading(btn, true);

  setTimeout(() => {
    const newUser = {
      id: 'u_' + Date.now(),
      name, phone, email, password,
      role: 'cliente'
    };
    const updated = [...users, newUser];
    Store.users = updated;
    setSession(newUser);
    setButtonLoading(btn, false);
    showToast('success', '¡Cuenta creada!', `Bienvenido a SpeedyDomi, ${name.split(' ')[0]}`);
    setTimeout(() => showPage('dashboard-client'), 600);
  }, 900);
}

// ─────────────────────────────────────────────
// LOGOUT
// ─────────────────────────────────────────────

function logout() {
  clearSession();
  showToast('info', 'Sesión cerrada', 'Hasta pronto');
  setTimeout(() => showPage('landing'), 400);
}

// ─────────────────────────────────────────────
// CLIENT DASHBOARD
// ─────────────────────────────────────────────

function initClientDashboard() {
  const user = requireAuth();
  if (!user) { showPage('login'); return; }
  currentUser = user;

  // Set user info in UI
  const initials = getInitials(user.name);
  setEls({ 'client-avatar': initials, 'client-name': user.name, 'topbar-avatar': initials });

  setTodayDate();
  setDefaultDate();
  loadAvailability();
  renderMyReservations();
  renderHistory();
  populateTableSelect();
}

function setTodayDate() {
  const el = document.getElementById('topbar-date');
  if (el) {
    el.textContent = new Date().toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  // Also for landing preview (if present)
}

function setDefaultDate() {
  const avail = document.getElementById('avail-date');
  const res = document.getElementById('res-date');
  const today = getTodayStr();
  if (avail) avail.value = today;
  if (res) res.value = today;
}

function loadAvailability() {
  const date = document.getElementById('avail-date')?.value;
  const time = document.getElementById('avail-time')?.value;
  const guests = parseInt(document.getElementById('avail-guests')?.value) || 0;

  const tables = Store.tables;
  const reservations = Store.reservations;

  // Compute which tables are reserved for the given date+time
  const reservedTableIds = new Set(
    reservations
      .filter(r => r.date === date && (!time || r.time === time) && r.status !== 'cancelled')
      .map(r => r.tableId)
  );

  const grid = document.getElementById('tables-grid-client');
  if (!grid) return;

  // Filter by guests
  let filtered = tables.filter(t => !guests || t.capacity >= guests);

  grid.innerHTML = '';
  filtered.forEach((table, i) => {
    let displayStatus = table.status;
    if (reservedTableIds.has(table.id) && table.status === 'free') displayStatus = 'reserved';

    const card = document.createElement('div');
    card.className = `table-card ${displayStatus}`;
    card.style.animationDelay = `${i * 40}ms`;
    card.innerHTML = `
      <div class="table-number">T${table.number}</div>
      <div class="table-capacity">👥 ${table.capacity} personas</div>
      <div class="table-location">📍 ${table.location}</div>
      <div class="table-status-badge badge-${displayStatus}">${statusLabel(displayStatus)}</div>
    `;
    if (displayStatus === 'free') {
      card.title = 'Clic para reservar esta mesa';
      card.addEventListener('click', () => preSelectTable(table));
    }
    grid.appendChild(card);
  });

  if (!filtered.length) {
    grid.innerHTML = emptyState('🪑', 'Sin resultados', 'No hay mesas que coincidan con los filtros');
  }
}

function preSelectTable(table) {
  // Switch to reservation tab and preselect table
  const navItem = document.querySelector('[data-tab="new-reservation"]');
  if (navItem) navItem.click();
  setTimeout(() => {
    const sel = document.getElementById('res-table');
    if (sel) sel.value = table.id;
  }, 200);
}

function populateTableSelect() {
  const sel = document.getElementById('res-table');
  if (!sel) return;
  const tables = Store.tables.filter(t => t.status === 'free');
  sel.innerHTML = '<option value="">Seleccionar mesa</option>' +
    tables.map(t => `<option value="${t.id}">Mesa ${t.number} — ${t.capacity} personas (${t.location})</option>`).join('');
}

function filterTablesByGuests() {
  const guests = parseInt(document.getElementById('res-guests')?.value) || 0;
  const sel = document.getElementById('res-table');
  if (!sel) return;
  const tables = Store.tables.filter(t => t.status === 'free' && (!guests || t.capacity >= guests));
  sel.innerHTML = '<option value="">Seleccionar mesa</option>' +
    tables.map(t => `<option value="${t.id}">Mesa ${t.number} — ${t.capacity} personas (${t.location})</option>`).join('');
}

// ─────────────────────────────────────────────
// NEW RESERVATION
// ─────────────────────────────────────────────

function handleNewReservation(e) {
  e.preventDefault();
  const user = requireAuth();
  if (!user) return;

  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;
  const guests = document.getElementById('res-guests').value;
  const tableId = document.getElementById('res-table').value;
  const notes = document.getElementById('res-notes').value.trim();

  // Validate date is not in the past
  if (date < getTodayStr()) {
    showToast('error', 'Fecha inválida', 'No puedes reservar en fechas pasadas');
    return;
  }

  // Check availability
  const reservations = Store.reservations;
  const conflict = reservations.find(r =>
    r.tableId === tableId && r.date === date && r.time === time && r.status !== 'cancelled'
  );
  if (conflict) {
    showToast('warning', 'Mesa no disponible', 'Esa mesa ya está reservada en ese horario');
    return;
  }

  const newRes = {
    id: 'r_' + Date.now(),
    userId: user.id,
    tableId, date, time,
    guests: parseInt(guests),
    status: 'confirmed',
    notes,
    createdAt: new Date().toISOString()
  };

  Store.reservations = [...reservations, newRes];

  showToast('success', '¡Reserva confirmada!', `Mesa reservada para el ${formatDate(date)} a las ${formatTime(time)}`);
  document.getElementById('reservation-form').reset();
  setDefaultDate();

  // Switch to my reservations
  setTimeout(() => {
    const navItem = document.querySelector('[data-tab="my-reservations"]');
    if (navItem) navItem.click();
  }, 800);
}

// ─────────────────────────────────────────────
// MY RESERVATIONS
// ─────────────────────────────────────────────

function renderMyReservations() {
  const user = requireAuth();
  if (!user) return;
  const container = document.getElementById('my-reservations-list');
  if (!container) return;

  const reservations = Store.reservations.filter(r =>
    r.userId === user.id && ['confirmed', 'pending'].includes(r.status)
  );

  if (!reservations.length) {
    container.innerHTML = emptyState('📋', 'Sin reservas activas', 'Crea una reserva para verla aquí');
    return;
  }

  const tables = Store.tables;
  container.innerHTML = '<div class="reservation-list">' +
    reservations.map(r => {
      const table = tables.find(t => t.id === r.tableId) || {};
      return reservationCard(r, table, true);
    }).join('') +
  '</div>';
}

function renderHistory() {
  const user = requireAuth();
  if (!user) return;
  const filter = document.getElementById('history-filter')?.value || 'all';
  const container = document.getElementById('history-list');
  if (!container) return;

  let reservations = Store.reservations.filter(r => r.userId === user.id);
  if (filter !== 'all') reservations = reservations.filter(r => r.status === filter);

  // Sort by date desc
  reservations.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!reservations.length) {
    container.innerHTML = emptyState('📅', 'Sin historial', 'Aquí aparecerán todas tus reservas');
    return;
  }

  const tables = Store.tables;
  container.innerHTML = '<div class="reservation-list">' +
    reservations.map(r => {
      const table = tables.find(t => t.id === r.tableId) || {};
      return reservationCard(r, table, false);
    }).join('') +
  '</div>';
}

function reservationCard(r, table, showActions) {
  const canModify = showActions && ['confirmed', 'pending'].includes(r.status);
  return `
    <div class="reservation-card" id="rcard-${r.id}">
      <div class="res-date-block">
        <div class="res-date-day">${formatDay(r.date)}</div>
        <div class="res-date-month">${formatMonth(r.date)}</div>
      </div>
      <div class="res-divider"></div>
      <div class="res-info">
        <div class="res-title">Mesa ${table.number || '?'} — ${table.location || ''}</div>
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
    </div>
  `;
}

// ─────────────────────────────────────────────
// CANCEL RESERVATION
// ─────────────────────────────────────────────

function openCancelModal(resId) {
  document.getElementById('cancel-res-id').value = resId;
  openModal('modal-cancel');
}

function confirmCancel() {
  const id = document.getElementById('cancel-res-id').value;
  updateReservationStatus(id, 'cancelled');
  closeModal('modal-cancel');
  showToast('info', 'Reserva cancelada', 'Tu reserva ha sido cancelada exitosamente');
  renderMyReservations();
  renderHistory();
}

// ─────────────────────────────────────────────
// EDIT RESERVATION
// ─────────────────────────────────────────────

function openEditModal(resId) {
  const reservations = Store.reservations;
  const res = reservations.find(r => r.id === resId);
  if (!res) return;

  document.getElementById('edit-res-id').value = resId;
  document.getElementById('edit-date').value = res.date;
  document.getElementById('edit-time').value = res.time;
  document.getElementById('edit-notes').value = res.notes || '';
  openModal('modal-edit');
}

function confirmEdit(e) {
  e.preventDefault();
  const id = document.getElementById('edit-res-id').value;
  const date = document.getElementById('edit-date').value;
  const time = document.getElementById('edit-time').value;
  const notes = document.getElementById('edit-notes').value.trim();

  if (date < getTodayStr()) {
    showToast('error', 'Fecha inválida', 'No puedes reservar en fechas pasadas');
    return;
  }

  const reservations = Store.reservations.map(r =>
    r.id === id ? { ...r, date, time, notes } : r
  );
  Store.reservations = reservations;

  closeModal('modal-edit');
  showToast('success', 'Reserva actualizada', 'Los cambios han sido guardados');
  renderMyReservations();
  renderHistory();
}

function updateReservationStatus(id, status) {
  Store.reservations = Store.reservations.map(r =>
    r.id === id ? { ...r, status } : r
  );
}

// ─────────────────────────────────────────────
// ADMIN DASHBOARD
// ─────────────────────────────────────────────

function initAdminDashboard() {
  const user = requireAuth();
  if (!user || user.role !== 'admin') { showPage('login'); return; }
  currentUser = user;

  const initials = getInitials(user.name);
  setEls({ 'admin-avatar': initials, 'admin-name': user.name, 'admin-topbar-avatar': initials });

  setTodayDate();
  renderAdminOverview();
  renderAdminReservations();
  renderAdminTables();
  renderAnalytics();
}

function renderAdminOverview() {
  const reservations = Store.reservations;
  const tables = Store.tables;
  const today = getTodayStr();

  const todayRes = reservations.filter(r => r.date === today && r.status !== 'cancelled');
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekRes = reservations.filter(r => {
    const d = new Date(r.date);
    return d >= weekStart && r.status !== 'cancelled';
  });
  const uniqueClients = new Set(reservations.map(r => r.userId)).size;

  animateKPI('kpi-today', todayRes.length);
  animateKPI('kpi-week', weekRes.length);
  animateKPI('kpi-tables', tables.filter(t => t.status !== 'maintenance').length);
  animateKPI('kpi-clients', uniqueClients);

  // Recent reservations
  const container = document.getElementById('recent-reservations-overview');
  if (container) {
    const recent = [...reservations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
    const tbl = Store.tables;
    container.innerHTML = recent.length
      ? recent.map(r => {
          const table = tbl.find(t => t.id === r.tableId) || {};
          const user = Store.users.find(u => u.id === r.userId) || {};
          return `
            <div class="reservation-card" style="padding: 14px 16px;">
              <div class="res-date-block">
                <div class="res-date-day" style="font-size:20px">${formatDay(r.date)}</div>
                <div class="res-date-month">${formatMonth(r.date)}</div>
              </div>
              <div class="res-info">
                <div class="res-title">${user.name || 'Cliente'} — Mesa ${table.number || '?'}</div>
                <div class="res-meta">${formatTime(r.time)} · ${r.guests} personas</div>
              </div>
              <span class="status-badge status-${r.status}">${statusLabel(r.status)}</span>
            </div>
          `;
        }).join('')
      : emptyState('📋', 'Sin reservas', '');
  }

  // Tables mini
  const miniGrid = document.getElementById('tables-mini');
  if (miniGrid) {
    miniGrid.innerHTML = Store.tables.map(t =>
      `<div class="table-mini ${t.status}">T${t.number}<br/><small>${statusLabel(t.status)}</small></div>`
    ).join('');
  }
}

function animateKPI(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  let c = 0;
  const step = Math.max(1, Math.ceil(target / 20));
  const timer = setInterval(() => {
    c = Math.min(c + step, target);
    el.textContent = c;
    if (c >= target) clearInterval(timer);
  }, 40);
}

// ─────────────────────────────────────────────
// ADMIN RESERVATIONS
// ─────────────────────────────────────────────

function renderAdminReservations() {
  const filter = document.getElementById('admin-res-filter')?.value || 'all';
  const container = document.getElementById('admin-reservations-list');
  if (!container) return;

  let reservations = Store.reservations;
  if (filter !== 'all') reservations = reservations.filter(r => r.status === filter);
  reservations = [...reservations].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!reservations.length) {
    container.innerHTML = emptyState('📋', 'Sin reservas', 'No hay reservas que coincidan');
    return;
  }

  const tables = Store.tables;
  const users = Store.users;

  container.innerHTML = `
    <table class="admin-res-table">
      <thead>
        <tr>
          <th>Cliente</th>
          <th>Fecha</th>
          <th>Hora</th>
          <th>Mesa</th>
          <th>Personas</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        ${reservations.map(r => {
          const table = tables.find(t => t.id === r.tableId) || {};
          const user = users.find(u => u.id === r.userId) || { name: 'Desconocido' };
          return `
            <tr>
              <td>${user.name}</td>
              <td>${formatDate(r.date)}</td>
              <td>${formatTime(r.time)}</td>
              <td>Mesa ${table.number || '?'} (${table.location || ''})</td>
              <td>👥 ${r.guests}</td>
              <td><span class="status-badge status-${r.status}">${statusLabel(r.status)}</span></td>
              <td>
                <div class="table-actions">
                  ${r.status === 'pending' ? `<button class="btn btn-sm btn-outline" onclick="adminConfirmRes('${r.id}')">✓ Confirmar</button>` : ''}
                  ${r.status !== 'cancelled' ? `<button class="btn btn-sm btn-ghost" onclick="openReassignModal('${r.id}')">⟳ Reasignar</button>` : ''}
                  ${r.status !== 'cancelled' ? `<button class="btn btn-sm btn-ghost" style="color:var(--danger)" onclick="adminCancelRes('${r.id}')">✕</button>` : ''}
                </div>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function adminConfirmRes(id) {
  updateReservationStatus(id, 'confirmed');
  showToast('success', 'Reserva confirmada', 'El cliente ha sido notificado');
  renderAdminReservations();
  renderAdminOverview();
}

function adminCancelRes(id) {
  updateReservationStatus(id, 'cancelled');
  showToast('info', 'Reserva cancelada', 'La reserva fue cancelada');
  renderAdminReservations();
  renderAdminOverview();
}

// ─────────────────────────────────────────────
// REASSIGN TABLE (Admin)
// ─────────────────────────────────────────────

function openReassignModal(resId) {
  document.getElementById('reassign-res-id').value = resId;
  const sel = document.getElementById('reassign-table');
  const tables = Store.tables.filter(t => t.status !== 'maintenance');
  sel.innerHTML = tables.map(t =>
    `<option value="${t.id}">Mesa ${t.number} — ${t.capacity} personas (${t.location})</option>`
  ).join('');
  openModal('modal-reassign');
}

function confirmReassign() {
  const id = document.getElementById('reassign-res-id').value;
  const tableId = document.getElementById('reassign-table').value;
  Store.reservations = Store.reservations.map(r =>
    r.id === id ? { ...r, tableId } : r
  );
  closeModal('modal-reassign');
  showToast('success', 'Mesa reasignada', 'La reserva fue actualizada exitosamente');
  renderAdminReservations();
}

// ─────────────────────────────────────────────
// ADMIN TABLES
// ─────────────────────────────────────────────

function renderAdminTables() {
  const container = document.getElementById('tables-admin-grid');
  if (!container) return;

  const tables = Store.tables;
  container.innerHTML = tables.map(t => `
    <div class="table-admin-card" id="tcard-${t.id}">
      <div class="tac-header">
        <div class="tac-number">Mesa ${t.number}</div>
        <div class="tac-actions">
          <button class="icon-btn" title="Editar" onclick="openTableModal('${t.id}')">✏️</button>
          <button class="icon-btn danger" title="Eliminar" onclick="deleteTable('${t.id}')">🗑️</button>
        </div>
      </div>
      <div class="tac-capacity">👥 ${t.capacity} personas</div>
      <div class="tac-info">📍 ${t.location}</div>
      <span class="table-status-badge badge-${t.status}">${statusLabel(t.status)}</span>
    </div>
  `).join('');
}

function openTableModal(tableId) {
  const title = document.getElementById('table-modal-title');
  const form = document.getElementById('table-form');
  form.reset();
  document.getElementById('table-id').value = '';

  if (tableId) {
    // Edit mode
    const table = Store.tables.find(t => t.id === tableId);
    if (!table) return;
    title.textContent = 'Editar mesa';
    document.getElementById('table-id').value = table.id;
    document.getElementById('table-number').value = table.number;
    document.getElementById('table-capacity').value = table.capacity;
    document.getElementById('table-location').value = table.location;
    document.getElementById('table-status').value = table.status;
  } else {
    title.textContent = 'Nueva mesa';
  }

  openModal('modal-table');
}

function saveTable(e) {
  e.preventDefault();
  const id = document.getElementById('table-id').value;
  const number = parseInt(document.getElementById('table-number').value);
  const capacity = parseInt(document.getElementById('table-capacity').value);
  const location = document.getElementById('table-location').value;
  const status = document.getElementById('table-status').value;

  let tables = Store.tables;

  if (id) {
    // Update
    tables = tables.map(t => t.id === id ? { ...t, number, capacity, location, status } : t);
    showToast('success', 'Mesa actualizada', `Mesa ${number} fue modificada exitosamente`);
  } else {
    // Check duplicate number
    if (tables.find(t => t.number === number)) {
      showToast('error', 'Número duplicado', `Ya existe una mesa con el número ${number}`);
      return;
    }
    const newTable = { id: 't_' + Date.now(), number, capacity, location, status };
    tables = [...tables, newTable];
    showToast('success', 'Mesa creada', `Mesa ${number} agregada exitosamente`);
  }

  Store.tables = tables;
  closeModal('modal-table');
  renderAdminTables();
  renderAdminOverview();
}

function deleteTable(id) {
  const table = Store.tables.find(t => t.id === id);
  if (!table) return;

  // Check active reservations
  const active = Store.reservations.some(r =>
    r.tableId === id && ['confirmed', 'pending'].includes(r.status)
  );
  if (active) {
    showToast('warning', 'Mesa en uso', 'No puedes eliminar una mesa con reservas activas');
    return;
  }

  Store.tables = Store.tables.filter(t => t.id !== id);
  showToast('info', 'Mesa eliminada', `Mesa ${table.number} fue eliminada`);
  renderAdminTables();
  renderAdminOverview();
}

// ─────────────────────────────────────────────
// ANALYTICS (Canvas Charts)
// ─────────────────────────────────────────────

function renderAnalytics() {
  drawWeeklyChart();
  drawHoursChart();
  renderFrequentClients();
  renderMonthMetrics();
}

function drawWeeklyChart() {
  const canvas = document.getElementById('chart-weekly');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 600;
  const H = 220;
  canvas.width = W;
  canvas.height = H;

  const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const data = [8, 12, 6, 15, 20, 28, 18];
  const maxVal = Math.max(...data);

  ctx.clearRect(0, 0, W, H);

  const pad = { top: 20, right: 20, bottom: 40, left: 40 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const barW = chartW / days.length;

  // Grid lines
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (chartH / 4) * i;
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();
  }

  // Bars
  data.forEach((val, i) => {
    const x = pad.left + barW * i + barW * 0.2;
    const bW = barW * 0.6;
    const bH = (val / maxVal) * chartH;
    const y = pad.top + chartH - bH;

    // Gradient
    const grad = ctx.createLinearGradient(0, y, 0, y + bH);
    grad.addColorStop(0, 'rgba(245,166,35,0.9)');
    grad.addColorStop(1, 'rgba(0,212,170,0.6)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, bW, bH, [6, 6, 0, 0]);
    ctx.fill();

    // Value label
    ctx.fillStyle = 'rgba(240,240,248,0.7)';
    ctx.font = '11px DM Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(val, x + bW / 2, y - 6);

    // Day label
    ctx.fillStyle = 'rgba(153,153,184,0.8)';
    ctx.fillText(days[i], x + bW / 2, H - 10);
  });
}

function drawHoursChart() {
  const canvas = document.getElementById('chart-hours');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 600;
  const H = 220;
  canvas.width = W;
  canvas.height = H;

  const hours = ['12', '13', '14', '19', '20', '21'];
  const data = [15, 22, 18, 30, 35, 25];
  const maxVal = Math.max(...data);
  const pad = { top: 20, right: 20, bottom: 40, left: 40 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;

  ctx.clearRect(0, 0, W, H);

  // Draw line chart
  ctx.beginPath();
  const points = data.map((val, i) => ({
    x: pad.left + (chartW / (data.length - 1)) * i,
    y: pad.top + chartH - (val / maxVal) * chartH
  }));

  // Area fill
  const areaGrad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
  areaGrad.addColorStop(0, 'rgba(0,212,170,0.25)');
  areaGrad.addColorStop(1, 'rgba(0,212,170,0)');

  ctx.beginPath();
  ctx.moveTo(points[0].x, pad.top + chartH);
  points.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length - 1].x, pad.top + chartH);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = 'rgba(0,212,170,0.9)';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Points
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#00d4aa';
    ctx.fill();
    ctx.strokeStyle = 'var(--bg-elevated, #18181f)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Labels
    ctx.fillStyle = 'rgba(240,240,248,0.7)';
    ctx.font = '11px DM Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(data[i], p.x, p.y - 10);

    ctx.fillStyle = 'rgba(153,153,184,0.8)';
    ctx.fillText(hours[i] + 'h', p.x, H - 10);
  });
}

function renderFrequentClients() {
  const container = document.getElementById('frequent-clients');
  if (!container) return;
  const users = Store.users;
  const reservations = Store.reservations.filter(r => r.status !== 'cancelled');

  const counts = {};
  reservations.forEach(r => {
    counts[r.userId] = (counts[r.userId] || 0) + 1;
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  container.innerHTML = sorted.map(([uid, count], i) => {
    const user = users.find(u => u.id === uid) || { name: 'Desconocido' };
    return `
      <div class="client-row">
        <div class="client-rank">#${i + 1}</div>
        <div class="author-avatar small">${getInitials(user.name)}</div>
        <div class="client-name">${user.name}</div>
        <div class="client-count">${count} reservas</div>
      </div>
    `;
  }).join('') || emptyState('👥', 'Sin datos', '');
}

function renderMonthMetrics() {
  const container = document.getElementById('month-metrics');
  if (!container) return;
  const reservations = Store.reservations;
  const total = reservations.length;
  const confirmed = reservations.filter(r => r.status === 'confirmed').length;
  const cancelled = reservations.filter(r => r.status === 'cancelled').length;
  const rate = total ? Math.round((confirmed / total) * 100) : 0;

  container.innerHTML = [
    ['Total reservas', total],
    ['Confirmadas', confirmed],
    ['Canceladas', cancelled],
    ['Tasa de confirmación', rate + '%'],
    ['Mesas totales', Store.tables.length],
    ['En mantenimiento', Store.tables.filter(t => t.status === 'maintenance').length],
  ].map(([label, val]) => `
    <div class="metric-row">
      <span class="metric-label">${label}</span>
      <span class="metric-value">${val}</span>
    </div>
  `).join('');
}

// ─────────────────────────────────────────────
// TAB SWITCHING
// ─────────────────────────────────────────────

function switchTab(el, role) {
  el.preventDefault ? el.preventDefault() : null;
  const tabId = el.dataset ? el.dataset.tab : el;

  // Update sidebar active
  const sidebar = document.getElementById(`${role}-sidebar`) || document.getElementById('client-sidebar');
  if (sidebar) {
    sidebar.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const activeItem = sidebar.querySelector(`[data-tab="${tabId}"]`);
    if (activeItem) activeItem.classList.add('active');
  }

  // Hide all tab contents in current dashboard
  const page = role === 'admin' ? 'page-dashboard-admin' : 'page-dashboard-client';
  document.querySelectorAll(`#${page} .tab-content`).forEach(t => t.classList.remove('active'));

  // Show target
  const target = document.getElementById(`tab-${tabId}`);
  if (target) target.classList.add('active');

  // Update topbar title
  const titleEl = document.getElementById(`${role}-page-title`);
  if (titleEl && el.querySelector) {
    titleEl.textContent = el.querySelector('span:last-child')?.textContent || tabId;
  }

  // Refresh data on tab switch
  if (tabId === 'my-reservations') renderMyReservations();
  if (tabId === 'history') renderHistory();
  if (tabId === 'availability') loadAvailability();
  if (tabId === 'admin-overview') renderAdminOverview();
  if (tabId === 'admin-reservations') renderAdminReservations();
  if (tabId === 'admin-tables') renderAdminTables();
  if (tabId === 'admin-analytics') { setTimeout(renderAnalytics, 50); }

  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    document.getElementById(`${role}-sidebar`)?.classList.remove('open');
  }
}

function switchToAdminTab(tabId) {
  const navItem = document.querySelector(`[data-tab="${tabId}"]`);
  if (navItem) switchTab(navItem, 'admin');
}

// ─────────────────────────────────────────────
// MODAL SYSTEM
// ─────────────────────────────────────────────

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
}

// Close modals with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
    });
    document.body.style.overflow = '';
  }
});

// ─────────────────────────────────────────────
// SIDEBAR TOGGLE (mobile)
// ─────────────────────────────────────────────

function toggleSidebar(id) {
  const sb = document.getElementById(id);
  if (!sb) return;
  sb.classList.toggle('open');
}

// ─────────────────────────────────────────────
// TOAST NOTIFICATIONS
// ─────────────────────────────────────────────

const TOAST_ICONS = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
const TOAST_TITLES = { success: 'Éxito', error: 'Error', warning: 'Atención', info: 'Información' };

function showToast(type, title, message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${TOAST_ICONS[type] || 'ℹ️'}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-msg">${message}</div>` : ''}
    </div>
    <span class="toast-close" onclick="dismissToast(this)">✕</span>
  `;
  container.appendChild(toast);
  setTimeout(() => dismissToast(toast.querySelector('.toast-close')), 4000);
}

function dismissToast(closeBtn) {
  const toast = closeBtn.closest('.toast');
  if (!toast) return;
  toast.classList.add('exit');
  setTimeout(() => toast.remove(), 300);
}

// ─────────────────────────────────────────────
// PASSWORD HELPERS
// ─────────────────────────────────────────────

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  btn.textContent = isPass ? '🙈' : '👁';
}

function checkPasswordStrength(val) {
  const fill = document.getElementById('strength-fill');
  const text = document.getElementById('strength-text');
  if (!fill || !text) return;

  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { w: '0%', color: 'transparent', label: 'Muy débil' },
    { w: '25%', color: '#ff4d6d', label: 'Débil' },
    { w: '50%', color: '#f59e0b', label: 'Regular' },
    { w: '75%', color: '#00c896', label: 'Fuerte' },
    { w: '100%', color: '#00d4aa', label: 'Muy fuerte ✓' },
  ];
  const lvl = levels[score];
  fill.style.width = lvl.w;
  fill.style.background = lvl.color;
  text.textContent = val ? lvl.label : 'Escribe una contraseña';
  text.style.color = lvl.color || 'var(--text-muted)';
}

// ─────────────────────────────────────────────
// UI UTILITIES
// ─────────────────────────────────────────────

function setButtonLoading(btn, loading) {
  if (!btn) return;
  const text = btn.querySelector('.btn-text');
  const loader = btn.querySelector('.btn-loader');
  if (!text || !loader) return;
  btn.disabled = loading;
  text.classList.toggle('hidden', loading);
  loader.classList.toggle('hidden', !loading);
}

function setEls(map) {
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

function getInitials(name) {
  if (!name) return '??';
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function statusLabel(status) {
  const map = {
    free: 'Disponible',
    occupied: 'Ocupada',
    reserved: 'Reservada',
    maintenance: 'Mantenimiento',
    confirmed: 'Confirmada',
    pending: 'Pendiente',
    cancelled: 'Cancelada',
    completed: 'Completada',
  };
  return map[status] || status;
}

function emptyState(icon, title, subtitle) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${icon}</div>
      <h4>${title}</h4>
      ${subtitle ? `<p>${subtitle}</p>` : ''}
    </div>
  `;
}

// ─────────────────────────────────────────────
// NAV TOGGLE (mobile landing)
// ─────────────────────────────────────────────

document.getElementById('nav-toggle')?.addEventListener('click', function () {
  // Simple mobile nav: toggle nav-links visibility
  const links = document.querySelector('.nav-links');
  const actions = document.querySelector('.nav-actions');
  if (links) links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  if (actions) actions.style.display = actions.style.display === 'flex' ? 'none' : 'flex';
});

// ─────────────────────────────────────────────
// SMOOTH ANCHOR SCROLLING (landing)
// ─────────────────────────────────────────────

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─────────────────────────────────────────────
// APP INIT
// ─────────────────────────────────────────────

(function init() {
  const session = getSession();

  if (session) {
    const users = Store.users;
    const user = users.find(u => u.id === session.id);
    if (user) {
      currentUser = user;
      if (user.role === 'admin') showPage('dashboard-admin');
      else showPage('dashboard-client');
      return;
    }
  }

  showPage('landing');
})();
