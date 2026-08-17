export const ANNUAL_RATE = 0.17;
export const VAT_RATE = 0.21;

export function calculateSchedule({ price, advance, years }) {
  if (!Number.isFinite(price) || price <= 0) throw new Error('Introdu o valoare validă a apartamentului.');
  if (!Number.isFinite(advance) || advance < 0) throw new Error('Avansul nu poate fi negativ.');
  if (advance >= price) throw new Error('Avansul trebuie să fie mai mic decât valoarea fără TVA.');
  if (![1, 2, 3].includes(years)) throw new Error('Plata eșalonată este disponibilă doar pentru 1, 2 sau 3 ani.');

  const months = years * 12;
  const financedNet = price - advance;
  const principal = financedNet / months;
  const monthlyRate = ANNUAL_RATE / 12;
  let balance = financedNet;
  let totalCost = 0;

  const schedule = Array.from({ length: months }, (_, index) => {
    const startBalance = balance;
    const cost = startBalance * monthlyRate;
    const netPayment = principal + cost;
    const vat = netPayment * VAT_RATE;
    const payment = netPayment + vat;
    balance = Math.max(0, startBalance - principal);
    totalCost += cost;
    return { month: index + 1, startBalance, principal, cost, vat, payment, endBalance: balance };
  });

  const saleNet = price + totalCost;
  const saleGross = saleNet * (1 + VAT_RATE);
  const installmentsTotal = schedule.reduce((sum, row) => sum + row.payment, 0);
  return {
    price, advance, years, months, financedNet, totalCost, saleNet, saleGross,
    baseVat: price * VAT_RATE,
    baseGross: price * (1 + VAT_RATE),
    installmentsTotal,
    schedule
  };
}
