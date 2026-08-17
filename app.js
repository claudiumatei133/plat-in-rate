import { calculateSchedule } from './calc.js';

const form = document.querySelector('#calculator-form');
const errorBox = document.querySelector('#form-error');
const body = document.querySelector('#schedule-body');
const money = new Intl.NumberFormat('ro-RO', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
const fmt = value => money.format(value);

function render(result) {
  const first = result.schedule[0];
  const last = result.schedule.at(-1);
  const values = {
    'first-payment': fmt(first.payment), 'last-payment': fmt(last.payment),
    'base-price': fmt(result.price), 'vat-base': fmt(result.baseVat),
    'price-vat': fmt(result.baseGross), 'financing-cost': fmt(result.totalCost),
    'sale-net': fmt(result.saleNet), 'sale-gross': fmt(result.saleGross),
    'installments-total': fmt(result.installmentsTotal)
  };
  Object.entries(values).forEach(([id, value]) => { document.getElementById(id).textContent = value; });
  document.querySelector('#schedule-meta').textContent = `${result.months} luni · avans ${fmt(result.advance)}`;
  body.innerHTML = result.schedule.map(row => `<tr><td>${row.month}</td><td>${fmt(row.startBalance)}</td><td>${fmt(row.principal)}</td><td>${fmt(row.cost)}</td><td>${fmt(row.vat)}</td><td><strong>${fmt(row.payment)}</strong></td><td>${fmt(row.endBalance)}</td></tr>`).join('');
}

function calculate(event) {
  event?.preventDefault();
  errorBox.textContent = '';
  try {
    const result = calculateSchedule({
      price: Number(document.querySelector('#price').value),
      advance: Number(document.querySelector('#advance').value),
      years: Number(new FormData(form).get('years'))
    });
    render(result);
  } catch (error) {
    errorBox.textContent = error.message;
  }
}

form.addEventListener('submit', calculate);
document.querySelector('#print-button').addEventListener('click', () => window.print());
calculate();
