/* ============================================================
   GREENSHIFT AI – CARBON CALCULATOR ENGINE
   Handles: Multi-step form, Emission calculations, Eco scoring
   All emission factors are based on IPCC and India-specific data
============================================================ */

// ---- EMISSION FACTORS (kg CO2 per unit unless noted) ----
const EF = {
  // Transport - kg CO2 per km
  car: {
    petrol: 0.192,
    diesel: 0.171,
    cng: 0.130,
    electric: 0.050,  // India grid mix
    hybrid: 0.110
  },
  bike: 0.090,        // Two-wheeler petrol
  public: 0.089,      // Bus/train avg India
  // Flight - kg CO2 per one-way flight (including radiative forcing)
  flight: {
    domestic: 255,    // ~1000 km domestic
    short: 600,       // Short haul <3000 km
    long: 1800        // Long haul >3000 km
  },

  // Energy - kg CO2 per kWh (India grid emission factor 2023)
  elec: 0.82,
  // Grid source multiplier
  elecSource: { grid: 1.0, solar: 0.45, fullsolar: 0.05, renewable: 0.10 },
  ac: 1.200,          // kg CO2 per hour of AC use (1.5 ton AC)
  fridge: 0.500,      // kg CO2 per day per fridge
  wash: 0.700,        // kg CO2 per washing machine cycle
  heater: 1.300,      // kg CO2 per hour of water heater

  // Food - tons CO2 per year (diet base)
  diet: { veg: 1.0, egg: 1.4, non: 2.5 },
  redMeat: 0.027,     // tons CO2 per meal/week/year extra
  dairy: 0.003,       // tons CO2 per glass/day/year
  packaged: 0.005,    // tons CO2 per meal/week/year
  foodWaste: { low: 0.0, medium: 0.10, high: 0.25 }, // tons CO2/yr

  // Lifestyle - tons CO2 per year
  clothes: 0.002,     // tons per item/month (fashion footprint)
  electronics: 0.080, // tons per device/year (lifecycle emissions)
  delivery: 0.0015,   // tons per order/week/year (last-mile logistics)
  streaming: [0, 0.010, 0.025, 0.050], // indexed by level 0-3
  hotel: 0.030,       // tons per night/year

  // Waste - tons CO2 per year
  recycle: { none: 0, some: -0.050, most: -0.120, all: -0.200 },
  plastic: { high: 0.080, medium: 0.040, low: 0.010, none: 0 },
  garbage: 0.050,     // tons per bag/week/year
  compost: { no: 0, partial: -0.030, full: -0.080 }
};

// Global averages (tons CO2/person/year)
const INDIA_AVG = 1.9;
const GLOBAL_AVG = 7.1;

// ---- CURRENT STEP STATE ----
let currentStep = 1;
let selectedDiet = 'non';

