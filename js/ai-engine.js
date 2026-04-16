/* ============================================================
   GREENSHIFT AI – AI INSIGHT ENGINE
   Rule-based AI analysis of carbon footprint data
   Generates personalized sustainability recommendations
============================================================ */

const INDIA_AVG_AI  = 1.9;
const GLOBAL_AVG_AI = 7.1;
const NET_ZERO_TARGET = 2.5; // Paris Agreement personal target by 2030

/**
 * Main insight generator
 * Analyzes result object and returns array of insight objects
 * @param {Object} result - Carbon footprint result object
 * @returns {Array} insights - Array of {icon, text} objects
 */
function generateInsights(result) {
  const insights = [];

  // ---- 1. IDENTIFY HIGHEST EMISSION SOURCE ----
  const cats = [
    { name: 'Transport', val: result.transport, icon: 'fa-car' },
    { name: 'Energy',    val: result.energy,    icon: 'fa-bolt' },
    { name: 'Food',      val: result.food,       icon: 'fa-utensils' },
    { name: 'Lifestyle', val: result.lifestyle,  icon: 'fa-shopping-bag' },
    { name: 'Waste',     val: result.waste,      icon: 'fa-trash-alt' }
  ].sort((a, b) => b.val - a.val);

  const top    = cats[0];
  const second = cats[1];

  insights.push({
    icon: top.icon,
    text: `<strong>🎯 Primary Source Identified:</strong> Your highest emission source is <strong>${top.name}</strong> 
           at ${top.val.toFixed(2)} tons CO₂/yr — that's <strong>${Math.round(top.val / result.total * 100)}%</strong> 
           of your total footprint. Focus here for maximum impact!`
  });

  // ---- 2. TRANSPORT-SPECIFIC INSIGHTS ----
  if (result.transport > 1.5) {
    insights.push({
      icon: 'fa-car-side',
      text: `<strong>🚗 Transport Action:</strong> Your transport emissions (${result.transport.toFixed(2)}t) are significant. 
             Switching to public transport 3 days/week could save up to <strong>0.5 tons CO₂/yr</strong>. 
             Consider carpooling, cycling for short trips, or transitioning to an electric vehicle.`
    });
  } else if (result.transport > 0) {
    insights.push({
      icon: 'fa-bicycle',
      text: `<strong>🚲 Good Transport Habits:</strong> Your transport footprint (${result.transport.toFixed(2)}t) is relatively low. 
             Try cycling for local errands to reduce it further and improve your health!`
    });
  }

  // ---- 3. ENERGY-SPECIFIC INSIGHTS ----
  if (result.energy > 1.2) {
    insights.push({
      icon: 'fa-solar-panel',
      text: `<strong>⚡ Energy Optimization:</strong> Your home energy emissions (${result.energy.toFixed(2)}t) are above average. 
             Installing solar panels could reduce this by <strong>40-80%</strong>. 
             Simple steps: Set AC to 24°C (saves 6% per °C), use LED bulbs, and unplug devices on standby.`
    });
  } else if (result.energy > 0.5) {
    insights.push({
      icon: 'fa-lightbulb',
      text: `<strong>💡 Energy Tip:</strong> Your energy footprint (${result.energy.toFixed(2)}t) is moderate. 
             Switch remaining appliances to energy-efficient models. 
             Check if your electricity provider offers a green energy tariff.`
    });
  }

  // ---- 4. FOOD-SPECIFIC INSIGHTS ----
  if (result.food > 2.0) {
    insights.push({
      icon: 'fa-leaf',
      text: `<strong>🥗 Diet Impact:</strong> Food accounts for <strong>${result.food.toFixed(2)} tons CO₂/yr</strong>. 
             Reducing red meat by 50% could save <strong>0.5+ tons/yr</strong>. 
             Even participating in Meatless Monday (1 day/week) saves approximately 0.2 tons annually.`
    });
  } else {
    insights.push({
      icon: 'fa-seedling',
      text: `<strong>🌱 Healthy Diet Habits:</strong> Your food footprint (${result.food.toFixed(2)}t) is commendable! 
             Focus on reducing food waste further — globally, 1/3 of all food is wasted, 
             contributing 8-10% of greenhouse gas emissions.`
    });
  }

  // ---- 5. COMPARISON TO BENCHMARKS ----
  if (result.total > GLOBAL_AVG_AI) {
    insights.push({
      icon: 'fa-exclamation-triangle',
      text: `<strong>⚠️ Above Global Average:</strong> Your footprint (${result.total}t) exceeds the global average of ${GLOBAL_AVG_AI}t. 
             You need to reduce by <strong>${(result.total - NET_ZERO_TARGET).toFixed(1)} tons</strong> 
             to reach the Paris Agreement personal target of 2.5t by 2050.`
    });
  } else if (result.total <= INDIA_AVG_AI) {
    insights.push({
      icon: 'fa-award',
      text: `<strong>🏆 Below India's Average!</strong> Excellent work — your footprint (${result.total}t) is at or below 
             India's average of ${INDIA_AVG_AI}t. You're already a sustainability champion! 
             Keep pushing toward the Paris target of 2.5t.`
    });
  } else {
    insights.push({
      icon: 'fa-chart-line',
      text: `<strong>📊 On Track:</strong> Your footprint (${result.total}t) is between India's average (${INDIA_AVG_AI}t) 
             and the global average (${GLOBAL_AVG_AI}t). 
             You need to reduce by <strong>${(result.total - INDIA_AVG_AI).toFixed(1)} tons</strong> to beat India's average!`
    });
  }

  // ---- 6. TREES TO OFFSET ----
  insights.push({
    icon: 'fa-tree',
    text: `<strong>🌳 Offset Requirement:</strong> To fully offset your ${result.total}t footprint, 
           you'd need <strong>${result.trees.toLocaleString()} trees</strong> growing for a year 
           (each tree absorbs ~22 kg CO₂/yr). 
           Consider donating to verified reforestation programs like Gold Standard or Plan Vivo.`
  });

  // ---- 7. WASTE INSIGHTS ----
  if (result.waste > 0.1) {
    insights.push({
      icon: 'fa-recycle',
      text: `<strong>♻️ Waste Reduction:</strong> Improving recycling habits and starting composting 
             could eliminate up to <strong>0.2 tons CO₂/yr</strong> from your waste footprint. 
             Follow the 5 Rs: Refuse, Reduce, Reuse, Recycle, Rot (compost).`
    });
  }

  // ---- 8. TOP RECOMMENDATION ----
  insights.push({
    icon: 'fa-rocket',
    text: `<strong>🚀 Action Plan:</strong> Focus on <strong>${top.name}</strong> first (your biggest source), 
           then tackle <strong>${second.name}</strong>. Aim for a 10% reduction every 6 months. 
           Use the simulator below to see exactly how each change impacts your total footprint!`
  });

  return insights;
}

