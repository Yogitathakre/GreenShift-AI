/* ============================================================
   GREENSHIFT AI – HISTORY MODULE
   Handles: LocalStorage history, chart rendering, CSV export
============================================================ */

let _historyLine = null;

/**
 * Load and render history page
 */
function loadHistory() {
  const history = JSON.parse(localStorage.getItem('gs_history') || '[]');

  // Record count
  const countEl = document.getElementById('histRecordCount');
  if (countEl) countEl.textContent = history.length + ' record' + (history.length !== 1 ? 's' : '');

  if (history.length === 0) {
    renderEmptyTable();
    renderEmptyChart();
    clearStats();
    return;
  }

  // Stats
  renderStats(history);

  // Table
  renderTable(history);

  // Line chart
  renderLineChart(history);
}

// ---- STATS ----
function renderStats(history) {
  const totals = history.map(h => h.total);
  const best   = Math.min(...totals).toFixed(2);
  const avg    = (totals.reduce((a, b) => a + b, 0) / totals.length).toFixed(2);

  setText('histBest', best + 't');
  setText('histAvg', avg + 't');

  if (history.length >= 2) {
    // Improvement: compare most recent to oldest
    const oldest = history[history.length - 1].total;
    const latest = history[0].total;
    const diff   = oldest - latest;
    const pct    = ((diff / oldest) * 100).toFixed(1);
    const el     = document.getElementById('histImprove');
    if (el) {
      if (diff > 0) {
        el.textContent = '↓ ' + pct + '% better';
        el.style.color = '#22c55e';
      } else if (diff < 0) {
        el.textContent = '↑ ' + Math.abs(pct) + '% higher';
        el.style.color = '#ef4444';
      } else {
        el.textContent = 'No change';
        el.style.color = '#94a3b8';
      }
    }
  } else {
    setText('histImprove', 'Need 2+ records');
  }
}

function clearStats() {
  setText('histBest', '--');
  setText('histAvg', '--');
  setText('histImprove', '--');
}

// ---- TABLE ----
const LEVEL_CLASS = {
  'Green Starter' : 'level-starter',
  'Eco Warrior'   : 'level-warrior',
  'Climate Hero'  : 'level-hero',
  'Earth Guardian': 'level-guardian'
};

function renderTable(history) {
  const tbody = document.getElementById('historyTbody');
  if (!tbody) return;

  tbody.innerHTML = history.map((h, i) => `
    <tr>
      <td style="color:var(--text3);font-size:0.8rem">${i + 1}</td>
      <td>${h.date}</td>
      <td>${Number(h.transport).toFixed(2)}t</td>
      <td>${Number(h.energy).toFixed(2)}t</td>
      <td>${Number(h.food).toFixed(2)}t</td>
      <td>${Number(h.lifestyle).toFixed(2)}t</td>
      <td>${Number(h.waste).toFixed(2)}t</td>
      <td style="color:var(--primary);font-weight:700;font-size:1rem">${h.total}t</td>
      <td>${h.ecoScore}<span style="font-size:0.75rem;color:var(--text3)">/100</span></td>
      <td><span class="level-badge ${LEVEL_CLASS[h.ecoLevel] || 'level-starter'}">${h.ecoLevel}</span></td>
    </tr>
  `).join('');
}

function renderEmptyTable() {
  const tbody = document.getElementById('historyTbody');
  if (!tbody) return;
  tbody.innerHTML = `
    <tr>
      <td colspan="10" style="text-align:center;padding:60px 24px;color:var(--text3)">
        <i class="fas fa-history" style="font-size:3rem;display:block;margin-bottom:16px;opacity:0.4"></i>
        <strong style="font-size:1rem;display:block;margin-bottom:8px">No calculations yet</strong>
        <a href="calculator.html" style="color:var(--primary)">Start your first carbon analysis!</a>
      </td>
    </tr>`;
}