// ---- INPUT VALIDATION ----
function validateInputs() {
  const limits = {
    t_car:     { max: 5000,  name: 'Car travel' },
    t_bike:    { max: 2000,  name: 'Two-wheeler travel' },
    t_public:  { max: 2000,  name: 'Bus/Train travel' },
    t_flights: { max: 100,   name: 'Flights per year' },
    e_elec:    { max: 10000, name: 'Electricity usage' },
    e_ac:      { max: 24,    name: 'AC usage' },
    e_wash:    { max: 50,    name: 'Washing machine cycles' },
    e_heater:  { max: 24,    name: 'Water heater usage' },
    f_red:     { max: 21,    name: 'Beef/Mutton meals' },
    f_dairy:   { max: 20,    name: 'Dairy consumption' },
    f_packaged:{ max: 50,    name: 'Packaged food meals' },
    l_clothes: { max: 100,   name: 'Clothing purchases' },
    l_electronics:{ max: 20, name: 'Electronics purchases' },
    l_delivery:{ max: 100,   name: 'Online deliveries' },
    l_hotel:   { max: 365,   name: 'Hotel stays' },
    w_garbage: { max: 50,    name: 'Garbage bags' }
  };

  for (const [id, rule] of Object.entries(limits)) {
    const el = document.getElementById(id);
    if (!el) continue;

    const val = parseFloat(el.value);

    if (isNaN(val) || val < 0) {
      alert(`❌ "${rule.name}" mein valid number daalo!`);
      el.focus();
      return false;
    }

    if (val > rule.max) {
      alert(`❌ "${rule.name}" bahut zyada hai!\nMax: ${rule.max}`);
      el.focus();
      return false;
    }
  }

  return true;
}
// ---- STEP NAVIGATION ----
function nextStep(step) {
  // Hide all steps
  document.querySelectorAll('.calc-step').forEach(s => s.classList.remove('active'));
  document.getElementById('step-' + step)?.classList.add('active');

  // Update progress bar
  const pct = (step / 5) * 100;
  const fill = document.getElementById('progressFill');
  if (fill) fill.style.width = pct + '%';

  // Update progress text
  const labels = ['Transport', 'Energy', 'Food', 'Lifestyle', 'Waste'];
  const text = document.getElementById('progressText');
  if (text) text.textContent = `Step ${step} of 5 – ${labels[step - 1]}`;

  // Update step circles
  document.querySelectorAll('.prog-step').forEach((ps, i) => {
    ps.classList.remove('active', 'done');
    if (i + 1 < step) ps.classList.add('done');
    if (i + 1 === step) ps.classList.add('active');
    // Show checkmark for done steps
    const circle = ps.querySelector('.prog-circle');
    if (circle) {
      if (i + 1 < step) circle.innerHTML = '<i class="fas fa-check"></i>';
      else circle.textContent = i + 1;
    }
  });

  // Update progress lines
  for (let i = 1; i <= 4; i++) {
    const line = document.getElementById('pline' + i);
    if (line) line.classList.toggle('done', i < step);
  }

  currentStep = step;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- DIET SELECTION ----
function selectDiet(diet) {
  selectedDiet = diet;
  const dietInput = document.getElementById('f_diet');
  if (dietInput) dietInput.value = diet;
  ['veg', 'egg', 'non'].forEach(d => {
    document.getElementById('diet-' + d)?.classList.toggle('selected', d === diet);
  });
}

// ---- CARBON CALCULATION ENGINE ----
function calculateFootprint() {
  /* ---- TRANSPORT (tons CO2/yr) ---- */
  const carKmWk   = getVal('t_car');
  const fuelType  = getSelect('t_fuel') || 'petrol';
  const bikeKmWk  = getVal('t_bike');
  const publicKm  = getVal('t_public');
  const flights   = getVal('t_flights');
  const flightType = getSelect('t_flighttype') || 'domestic';

  const carAnnual    = (carKmWk   * 52 * EF.car[fuelType]) / 1000;
  const bikeAnnual   = (bikeKmWk  * 52 * EF.bike)          / 1000;
  const publicAnnual = (publicKm  * 52 * EF.public)         / 1000;
  const flightAnnual = (flights   * EF.flight[flightType])  / 1000;
  const transport    = +(carAnnual + bikeAnnual + publicAnnual + flightAnnual).toFixed(3);

  /* ---- ENERGY (tons CO2/yr) ---- */
  const elecKWh  = getVal('e_elec');
  const energySrc = getSelect('e_source') || 'grid';
  const acHrs    = getVal('e_ac');
  const fridgeCnt = parseFloat(getSelect('e_fridge') || '1');
  const washCyc  = getVal('e_wash');
  const heaterHrs = getVal('e_heater');

  const elecAnnual   = (elecKWh  * 12 * EF.elec * EF.elecSource[energySrc]) / 1000;
  const acAnnual     = (acHrs    * 180 * EF.ac)   / 1000;   // ~6 months seasonal
  const fridgeAnnual = (fridgeCnt * 365 * EF.fridge) / 1000;
  const washAnnual   = (washCyc  * 52  * EF.wash)   / 1000;
  const heaterAnnual = (heaterHrs * 180 * EF.heater) / 1000; // ~6 months
  const energy       = +(elecAnnual + acAnnual + fridgeAnnual + washAnnual + heaterAnnual).toFixed(3);

  /* ---- FOOD (tons CO2/yr) ---- */
  const diet      = selectedDiet || getSelect('f_diet') || 'non';
  const redMeat   = getVal('f_red');
  const dairy     = getVal('f_dairy');
  const packaged  = getVal('f_packaged');
  const foodWaste = getSelect('f_waste') || 'medium';

  const dietBase        = EF.diet[diet];
  const redMeatAnnual   = redMeat  * 52 * EF.redMeat;
  const dairyAnnual     = dairy    * 365 * EF.dairy;
  const packagedAnnual  = packaged * 52  * EF.packaged;
  const wasteAnnual     = EF.foodWaste[foodWaste];
  const food            = +(dietBase + redMeatAnnual + dairyAnnual + packagedAnnual + wasteAnnual).toFixed(3);

  /* ---- LIFESTYLE (tons CO2/yr) ---- */
  const clothes     = getVal('l_clothes');
  const electronics = getVal('l_electronics');
  const delivery    = getVal('l_delivery');
  const streaming   = parseInt(getSelect('l_streaming') || '0');
  const hotel       = getVal('l_hotel');

  const clothesAnnual     = clothes     * 12 * EF.clothes;
  const electronicsAnnual = electronics * EF.electronics;
  const deliveryAnnual    = delivery    * 52 * EF.delivery;
  const streamingAnnual   = EF.streaming[Math.min(streaming, 3)];
  const hotelAnnual       = hotel       * EF.hotel;
  const lifestyle         = +(clothesAnnual + electronicsAnnual + deliveryAnnual + streamingAnnual + hotelAnnual).toFixed(3);

  /* ---- WASTE (tons CO2/yr) ---- */
  const recycle  = getSelect('w_recycle') || 'some';
  const plastic  = getSelect('w_plastic') || 'medium';
  const garbage  = getVal('w_garbage');
  const compost  = getSelect('w_compost') || 'no';

  const garbageAnnual  = garbage * 52 * EF.garbage;
  const plasticAnnual  = EF.plastic[plastic];
  const recycleOffset  = EF.recycle[recycle];
  const compostOffset  = EF.compost[compost];
  const waste = +Math.max(0, garbageAnnual + plasticAnnual + recycleOffset + compostOffset).toFixed(3);

  /* ---- TOTALS ---- */
  const total  = +(transport + energy + food + lifestyle + waste).toFixed(2);
  const trees  = Math.round(total * 45); // 1 tree absorbs ~22 kg/yr → 45 trees/ton
  const ecoScore = calculateEcoScore(total);
  const ecoLevel = getEcoLevel(total);

  return {
    transport, energy, food, lifestyle, waste,
    total, trees, ecoScore, ecoLevel,
    // Meta for insights
    diet, fuelType, flights, elecKWh, redMeat,
    breakdown: { transport, energy, food, lifestyle, waste }
  };
}

// ---- ECO SCORE CALCULATION ----
function calculateEcoScore(total) {
  // Score out of 100; lower CO2 = higher score
  if (total <= 0.5) return 100;
  if (total <= 1.0) return Math.round(100 - (total - 0.5) * 10);
  if (total <= 1.9) return Math.round(95  - (total - 1.0) * 8);
  if (total <= 2.5) return Math.round(88  - (total - 1.9) * 20);
  if (total <= 4.0) return Math.round(76  - (total - 2.5) * 12);
  if (total <= 7.0) return Math.round(58  - (total - 4.0) * 7);
  return Math.max(5, Math.round(37  - (total - 7.0) * 3));
}

// ---- ECO LEVEL BADGE ----
function getEcoLevel(total) {
  if (total < 1.0)  return { name: 'Earth Guardian', icon: '🌍', badge: 'level-guardian' };
  if (total < 2.5)  return { name: 'Climate Hero',   icon: '🏆', badge: 'level-hero' };
  if (total < 4.0)  return { name: 'Eco Warrior',    icon: '⚡', badge: 'level-warrior' };
  return { name: 'Green Starter', icon: '🌱', badge: 'level-starter' };
}

// ---- SAVE TO HISTORY ----
function saveToHistory(result) {
  const history = JSON.parse(localStorage.getItem('gs_history') || '[]');
  history.unshift({
    id: Date.now(),
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    transport : result.transport,
    energy    : result.energy,
    food      : result.food,
    lifestyle : result.lifestyle,
    waste     : result.waste,
    total     : result.total,
    ecoScore  : result.ecoScore,
    ecoLevel  : result.ecoLevel.name
  });
  if (history.length > 50) history.pop();  // keep last 50
  localStorage.setItem('gs_history', JSON.stringify(history));
}

function calculateAndGoToResult() {

  // ✅ STEP 1: VALIDATION CHECK
  if (!validateInputs()) return;

  // ✅ STEP 2: CALCULATION
  const result = calculateFootprint();

  localStorage.setItem('gs_lastResult', JSON.stringify(result));
  saveToHistory(result);

  showNotification('Analysis complete! Redirecting... 🌿');

  setTimeout(() => { window.location.href = 'result.html'; }, 1000);
}

// ---- SIMULATOR (on result page) ----
function updateSimulator() {
  const result = JSON.parse(localStorage.getItem('gs_lastResult') || 'null');
  if (!result) return;

  const carRed    = parseInt(document.getElementById('simCar')?.value    || 0);
  const energyRed = parseInt(document.getElementById('simEnergy')?.value || 0);
  const foodRed   = parseInt(document.getElementById('simFood')?.value   || 0);
  const wasteRed  = parseInt(document.getElementById('simWaste')?.value  || 0);

  setText('simCarVal',    carRed    + '%');
  setText('simEnergyVal', energyRed + '%');
  setText('simFoodVal',   foodRed   + '%');
  setText('simWasteVal',  wasteRed  + '%');

  const newTransport = result.transport * (1 - carRed    / 100);
  const newEnergy    = result.energy    * (1 - energyRed / 100);
  const newFood      = result.food      * (1 - foodRed   / 100);
  const newWaste     = result.waste     * (1 - wasteRed  / 100);
  const newTotal     = +(newTransport + newEnergy + newFood + result.lifestyle + newWaste).toFixed(2);
  const saving       = +(result.total - newTotal).toFixed(2);

  setText('simNewVal', newTotal + ' t CO₂/yr');
  const savingEl = document.getElementById('simSaving');
  if (savingEl) {
    savingEl.textContent = saving > 0
      ? `✅ Saving ${saving} tons CO₂/yr (${Math.round(saving / result.total * 100)}% reduction!)`
      : '👆 Adjust sliders to simulate reductions';
  }
}
