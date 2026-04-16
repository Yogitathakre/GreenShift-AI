/* ============================================================
   GREENSHIFT AI – MAIN APP JAVASCRIPT
   Handles: Auth, Navigation, Counters, Particles, Common Utils
============================================================ */

// ---- AUTH HELPERS ----

/**
 * Float label effect for input fields
 */
function handleFloatLabel(input, groupId) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.classList.toggle('has-val', input.value.length > 0);
}

/**
 * Toggle password visibility
 */
function togglePassVis(inputId, btn) {
  const input = document.getElementById(inputId);
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  btn.innerHTML = isPass ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
}

/**
 * Password strength meter
 */
function updateStrength(val) {
  const fill = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if (!fill) return;
  let score = 0;
  if (val.length >= 6) score++;
  if (val.length >= 10) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  const levels = [
    { pct: '0%', color: 'transparent', text: 'Enter a password' },
    { pct: '25%', color: '#ef4444', text: '🔴 Weak' },
    { pct: '50%', color: '#f59e0b', text: '🟡 Fair' },
    { pct: '75%', color: '#3b82f6', text: '🔵 Good' },
    { pct: '90%', color: '#22c55e', text: '🟢 Strong' },
    { pct: '100%', color: '#4ade80', text: '🔥 Very Strong' }
  ];
  const lvl = levels[Math.min(score, 5)];
  fill.style.width = lvl.pct;
  fill.style.background = lvl.color;
  if (label) label.textContent = 'Strength: ' + lvl.text;
}

// ---- LOGIN ----
function handleLogin() {
  const email = document.getElementById('loginEmail')?.value.trim();
  const pass = document.getElementById('loginPass')?.value;
  let valid = true;

  const errEmail = document.getElementById('err-email');
  const errPass = document.getElementById('err-pass');

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    if (errEmail) errEmail.style.display = 'block';
    valid = false;
  } else {
    if (errEmail) errEmail.style.display = 'none';
  }
  if (!pass || pass.length < 6) {
    if (errPass) errPass.style.display = 'block';
    valid = false;
  } else {
    if (errPass) errPass.style.display = 'none';
  }
  if (!valid) return;

  // Check if user exists
  const users = JSON.parse(localStorage.getItem('gs_users') || '[]');
  const found = users.find(u => u.email === email);
  if (found && found.password !== pass) {
    showNotification('Incorrect password. Please try again.', 'error'); return;
  }

  const user = found || { name: email.split('@')[0], email };
  localStorage.setItem('gs_user', JSON.stringify(user));
  showNotification(`Welcome back, ${user.name}! 🌿`);
  setTimeout(() => { window.location.href = 'dashboard.html'; }, 1200);
}

// ---- REGISTER ----
function handleRegister() {
  const name = document.getElementById('regName')?.value.trim();
  const email = document.getElementById('regEmail')?.value.trim();
  const pass = document.getElementById('regPass')?.value;
  const conf = document.getElementById('regConf')?.value;
  const agree = document.getElementById('agreeTerms')?.checked;
  let valid = true;

  if (!name) { document.getElementById('err-rname').style.display = 'block'; valid = false; }
  else document.getElementById('err-rname').style.display = 'none';
  if (!email || !/\S+@\S+\.\S+/.test(email)) { document.getElementById('err-remail').style.display = 'block'; valid = false; }
  else document.getElementById('err-remail').style.display = 'none';
  if (!pass || pass !== conf || pass.length < 6) { document.getElementById('err-rconf').style.display = 'block'; valid = false; }
  else document.getElementById('err-rconf').style.display = 'none';
  if (!agree) { showNotification('Please agree to Terms & Privacy Policy', 'error'); return; }
  if (!valid) return;

  const users = JSON.parse(localStorage.getItem('gs_users') || '[]');
  if (users.find(u => u.email === email)) { showNotification('Email already registered!', 'error'); return; }

  const user = { name, email, password: pass, joined: new Date().toISOString() };
  users.push(user);
  localStorage.setItem('gs_users', JSON.stringify(users));
  localStorage.setItem('gs_user', JSON.stringify(user));
  showNotification(`Welcome, ${name}! Account created 🌱`);
  setTimeout(() => { window.location.href = 'calculator.html'; }, 1200);
}