// ---- LINE CHART ----
function renderLineChart(history) {
  const ctx = document.getElementById('historyLineChart');
  if (!ctx) return;
  if (_historyLine) { _historyLine.destroy(); _historyLine = null; }

  // Reverse so oldest is first (left side of chart)
  const reversed = [...history].reverse();
  const labels   = reversed.map(h => h.date);
  const totals   = reversed.map(h => h.total);
  const transport = reversed.map(h => h.transport);
  const energy    = reversed.map(h => h.energy);
  const food      = reversed.map(h => h.food);

  _historyLine = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label           : 'Total CO₂',
          data            : totals,
          borderColor     : '#22c55e',
          backgroundColor : 'rgba(34,197,94,0.12)',
          tension         : 0.4,
          fill            : true,
          pointBackgroundColor: '#22c55e',
          pointBorderColor    : '#fff',
          pointRadius         : 6,
          pointHoverRadius    : 9,
          borderWidth         : 2.5
        },
        {
          label           : 'Transport',
          data            : transport,
          borderColor     : '#3b82f6',
          backgroundColor : 'transparent',
          tension         : 0.4,
          borderDash      : [5, 5],
          pointRadius     : 3,
          borderWidth     : 1.5
        },
        {
          label           : 'Energy',
          data            : energy,
          borderColor     : '#f59e0b',
          backgroundColor : 'transparent',
          tension         : 0.4,
          borderDash      : [5, 5],
          pointRadius     : 3,
          borderWidth     : 1.5
        },
        {
          label           : 'Food',
          data            : food,
          borderColor     : '#a855f7',
          backgroundColor : 'transparent',
          tension         : 0.4,
          borderDash      : [5, 5],
          pointRadius     : 3,
          borderWidth     : 1.5
        }
      ]
    },
    options: {
      responsive        : true,
      maintainAspectRatio: false,
      interaction       : { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#94a3b8', font: { size: 11 }, padding: 16 }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(2)} t CO₂/yr`
          }
        }
      },
      scales: {
        x: {
          grid  : { color: 'rgba(255,255,255,0.05)' },
          ticks : { color: '#94a3b8', maxTicksLimit: 8, font: { size: 11 } }
        },
        y: {
          grid  : { color: 'rgba(255,255,255,0.05)' },
          ticks : { color: '#94a3b8', callback: val => val + 't' },
          title : { display: true, text: 'tons CO₂/yr', color: '#64748b' }
        }
      }
    }
  });
}

function renderEmptyChart() {
  const ctx = document.getElementById('historyLineChart');
  if (!ctx) return;
  if (_historyLine) { _historyLine.destroy(); _historyLine = null; }

  _historyLine = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label           : 'No data yet',
        data            : [0, 0, 0, 0, 0, 0],
        borderColor     : 'rgba(34,197,94,0.3)',
        backgroundColor : 'rgba(34,197,94,0.05)',
        tension         : 0.4,
        fill            : true
      }]
    },
    options: {
      responsive        : true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#64748b' } } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } }
      }
    }
  });
}

// ---- CSV EXPORT ----
function exportHistory() {
  const history = JSON.parse(localStorage.getItem('gs_history') || '[]');
  if (!history.length) {
    if (typeof showNotification === 'function')
      showNotification('No history to export.', 'error');
    return;
  }

  const header = 'Date,Transport (t),Energy (t),Food (t),Lifestyle (t),Waste (t),Total CO2 (t),Eco Score,Level\n';
  const rows = history.map(h =>
    `${h.date},${h.transport},${h.energy},${h.food},${h.lifestyle},${h.waste},${h.total},${h.ecoScore},"${h.ecoLevel}"`
  ).join('\n');

  const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent(header + rows);
  const link = document.createElement('a');
  link.setAttribute('href', csvContent);
  link.setAttribute('download', `greenshift-ai-history-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (typeof showNotification === 'function')
    showNotification('History exported as CSV! 📊');
}

// ---- CLEAR HISTORY ----
function clearHistory() {
  if (!confirm('Are you sure you want to clear all calculation history?\n\nThis action cannot be undone.')) return;
  localStorage.removeItem('gs_history');
  loadHistory();
  if (typeof showNotification === 'function')
    showNotification('History cleared successfully.');
}