// ---- LEAFLET MAP INITIALIZATION ----
function initLeafletMap(result) {
  const mapEl = document.getElementById('leafletMap');
  if (!mapEl || typeof L === 'undefined') return;

  // Destroy previous instance
  if (mapEl._leaflet_id) {
    mapEl._leaflet_id = null;
    mapEl.innerHTML = '';
  }

  try {
    const map = L.map('leafletMap', {
      zoomControl      : true,
      scrollWheelZoom  : false,
      attributionControl: true
    }).setView([20, 0], 2);

    // OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(map);

    // Color helper
    const co2Color = (val) => {
      if (val <= 2.0) return '#22c55e';
      if (val <= 4.0) return '#f59e0b';
      if (val <= 7.0) return '#fb923c';
      return '#ef4444';
    };

    // Custom div icon
    const makeMarker = (label, val, size = 40) => L.divIcon({
      html: `<div style="
        background:${co2Color(val)};
        width:${size}px;height:${size}px;border-radius:50%;
        display:flex;align-items:center;justify-content:center;
        color:white;font-weight:700;font-size:${size / 3.5}px;
        border:3px solid white;
        box-shadow:0 4px 16px rgba(0,0,0,0.4);
        font-family:Inter,sans-serif;
      ">${val}</div>`,
      className: '',
      iconSize    : [size, size],
      iconAnchor  : [size / 2, size / 2],
      popupAnchor : [0, -(size / 2)]
    });

    // Data points
    const locations = [
      {
        name   : '📍 Your Footprint',
        lat    : 20.59, lng: 78.96,
        co2    : result.total,
        detail : `Your personal carbon footprint`,
        size   : 52
      },
      { name: '🇮🇳 India (Avg)',    lat: 22.37, lng: 82.28, co2: 1.9,  detail: 'India national average per capita' },
      { name: '🌍 Global (Avg)',    lat: 35.00, lng: 10.00, co2: 7.1,  detail: 'Global average per capita CO₂' },
      { name: '🇺🇸 USA',            lat: 37.09, lng:-95.71, co2: 14.5, detail: 'United States per capita' },
      { name: '🇨🇳 China',          lat: 35.86, lng:104.19, co2: 8.2,  detail: 'China per capita' },
      { name: '🇩🇪 Germany',        lat: 51.16, lng: 10.45, co2: 9.1,  detail: 'Germany per capita' },
      { name: '🇸🇪 Sweden',         lat: 60.12, lng: 18.64, co2: 3.5,  detail: 'Sweden per capita (high renewables)' },
      { name: '🇧🇷 Brazil',         lat:-14.23, lng:-51.92, co2: 2.3,  detail: 'Brazil per capita' },
      { name: '🇯🇵 Japan',          lat: 36.20, lng:138.25, co2: 8.7,  detail: 'Japan per capita' },
      { name: '🇬🇧 UK',             lat: 55.37, lng: -3.43, co2: 5.5,  detail: 'United Kingdom per capita' },
      { name: '🇳🇴 Norway',         lat: 60.47, lng:  8.47, co2: 6.3,  detail: 'Norway per capita' },
      { name: '🇵🇰 Pakistan',       lat: 30.37, lng: 69.34, co2: 0.9,  detail: 'Pakistan per capita' }
    ];

    locations.forEach(loc => {
      const marker = L.marker([loc.lat, loc.lng], {
        icon: makeMarker(loc.co2, loc.co2, loc.size || 40)
      }).addTo(map);
      marker.bindPopup(`
        <div style="font-family:Inter,sans-serif;min-width:160px">
          <strong style="font-size:0.95rem">${loc.name}</strong><br/>
          <span style="color:#22c55e;font-weight:700;font-size:1.2rem">${loc.co2}t</span>
          <span style="color:#64748b;font-size:0.8rem"> CO₂/person/yr</span><br/>
          <span style="font-size:0.8rem;color:#94a3b8">${loc.detail}</span>
        </div>
      `, { maxWidth: 220 });
    });

    // Legend
    const legend = L.control({ position: 'bottomright' });
    legend.onAdd = () => {
      const div = L.DomUtil.create('div');
      div.innerHTML = `
        <div style="background:rgba(15,23,42,0.9);color:#f1f5f9;padding:12px 16px;border-radius:10px;font-family:Inter,sans-serif;font-size:0.75rem;border:1px solid rgba(255,255,255,0.1)">
          <strong style="display:block;margin-bottom:8px;color:#22c55e">CO₂ Scale</strong>
          <div><span style="color:#22c55e">●</span> &lt; 2t – Low</div>
          <div><span style="color:#f59e0b">●</span> 2–4t – Moderate</div>
          <div><span style="color:#fb923c">●</span> 4–7t – High</div>
          <div><span style="color:#ef4444">●</span> &gt;7t – Very High</div>
        </div>`;
      return div;
    };
    legend.addTo(map);

  } catch (err) {
    console.warn('Leaflet map error:', err);
    if (mapEl) {
      mapEl.style.display = 'flex';
      mapEl.style.alignItems = 'center';
      mapEl.style.justifyContent = 'center';
      mapEl.style.color = '#64748b';
      mapEl.innerHTML = '<div style="text-align:center"><i class="fas fa-map" style="font-size:3rem;display:block;margin-bottom:12px"></i><p>Map requires an internet connection</p></div>';
    }
  }
}
