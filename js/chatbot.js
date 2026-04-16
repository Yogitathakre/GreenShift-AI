/* ============================================================
   GREENSHIFT AI – ECOBOT CHATBOT ENGINE
   Rule-based AI chatbot for sustainability Q&A
   Knowledge base covers: carbon, energy, food, transport, waste
============================================================ */

// ---- KNOWLEDGE BASE ----
const ECOBOT_KB = [
  {
    keys: ['carbon footprint', 'what is carbon', 'define carbon', 'meaning'],
    ans: `🌍 <strong>What is a Carbon Footprint?</strong><br/><br/>
A carbon footprint is the total amount of greenhouse gases (mainly CO₂) released into the atmosphere by an individual, organization, event, or product.<br/><br/>
• 🌏 Global average: <strong>7.1 tons CO₂/person/year</strong><br/>
• 🇮🇳 India average: <strong>1.9 tons CO₂/person/year</strong><br/>
• 🎯 Paris Agreement target: <strong>2.5 tons by 2030</strong><br/><br/>
It includes direct emissions (driving a car) and indirect emissions (producing the food you eat).`
  },
  {
    keys: ['reduce', 'lower', 'decrease', 'cut', 'minimize', 'improve'],
    ans: `✅ <strong>Top Ways to Reduce Your Carbon Footprint:</strong><br/><br/>
🚗 <strong>Transport (biggest impact):</strong><br/>
• Switch to public transport or cycling<br/>
• Consider an electric vehicle<br/>
• Work from home when possible<br/><br/>
🥗 <strong>Diet:</strong><br/>
• Try Meatless Monday<br/>
• Eat local & seasonal produce<br/>
• Reduce food waste<br/><br/>
⚡ <strong>Home Energy:</strong><br/>
• Install solar panels<br/>
• Use LED bulbs (90% more efficient)<br/>
• Set AC to 24°C (saves 6% per degree)<br/><br/>
♻️ <strong>Lifestyle:</strong><br/>
• Buy less, buy better quality<br/>
• Recycle and compost<br/>
• Choose sustainable brands`
  },
  {
    keys: ['transport', 'car', 'vehicle', 'drive', 'driving', 'commute'],
    ans: `🚗 <strong>Transport & Carbon Emissions:</strong><br/><br/>
Transport accounts for ~24% of global CO₂ emissions.<br/><br/>
<strong>Emission Factors (kg CO₂/km):</strong><br/>
• Petrol car: 0.192 kg/km<br/>
• Diesel car: 0.171 kg/km<br/>
• Electric car: 0.050 kg/km (India grid)<br/>
• Bus/Train: 0.089 kg/km<br/>
• Bicycle: 0 kg/km 🚲<br/><br/>
<strong>Best Actions:</strong><br/>
✅ Use public transport 3+ days/week<br/>
✅ Combine errands into one trip<br/>
✅ Consider EV for your next vehicle<br/>
✅ Video call instead of business travel`
  },
  {
    keys: ['food', 'diet', 'eat', 'eating', 'meat', 'vegan', 'vegetarian', 'vegetarianism'],
    ans: `🥗 <strong>Food & Diet Impact:</strong><br/><br/>
Food systems account for ~26% of global emissions.<br/><br/>
<strong>Annual CO₂ by diet type:</strong><br/>
• 🥩 Non-Vegetarian: ~2.5 tons/yr<br/>
• 🥚 Eggetarian: ~1.4 tons/yr<br/>
• 🌱 Vegetarian: ~1.0 tons/yr<br/>
• 🌿 Vegan: ~0.5 tons/yr<br/><br/>
<strong>Beef = 60x more CO₂ than peas!</strong><br/><br/>
<strong>Quick wins:</strong><br/>
✅ Meatless Monday saves ~0.2t/yr<br/>
✅ Reduce beef → chicken (saves 70%)<br/>
✅ Buy local & seasonal produce<br/>
✅ Compost food waste`
  },
  {
    keys: ['energy', 'electricity', 'solar', 'renewable', 'home', 'appliance', 'ac', 'air conditioning'],
    ans: `⚡ <strong>Home Energy Tips:</strong><br/><br/>
Home energy typically accounts for 20-30% of personal footprint.<br/><br/>
<strong>India Grid Factor:</strong> 0.82 kg CO₂/kWh<br/><br/>
<strong>High-impact actions:</strong><br/>
☀️ Solar panels: 40-80% reduction<br/>
💡 LED bulbs: 90% less energy<br/>
❄️ AC at 24°C (not 18°C): saves 30%<br/>
🔌 Unplug standby devices<br/>
🌊 Cold water wash cycles<br/>
🌡️ Insulate your home well<br/><br/>
<strong>Typical savings:</strong><br/>
• Solar panels: ~1.5t CO₂/yr<br/>
• LED switch: ~0.15t CO₂/yr<br/>
• Smart thermostat: ~0.2t CO₂/yr`
  },
  {
    keys: ['offset', 'offsetting', 'plant tree', 'reforestation', 'compensate'],
    ans: `🌳 <strong>Carbon Offsetting Explained:</strong><br/><br/>
Carbon offsetting means compensating for your emissions by funding equivalent reductions elsewhere.<br/><br/>
<strong>How many trees to offset?</strong><br/>
• 1 tree absorbs ~22 kg CO₂/year<br/>
• 1 ton CO₂ requires ~45 trees/year<br/>
• Average Indian (1.9t) = ~86 trees<br/><br/>
<strong>Verified offset programs:</strong><br/>
✅ Gold Standard<br/>
✅ Verified Carbon Standard (VCS)<br/>
✅ Plan Vivo<br/>
✅ Climate Action Reserve<br/><br/>
⚠️ <strong>Remember:</strong> Offsetting should complement, not replace, reducing your actual emissions!`
  },
  {
    keys: ['flight', 'flying', 'air travel', 'airplane', 'aviation', 'plane'],
    ans: `✈️ <strong>Aviation & Carbon:</strong><br/><br/>
Flying is one of the most carbon-intensive activities.<br/><br/>
<strong>Estimated emissions per flight:</strong><br/>
• Domestic (~1000 km): ~255 kg CO₂<br/>
• Short haul (<3000 km): ~600 kg CO₂<br/>
• Long haul (>3000 km): ~1800 kg CO₂<br/><br/>
<strong>A Mumbai-London return = ~2.1t CO₂!</strong><br/><br/>
<strong>Alternatives:</strong><br/>
✅ Train for journeys under 700 km<br/>
✅ Video call for business meetings<br/>
✅ Direct flights (takeoff = 50% of emissions)<br/>
✅ Economy class (less CO₂ per seat)<br/>
✅ Carbon offset your unavoidable flights`
  },
  {
    keys: ['eco score', 'score', 'rating', 'level', 'badge', 'achievement'],
    ans: `📊 <strong>GreenShift AI Eco Score System:</strong><br/><br/>
Your eco score (0-100) measures how your footprint compares to targets:<br/><br/>
🌍 <strong>Earth Guardian</strong> – Score 90+ | &lt; 1t CO₂/yr<br/>
🏆 <strong>Climate Hero</strong> – Score 75+ | &lt; 2.5t CO₂/yr<br/>
⚡ <strong>Eco Warrior</strong> – Score 55+ | &lt; 4t CO₂/yr<br/>
🌱 <strong>Green Starter</strong> – Score 35+ | &lt; 6t CO₂/yr<br/><br/>
<strong>Benchmarks:</strong><br/>
• 🇮🇳 India Average: 1.9t/yr<br/>
• 🌍 Global Average: 7.1t/yr<br/>
• 🎯 Paris Target: 2.5t/yr by 2030<br/><br/>
Complete the calculator to see your score!`
  },
  {
    keys: ['climate change', 'global warming', 'greenhouse', 'warming', 'temperature'],
    ans: `🌡️ <strong>Climate Change Facts:</strong><br/><br/>
• Earth has warmed <strong>1.1°C</strong> since pre-industrial times<br/>
• We must limit warming to <strong>1.5°C</strong> (Paris Agreement)<br/>
• Current trajectory: 2.7-3.1°C by 2100<br/><br/>
<strong>Main greenhouse gases:</strong><br/>
• CO₂: 76% (fossil fuels, deforestation)<br/>
• Methane: 16% (agriculture, landfills)<br/>
• N₂O: 6% (agriculture, industry)<br/><br/>
<strong>Impacts of 1.5°C vs 2°C:</strong><br/>
• 10 million fewer people exposed to sea rise<br/>
• Half the coral reefs saved vs 99% lost<br/>
• Fewer extreme heat events<br/><br/>
Every 0.1°C matters. Individual + systemic action both count!`
  },
  {
    keys: ['recycle', 'waste', 'plastic', 'trash', 'garbage', 'compost', 'landfill'],
    ans: `♻️ <strong>Waste & Recycling Guide:</strong><br/><br/>
<strong>The 5 Rs (in order of priority):</strong><br/>
1. 🚫 Refuse – Don't accept unnecessary items<br/>
2. ↓ Reduce – Buy less, use less<br/>
3. 🔄 Reuse – Repair, second-hand, repurpose<br/>
4. ♻️ Recycle – Properly sort waste<br/>
5. 🌱 Rot – Compost food & organic waste<br/><br/>
<strong>Impact facts:</strong><br/>
• Recycling 1 ton of paper saves 17 trees<br/>
• Food waste = 8-10% of global emissions<br/>
• Composting diverts methane from landfills<br/>
• Single-use plastic takes 400+ years to decompose<br/><br/>
✅ Start composting – easiest way to cut waste emissions by 30%!`
  },
  {
    keys: ['carbon neutral', 'net zero', 'paris', 'agreement', 'target'],
    ans: `🎯 <strong>Carbon Neutral & Net Zero Explained:</strong><br/><br/>
<strong>Carbon Neutral:</strong> Balancing CO₂ emitted with CO₂ removed (via offsets)<br/>
<strong>Net Zero:</strong> Drastically reducing emissions AND removing remaining CO₂<br/><br/>
<strong>Paris Agreement Targets:</strong><br/>
• Limit warming to 1.5°C above pre-industrial levels<br/>
• Global net zero by 2050<br/>
• Personal target: ~2.5 tons CO₂/yr by 2030<br/><br/>
<strong>India's Targets (NDC 2070):</strong><br/>
• Net zero by 2070<br/>
• 500 GW renewable capacity by 2030<br/>
• 50% energy from renewables by 2030<br/><br/>
Use GreenShift AI's calculator to see how far you are from the target!`
  },
  {
    keys: ['india', 'indian', 'india average', 'india emissions'],
    ans: `🇮🇳 <strong>India Carbon Facts:</strong><br/><br/>
• Per capita: <strong>1.9 tons CO₂/yr</strong> (low globally)<br/>
• Total: 2.88 billion tons CO₂/yr (3rd highest globally)<br/>
• India has 18% of world population but only 4% of cumulative historical emissions<br/><br/>
<strong>India's Energy Mix:</strong><br/>
• Coal: ~50% of electricity<br/>
• Renewables: ~42% (growing fast!)<br/>
• Grid factor: 0.82 kg CO₂/kWh<br/><br/>
<strong>India's Climate Goals:</strong><br/>
✅ Net zero by 2070<br/>
✅ 500 GW non-fossil capacity by 2030<br/>
✅ 45% emissions intensity reduction by 2030<br/><br/>
India is one of the few G20 nations on track with Paris targets!`
  },
  {
    keys: ['water', 'water usage', 'water footprint'],
    ans: `💧 <strong>Water & Carbon Connection:</strong><br/><br/>
Water treatment and heating are significant carbon sources.<br/><br/>
<strong>Tips to reduce water-related emissions:</strong><br/>
• Fix leaks (a dripping tap wastes 3,000L/yr)<br/>
• Take shorter showers (save 10L/min)<br/>
• Use cold water for laundry (90% of energy goes to heating water)<br/>
• Install water-efficient fixtures<br/>
• Collect rainwater for plants<br/><br/>
<strong>Bonus:</strong> Reducing hot water use also directly lowers your energy bills!`
  },
  {
    keys: ['hello', 'hi', 'hey', 'greetings', 'start', 'help', 'what can you do'],
    ans: `👋 <strong>Hello! I'm EcoBot!</strong><br/><br/>
I'm your AI-powered sustainability assistant. Here's what I can help with:<br/><br/>
🌍 Carbon footprint explained<br/>
🚗 Transport emission tips<br/>
🥗 Diet & food choices<br/>
⚡ Home energy efficiency<br/>
✈️ Aviation & travel<br/>
♻️ Recycling & waste<br/>
🌳 Carbon offsetting<br/>
🌡️ Climate change facts<br/>
🎯 Net zero & Paris targets<br/><br/>
Just ask me anything! Try: <em>"How can I reduce my transport emissions?"</em>`
  },
  {
    keys: ['thank', 'thanks', 'great', 'awesome', 'helpful', 'good job', 'amazing'],
    ans: `💚 <strong>You're Welcome!</strong><br/><br/>
Every small action counts on the journey to a sustainable future!<br/><br/>
🌱 Keep tracking your footprint<br/>
📊 Use the calculator regularly<br/>
🎯 Set a reduction goal each month<br/><br/>
Together, we can shift to a greener future! 🌍✨`
  },
  {
    keys: ['calculator', 'calculate', 'how does', 'how to use', 'how accurate'],
    ans: `🧮 <strong>About the GreenShift AI Calculator:</strong><br/><br/>
Our calculator uses <strong>IPCC emission factors</strong> and India-specific data:<br/><br/>
📊 <strong>5 Categories:</strong><br/>
• 🚗 Transport (car, bike, public, flights)<br/>
• ⚡ Energy (electricity, AC, appliances)<br/>
• 🥗 Food (diet type, meat, dairy, waste)<br/>
• 🛍️ Lifestyle (shopping, deliveries, streaming)<br/>
• ♻️ Waste (recycling, plastic, garbage)<br/><br/>
<strong>Data Sources:</strong><br/>
✅ IPCC Sixth Assessment Report (2023)<br/>
✅ India Grid Emission Factor (CEA 2023)<br/>
✅ UK DEFRA Emission Factors<br/>
✅ EPA Carbon Calculators<br/><br/>
Accuracy is ±15-20%, which is typical for lifestyle calculators.`
  }
];