// ---- PARTICLES ----
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      --dur:${5 + Math.random() * 8}s;
      --delay:${-Math.random() * 10}s;
      width:${2 + Math.random() * 5}px;
      height:${2 + Math.random() * 5}px;
      opacity:${0.1 + Math.random() * 0.4};
    `;
    container.appendChild(p);
  }
}

// ---- ANIMATED COUNTERS ----
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = '1';
        animateCounter(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-number').forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const steps = 60;
  const increment = target / steps;
  let count = 0;
  const timer = setInterval(() => {
    count++;
    const current = Math.min(Math.round(increment * count), target);
    el.textContent = current.toLocaleString() + suffix;
    if (count >= steps) clearInterval(timer);
  }, duration / steps);
}

// ---- NAVBAR SCROLL ----
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', function () {
    this.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
}

// ---- NOTIFICATION ----
function showNotification(msg, type = 'success') {
  const notif = document.getElementById('notification');
  const text = document.getElementById('notifText');
  if (!notif) return;
  notif.className = `notification ${type}`;
  const icon = notif.querySelector('i');
  if (icon) icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
  if (text) text.textContent = msg;
  notif.style.display = 'flex';
  notif.style.opacity = '1';
  setTimeout(() => {
    notif.style.opacity = '0';
    setTimeout(() => { notif.style.display = 'none'; notif.style.opacity = '1'; }, 400);
  }, 3500);
}

// ---- SCROLL REVEAL ----
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ---- LOADER ----
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 1600);

  // Update auth nav button
  const authBtn = document.getElementById('authNavBtn');
  const user = JSON.parse(localStorage.getItem('gs_user') || 'null');
  if (authBtn && user) {
    authBtn.textContent = 'Dashboard';
    authBtn.href = 'dashboard.html';
  }

  createParticles();
  initCounters();
  initScrollReveal();
});

// ---- UTILITY FUNCTIONS ----
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function getVal(id, fallback = 0) {
  const el = document.getElementById(id);
  return parseFloat(el?.value) || fallback;
}

function getSelect(id) {
  return document.getElementById(id)?.value || '';
}

// ---- DASHBOARD DATA LOADER ----
function loadDashboard() {
  const user = JSON.parse(localStorage.getItem('gs_user') || 'null');
  if (user) {
    setText('dashUserName', user.name);
    setText('sidebarName', user.name);
    const av = document.getElementById('sidebarAvatar');
    if (av) av.textContent = user.name.charAt(0).toUpperCase();
  }

  const result = JSON.parse(localStorage.getItem('gs_lastResult') || 'null');
  const history = JSON.parse(localStorage.getItem('gs_history') || '[]');
  setText('dashCount', history.length);

  if (result) {
    setText('dashTotalCarbon', result.total + 't');
    setText('dashEcoScore', result.ecoScore);
    setText('dashEcoLevel', result.ecoLevel.name);
    setText('dashTrees', result.trees.toLocaleString());

    // Eco badges
    document.querySelectorAll('.eco-level').forEach(el => el.classList.remove('achieved'));
    if (result.total < 6) document.getElementById('ecolvl1')?.classList.add('achieved');
    if (result.total < 4) document.getElementById('ecolvl2')?.classList.add('achieved');
    if (result.total < 2.5) document.getElementById('ecolvl3')?.classList.add('achieved');
    if (result.total < 1) document.getElementById('ecolvl4')?.classList.add('achieved');
  }

  // Init charts (from charts.js)
  if (typeof initDashCharts === 'function') initDashCharts(result);
}
