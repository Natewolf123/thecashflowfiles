const form = document.getElementById('cashFlowForm');
document.getElementById('year').textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const deposits = Number(document.getElementById('deposits').value || 0);
  const daily = Number(document.getElementById('dailyPayment').value || 0);
  const weekly = Number(document.getElementById('weeklyPayment').value || 0);
  const positions = Number(document.getElementById('positions').value || 0);
  const credit = Number(document.getElementById('credit').value || 680);
  const monthlyPressure = (daily * 21) + (weekly * 4.33);
  const burden = deposits > 0 ? monthlyPressure / deposits : 1;

  let score = 100;
  if (burden > .45) score -= 55;
  else if (burden > .35) score -= 44;
  else if (burden > .25) score -= 32;
  else if (burden > .15) score -= 20;
  else if (burden > .08) score -= 10;

  score -= Math.min(positions * 5, 20);
  if (credit < 600) score -= 14;
  else if (credit < 640) score -= 10;
  else if (credit < 680) score -= 6;
  else if (credit >= 720) score += 4;
  score = Math.max(5, Math.min(98, Math.round(score)));

  let band, title, text;
  if (score >= 75) {
    band = 'HEALTHY'; title = 'Your current payment burden appears manageable.';
    text = 'The business may be positioned to focus on growth capital, reserves, and lower-cost options—but the underlying statements still matter.';
  } else if (score >= 50) {
    band = 'STRAINED'; title = 'Your cash flow may be under meaningful pressure.';
    text = 'Before adding another payment, review the current obligations, payoff balances, credit profile, and whether a longer-term or restructuring path is available.';
  } else {
    band = 'CRITICAL'; title = 'Debt payments may be consuming too much operating cash.';
    text = 'A deeper review should happen before taking additional short-term capital. The priority is understanding immediate payment pressure and realistic ways to stabilize cash flow.';
  }

  document.getElementById('scoreNumber').textContent = score;
  document.getElementById('scoreBand').textContent = band;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultText').textContent = text;
  document.getElementById('monthlyPressure').textContent = monthlyPressure.toLocaleString('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0});
  const result = document.getElementById('result');
  result.hidden = false;
  result.scrollIntoView({behavior:'smooth', block:'center'});
});