// ---- FIND BOT RESPONSE ----
function findBotResponse(msg) {
  const lower = msg.toLowerCase().trim();

  // Find matching entry
  for (const item of ECOBOT_KB) {
    if (item.keys.some(k => lower.includes(k))) {
      return item.ans;
    }
  }

  // Default fallback
  return `🤔 <strong>Interesting question!</strong><br/><br/>
I don't have a specific answer for that yet, but here are some great sustainability resources:<br/><br/>
🌐 <strong>IPCC Reports:</strong> ipcc.ch<br/>
🌐 <strong>Carbon Calculator:</strong> carbonfootprint.com<br/>
🌐 <strong>EPA Tips:</strong> epa.gov/climate-change<br/>
🌐 <strong>UN Environment:</strong> unep.org<br/><br/>
Try asking me about: transport, food, energy, recycling, flights, climate change, or carbon offsets! 🌿`;
}

// ---- CHATBOT TOGGLE ----
function toggleChatbot() {
  const box = document.getElementById('chatbotBox');
  if (!box) return;
  box.classList.toggle('open');
  if (box.classList.contains('open')) {
    const badge = document.getElementById('chatBadge');
    if (badge) badge.style.display = 'none';
    const input = document.getElementById('chatInput');
    if (input) setTimeout(() => input.focus(), 200);
  }
}

// ---- ADD CHAT MESSAGE ----
function addMessage(text, type) {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.innerHTML = `<div class="msg-bubble">${text}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ---- SEND CHAT ----
function sendChat() {
  const input = document.getElementById('chatInput');
  if (!input) return;
  const msg = input.value.trim();
  if (!msg) return;

  addMessage(msg, 'user');
  input.value = '';

  // Show typing indicator
  const container = document.getElementById('chatMessages');
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.id = 'ecoTyping';
  typing.innerHTML = `
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  if (container) {
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
  }

  // Simulate AI thinking delay (600-1200ms)
  const delay = 600 + Math.random() * 600;
  setTimeout(() => {
    const typingEl = document.getElementById('ecoTyping');
    if (typingEl) typingEl.remove();
    addMessage(findBotResponse(msg), 'bot');
  }, delay);
}

// ---- QUICK SEND ----
function sendQuick(msg) {
  const input = document.getElementById('chatInput');
  if (input) input.value = msg;
  sendChat();
}

// ---- INIT CHATBOT ON DOM READY ----
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('chatInput');
  if (input) {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendChat();
    });
  }
});
