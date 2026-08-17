import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSchedule } from './calc.js';

test('calculează 24 de rate descrescătoare și sold final zero', () => {
  const result = calculateSchedule({ price: 100000, advance: 20000, years: 2 });
  assert.equal(result.schedule.length, 24);
  assert.equal(result.schedule.at(-1).endBalance, 0);
  assert.ok(result.schedule[0].payment > result.schedule.at(-1).payment);
  assert.ok(Math.abs(result.schedule[0].cost - 1133.3333333333333) < 0.001);
});

test('respinge perioade mai mari de 3 ani', () => {
  assert.throws(() => calculateSchedule({ price: 100000, advance: 10000, years: 4 }), /doar pentru 1, 2 sau 3 ani/);
});

test('respinge avansul egal cu prețul', () => {
  assert.throws(() => calculateSchedule({ price: 100000, advance: 100000, years: 1 }), /mai mic/);
});
