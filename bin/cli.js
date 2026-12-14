#!/usr/bin/env node
import { DISPUTE_CLAIMS, DISPUTE_PRESETS, evaluateBondDispute } from '../src/index.js';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`qld-bond-dispute-letter v1.0.0
Zero-dependency Queensland RTA Form 4 / Form 16 bond dispute classifier and response letter CLI.

Usage:
  qld-bond-dispute-letter --list
  qld-bond-dispute-letter --preset fair_wear_carpet_pushback [--json]
  qld-bond-dispute-letter --claims faded_blinds,blanket_carpet_receipt --years 3 --bond 2400 --deduction 680 [--late] [--guarantee] [--json]

Interactive browser tool: https://bondcleanbrisbane.com/brisbane-property-manager-exit-inspection-study-2026/`);
  process.exit(0);
}

if (args.includes('--list')) {
  console.log('Claims:');
  for (const c of DISPUTE_CLAIMS) console.log(`  - ${c.id} [${c.category}]: ${c.label}`);
  console.log('\nPresets:');
  for (const p of DISPUTE_PRESETS) console.log(`  - ${p.id}: ${p.label}`);
  process.exit(0);
}

const getArg = (flag) => {
  const i = args.indexOf(flag);
  return i > -1 && args[i + 1] ? args[i + 1] : null;
};

let input = {};
const presetId = getArg('--preset');
if (presetId) {
  const found = DISPUTE_PRESETS.find((p) => p.id === presetId);
  if (!found) {
    console.error(`Unknown preset: ${presetId}. Run --list to view available presets.`);
    process.exit(1);
  }
  input = { ...found.input };
} else {
  const claimsRaw = getArg('--claims');
  input = {
    selectedClaims: claimsRaw ? claimsRaw.split(',').map((s) => s.trim()).filter(Boolean) : ['faded_blinds', 'blanket_carpet_receipt'],
    tenancyYears: Number(getArg('--years') || 2),
    bondAmount: Number(getArg('--bond') || 2400),
    claimedDeduction: Number(getArg('--deduction') || 500),
    lateReturn: args.includes('--late'),
    hasEntryPhotos: !args.includes('--no-entry-photos'),
    hasCleanerGuarantee: args.includes('--guarantee'),
  };
}

const result = evaluateBondDispute(input);
if (args.includes('--json')) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`POSTURE: ${result.posture}`);
  console.log(`ACTION:  ${result.recommendedAction}`);
  console.log(`DEFENSIBLE ESTIMATE: $${result.estimatedDefensibleAud} AUD of $${input.claimedDeduction || 0} AUD claimed\n`);
  console.log(result.letter);
}
