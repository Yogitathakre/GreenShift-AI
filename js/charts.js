/* ============================================================
   GREENSHIFT AI – CHARTS MODULE
   Uses Chart.js 4.4.0 for all visualizations
============================================================ */

const INDIA_AVG  = 1.9;
const GLOBAL_AVG = 7.1;

// ---- COLOR PALETTE ----
const CHART_COLORS = {
  transport : 'rgba(59,130,246,0.85)',
  energy    : 'rgba(245,158,11,0.85)',
  food      : 'rgba(34,197,94,0.85)',
  lifestyle : 'rgba(168,85,247,0.85)',
  waste     : 'rgba(239,68,68,0.85)'
};
const CHART_BORDERS = {
  transport : '#3b82f6',
  energy    : '#f59e0b',
  food      : '#22c55e',
  lifestyle : '#a855f7',
  waste     : '#ef4444'
};

// Shared chart defaults
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#94a3b8';

// ---- CHART INSTANCES (for destroy/re-init) ----
let _dashPie = null, _dashBar = null, _resultPie = null, _resultBar = null;

// ====================================================
//  DASHBOARD CHARTS
// ====================================================
function initDashCharts(result) {
  initDashPieChart(result);
  initDashBarChart(result);
}

function initDashPieChart(result) {
  const ctx = document.getElementById('dashPieChart');
  if (!ctx) return;
  if (_dashPie) { _dashPie.destroy(); _dashPie = null; }

  const data = result
    ? [result.transport, result.energy, result.food, result.lifestyle, result.waste]
    : [2.0, 1.5, 1.8, 0.5, 0.3];   // placeholder data

  _dashPie = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Transport', 'Energy', 'Food', 'Lifestyle', 'Waste'],
      datasets: [{
        data,
        backgroundColor : Object.values(CHART_COLORS),
        borderColor     : Object.values(CHART_BORDERS),
        borderWidth     : 2,
        hoverOffset     : 8
      }]
    },
    options: {
      responsive        : true,
      maintainAspectRatio: false,
      cutout            : '60%',
      plugins: {
        legend: {
          position : 'bottom',
          labels   : { color: '#94a3b8', padding: 12, font: { size: 11 } }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${Number(ctx.raw).toFixed(2)} t CO₂`
          }
        }
      }
    }
  });
}

function initDashBarChart(result) {
  const ctx = document.getElementById('dashBarChart');
  if (!ctx) return;
  if (_dashBar) { _dashBar.destroy(); _dashBar = null; }

  const you = result ? result.total : 3.5;

  _dashBar = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['You', 'India Avg', 'Global Avg'],
      datasets: [{
        label: 'CO₂ (tons/yr)',
        data             : [you, INDIA_AVG, GLOBAL_AVG],
        backgroundColor  : ['rgba(34,197,94,0.8)', 'rgba(74,222,128,0.6)', 'rgba(239,68,68,0.75)'],
        borderColor      : ['#22c55e', '#4ade80', '#ef4444'],
        borderWidth      : 2,
        borderRadius     : 8,
        borderSkipped    : false
      }]
    },
    options: {
      responsive        : true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
        y: {
          grid : { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#94a3b8' },
          title: { display: true, text: 'tons CO₂/yr', color: '#64748b' }
        }
      }
    }
  });
}

// ====================================================
//  RESULT PAGE CHARTS
// ====================================================
function initResultCharts(result) {
  if (!result) return;
  initResultPieChart(result);
  initResultBarChart(result);
}

function initResultPieChart(result) {
  const ctx = document.getElementById('resultPieChart');
  if (!ctx) return;
  if (_resultPie) { _resultPie.destroy(); _resultPie = null; }

  _resultPie = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Transport', 'Energy', 'Food', 'Lifestyle', 'Waste'],
      datasets: [{
        data            : [result.transport, result.energy, result.food, result.lifestyle, result.waste],
        backgroundColor : Object.values(CHART_COLORS),
        borderColor     : Object.values(CHART_BORDERS),
        borderWidth     : 2,
        hoverOffset     : 10
      }]
    },
    options: {
      responsive        : true,
      maintainAspectRatio: false,
      cutout            : '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels  : { color: '#94a3b8', padding: 16, font: { size: 11 } }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${Number(ctx.raw).toFixed(2)} t CO₂ (${Math.round(ctx.raw / result.total * 100)}%)`
          }
        }
      }
    }
  });
}

function initResultBarChart(result) {
  const ctx = document.getElementById('resultBarChart');
  if (!ctx) return;
  if (_resultBar) { _resultBar.destroy(); _resultBar = null; }

  _resultBar = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['You', 'India Avg', 'Global Avg'],
      datasets: [{
        label          : 'CO₂ (tons/yr)',
        data           : [result.total, INDIA_AVG, GLOBAL_AVG],
        backgroundColor: ['rgba(34,197,94,0.85)', 'rgba(74,222,128,0.65)', 'rgba(239,68,68,0.75)'],
        borderColor    : ['#22c55e', '#4ade80', '#ef4444'],
        borderWidth    : 2,
        borderRadius   : 10,
        borderSkipped  : false
      }]
    },
    options: {
      responsive        : true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${Number(ctx.raw).toFixed(2)} tons CO₂/person/year`
          }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
        y: {
          grid : { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#94a3b8' },
          title: { display: true, text: 'tons CO₂/yr', color: '#64748b' }
        }
      }
    }
  });
}

// ====================================================
//  RESULT PAGE LOADER
// ====================================================
function loadResult(result) {
  if (!result) return;

  // Animated ring
  const ring = document.getElementById('resultRingCircle');
  if (ring) {
    const circumference = 553;
    const score = Math.min(result.ecoScore / 100, 1);
    setTimeout(() => { ring.style.strokeDashoffset = circumference - (score * circumference); }, 400);
  }

  // Fill in values
  setText('resultTotalCarbon', result.total);
  setText('rcTotalCarbon', result.total + 't');
  setText('rcEcoScore', result.ecoScore);
  setText('rcEcoLevel', (result.ecoLevel?.icon || '') + ' ' + (result.ecoLevel?.name || ''));
  setText('rcTrees', Number(result.trees).toLocaleString());
  const badgeIcon = document.getElementById('rcBadgeIcon');
  if (badgeIcon) badgeIcon.textContent = result.ecoLevel?.icon || '🏅';

  // Charts
  initResultCharts(result);

  // AI Insights
  if (typeof generateInsights === 'function') {
    const insights = generateInsights(result);
    const container = document.getElementById('insightList');
    if (container) {
      container.innerHTML = insights.map(ins =>
        `<div class="insight-item">
          <i class="fas ${ins.icon}"></i>
          <p>${ins.text}</p>
        </div>`
      ).join('');
    }
  }

  // Simulator
  if (typeof updateSimulator === 'function') updateSimulator();

  // Map
  if (typeof initLeafletMap === 'function') setTimeout(() => initLeafletMap(result), 400);
}
