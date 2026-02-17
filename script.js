['basic_pay','allowances','napsa','health'].forEach(id => document.getElementById(id).addEventListener('input', calculate));

function calculate() {
  const basic = parseFloat(document.getElementById('basic_pay').value) || 0;
  const allow = parseFloat(document.getElementById('allowances').value) || 0;
  const gross = basic + allow;
  const napsa = gross * 0.05;
  const health = parseFloat(document.getElementById('health').value) || 0;
  const totalContrib = napsa + health;
  
  const paye = calculatePAYE(gross);
  const totalDeduct = paye + totalContrib;
  const net = gross - totalDeduct;
  
  document.getElementById('display_basic').textContent = basic.toFixed(0);
  document.getElementById('display_allow').textContent = allow.toFixed(0);
  document.getElementById('gross_pay').textContent = gross.toFixed(0);
  document.getElementById('display_napsa').textContent = napsa.toFixed(0);
  document.getElementById('display_health').textContent = health.toFixed(0);
  document.getElementById('total_contrib').textContent = totalContrib.toFixed(0);
  document.getElementById('paye_tax').textContent = paye.toFixed(0);
  document.getElementById('total_deduct').textContent = totalDeduct.toFixed(0);
  document.getElementById('net_pay').textContent = net.toFixed(0);
  
  calculateBands(gross);
}

function calculatePAYE(gross) {
  const bands = [[5100,0],[2000,0.2],[2100,0.3],[Infinity,0.37]];
  let tax = 0, remaining = gross;
  for(let [limit, rate] of bands) {
    if(remaining <= 0) break;
    const taxable = Math.min(remaining, limit);
    tax += taxable * rate;
    remaining -= taxable;
  }
  return tax;
}

function calculateBands(gross) {
  const bands = [5100, 2000, 2100, Infinity];
  const rates = [0, 0.2, 0.3, 0.37];
  let values = [0,0,0,0], remaining = gross;
  for(let i=0; i<4; i++) {
    if(remaining <= 0) break;
    const amt = Math.min(remaining, bands[i]);
    values[i] = amt * rates[i];
    remaining -= amt;
  }
  for(let i=0; i<4; i++) document.getElementById(`band${i+1}`).textContent = values[i].toFixed(0);
}

function clearAll() {
  ['basic_pay','allowances','napsa','health'].forEach(id => document.getElementById(id).value = '');
  calculate();
}


