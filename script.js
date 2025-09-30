// Road Trip Calculator logic
// Contract:
// Inputs: unit ('imperial'|'metric'), distance, speed, efficiency, fuelPrice (numbers)
// Outputs: time (h:m), fuel used, fuel cost, emissions
// Behavior: Recalculate on any input change; update units and theme; basic validation

(function () {
  const $ = (sel) => document.querySelector(sel);

  const els = {
    form: $('#tripForm'),
    header: $('#appHeader'),
    unit: $('#unit'),
    distance: $('#distance'),
    speed: $('#speed'),
    efficiency: $('#efficiency'),
    fuelPrice: $('#fuelPrice'),
    // unit labels
    distanceUnit: $('#distanceUnit'),
    speedUnit: $('#speedUnit'),
    efficiencyUnit: $('#efficiencyUnit'),
    priceUnit: $('#priceUnit'),
    // results
    timeResult: $('#timeResult'),
    fuelUsedResult: $('#fuelUsedResult'),
    fuelCostResult: $('#fuelCostResult'),
    emissionsResult: $('#emissionsResult'),
    note: $('#noteText'),
  };

  const isMetric = () => els.unit.value === 'metric';

  function formatTime(hoursDecimal) {
    if (!isFinite(hoursDecimal) || hoursDecimal < 0) return '—';
    const totalMinutes = Math.round(hoursDecimal * 60);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    if (h === 0) return `${m} min`;
    if (m === 0) return `${h} hr`;
    return `${h} hr ${m} min`;
  }

  function parseNum(input) {
    const n = typeof input === 'number' ? input : parseFloat(String(input || '').trim());
    return Number.isFinite(n) ? n : NaN;
  }

  function updateUnitLabels() {
    if (isMetric()) {
      els.distanceUnit.textContent = 'km';
      els.speedUnit.textContent = 'km/h';
      els.efficiencyUnit.textContent = 'km/L';
      els.priceUnit.textContent = '$/L';
    } else {
      els.distanceUnit.textContent = 'mi';
      els.speedUnit.textContent = 'mph';
      els.efficiencyUnit.textContent = 'mpg';
      els.priceUnit.textContent = '$/gal';
    }
  }

  function clearTheme() {
    els.header.classList.remove('theme-good', 'theme-warn', 'theme-bad');
  }

  function applyThemeByCost(cost) {
    clearTheme();
    if (!isFinite(cost)) return;
    if (cost < 20) els.header.classList.add('theme-good');
    else if (cost < 80) els.header.classList.add('theme-warn');
    else els.header.classList.add('theme-bad');
  }

  function recalc() {
    updateUnitLabels();

    const distance = parseNum(els.distance.value);
    const speed = parseNum(els.speed.value);
    const efficiency = parseNum(els.efficiency.value);
    const fuelPrice = parseNum(els.fuelPrice.value);

    const allHaveValues = [distance, speed, efficiency, fuelPrice].every(Number.isFinite);
    if (!allHaveValues || distance <= 0 || speed <= 0 || efficiency <= 0 || fuelPrice < 0) {
      els.timeResult.textContent = '—';
      els.fuelUsedResult.textContent = '—';
      els.fuelCostResult.textContent = '—';
      els.emissionsResult.textContent = '—';
      els.note.textContent = 'Enter values to see estimates.';
      clearTheme();
      return;
    }

    // Time
    const timeHours = distance / speed; // hours
    els.timeResult.textContent = formatTime(timeHours);

    // Fuel used
    // imperial: mpg -> gallons = miles / mpg
    // metric: km/L -> liters = km / (km/L)
    const fuelUsed = distance / efficiency; // gal or L
    const fuelUnit = isMetric() ? 'L' : 'gal';
    els.fuelUsedResult.textContent = `${fuelUsed.toFixed(2)} ${fuelUnit}`;

    // Fuel cost
    const cost = fuelUsed * fuelPrice;
    els.fuelCostResult.textContent = `$${cost.toFixed(2)}`;

    // Emissions
    // Defaults: 8.887 kg CO2 / US gallon; 2.349 kg CO2 / liter
    const kgPerUnit = isMetric() ? 2.349 : 8.887;
    const emissionsKg = fuelUsed * kgPerUnit;
    els.emissionsResult.textContent = `${emissionsKg.toFixed(2)} kg CO₂`;

    els.note.textContent = 'Updated based on your inputs.';
    applyThemeByCost(cost);
  }

  // Attach listeners: recalc on any change or input
  ['input', 'change'].forEach((evt) => {
    els.form.addEventListener(evt, recalc);
  });

  // Prefill some helpful defaults to demonstrate
  els.distance.value = '120';
  els.speed.value = '60';
  els.efficiency.value = '30';
  els.fuelPrice.value = '3.95';

  recalc();
})();
