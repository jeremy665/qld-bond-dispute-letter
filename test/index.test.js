import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DISPUTE_CLAIMS,
  DISPUTE_PRESETS,
  evaluateBondDispute,
  buildForm14aDisputeComparisonCsv,
} from '../src/index.js';

test('DISPUTE_CLAIMS contains 12 structured QLD tenancy claim types', () => {
  assert.equal(DISPUTE_CLAIMS.length, 12);
  assert.ok(DISPUTE_CLAIMS.some((c) => c.id === 'blanket_carpet_receipt'));
  assert.ok(DISPUTE_CLAIMS.some((c) => c.id === 'late_form14a_return'));
});

test('evaluateBondDispute returns strong refund posture for fair wear + blanket carpet demand', () => {
  const res = evaluateBondDispute(DISPUTE_PRESETS[0].input);
  assert.equal(res.postureTone, 'ok');
  assert.equal(res.counts.cleaning, 0);
  assert.ok(res.letter.includes('Form 4'));
  assert.ok(res.letter.includes('Form 16'));
  assert.ok(res.letter.includes('s.188(4)'));
});

test('evaluateBondDispute handles mixed claim with cleaner guarantee rectification', () => {
  const res = evaluateBondDispute({
    selectedClaims: ['oven_rangehood_grease', 'faded_blinds'],
    tenancyYears: 4,
    bondAmount: 2800,
    claimedDeduction: 600,
    hasCleanerGuarantee: true,
  });
  assert.equal(res.postureTone, 'warn');
  assert.equal(res.counts.cleaning, 1);
  assert.equal(res.counts.fairWear, 1);
  assert.ok(res.letter.includes('re-clean guarantee'));
});

test('buildForm14aDisputeComparisonCsv generates Form 1a vs Form 14a CSV headers and rows', () => {
  const csv = buildForm14aDisputeComparisonCsv([
    { title: 'Kitchen', items: [{ text: 'Rangehood canopy and grease filters' }] },
  ]);
  assert.ok(csv.includes('Form 1a (Entry Condition Note)'));
  assert.ok(csv.includes('Form 14a (Exit Condition Note)'));
  assert.ok(csv.includes('Rangehood canopy and grease filters'));
});
