/* ============================================================
   GREENSHIFT AI – DARK MODE MODULE
   Handles theme toggling with localStorage persistence
============================================================ */

/**
 * Apply theme to body
 * @param {string} theme - 'dark' or 'light'
 */
function applyTheme(theme) {
  const body = document.getElementById('appBody');
  if (!body) return;

  if (theme === 'light') {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
  } else {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
  }

  // Update toggle button icon
  const toggleBtn = document.getElementById('darkModeToggle');
  if (toggleBtn) {
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
    toggleBtn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }

  localStorage.setItem('gs_theme', theme);

  // Update Leaflet map tiles (if open)
  // Charts auto-update via CSS variable cascade
}

/**
 * Initialize dark mode from saved preference
 */
function initDarkMode() {
  const saved = localStorage.getItem('gs_theme') || 'dark';
  applyTheme(saved);
}

/**
 * Toggle between dark and light mode
 */
function toggleTheme() {
  const body = document.getElementById('appBody');
  const isDark = body?.classList.contains('dark-mode');
  applyTheme(isDark ? 'light' : 'dark');
}

// ---- BIND TOGGLE BUTTON ----
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme
  initDarkMode();

  // Bind toggle button
  const btn = document.getElementById('darkModeToggle');
  if (btn) {
    btn.addEventListener('click', toggleTheme);
  }
});

// Also init on window load (for pages where DOMContentLoaded already fired)
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initDarkMode();
  const btn = document.getElementById('darkModeToggle');
  if (btn && !btn.dataset.bound) {
    btn.dataset.bound = '1';
    btn.addEventListener('click', toggleTheme);
  }
}
