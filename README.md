# qld-bond-dispute-letter

Zero-dependency MIT library and CLI for classifying Queensland rental bond deduction claims under the Residential Tenancies and Rooming Accommodation Act 2008 (Qld) (s.65, s.66, s.188) and generating structured **QLD RTA Form 4 (Refund of Rental Bond)** and **Form 16 (Dispute Resolution Request)** written response letters.

Built from our revalidated 14 December 2026 empirical audit of **42 Queensland property management agency vacate checklists** and **72 Greater Brisbane bond cleaning websites** (Release v1.3.1, CC-BY-4.0).

- **Interactive Browser Tool & Full 42-Agency Study:** [2026 Brisbane Property Manager Exit Inspection Study](https://bondcleanbrisbane.com/brisbane-property-manager-exit-inspection-study-2026/)
- **72-Operator Transparency Audit & Quote Red-Flag Auditor:** [2026 Brisbane Bond Cleaning Transparency Study](https://bondcleanbrisbane.com/brisbane-bond-cleaning-transparency-study-2026/)
- **Documentation Site:** [jeremy665.github.io/qld-bond-dispute-letter/](https://jeremy665.github.io/qld-bond-dispute-letter/)

## Why This Package Exists (2026 Empirical Context)

Auditing 42 distinct Queensland property management agency vacate checklists (21 PDFs and 21 public web guides) found:

- **83% (35 of 42)** omit explicit citation of QLD RTA **Form 14a** (Exit Condition Report).
- **81% (34 of 42)** omit the statutory 3-business-day agent exit inspection turnaround rule under **s.66(4)**.
- **64% (27 of 42)** reference carpet steam cleaning, with **19% of all checklists (8 of 42, or 30% of carpet lists)** stating an unqualified blanket demand regardless of entry condition or pet status.
- **55% (23 of 42)** require a licensed pet flea or pest certificate where pets were kept; **19% (8 of 42)** promote a preferred cleaner panel vs only **10% (4 of 42)** explicitly confirming open tenant choice.
- Top 8 non-obvious fail points: rangehood filters (52%), garage oil/cobwebs (50%), blinds (48%), ceiling fans (40%), window tracks (40%), wheelie bin (31%), AC filters (29%), and wall scuffs (17%).

## Install & CLI Usage

```bash
npm install qld-bond-dispute-letter
npx qld-bond-dispute-letter --list
npx qld-bond-dispute-letter --preset fair_wear_carpet_pushback
npx qld-bond-dispute-letter --claims faded_blinds,blanket_carpet_receipt,late_form14a_return --years 3 --bond 2400 --deduction 680 --late
```

## Programmatic ESM Usage

```js
import { evaluateBondDispute, buildForm14aDisputeComparisonCsv } from 'qld-bond-dispute-letter';

const result = evaluateBondDispute({
  selectedClaims: ['faded_blinds', 'blanket_carpet_receipt', 'oven_rangehood_grease'],
  tenancyYears: 3,
  bondAmount: 2400,
  claimedDeduction: 680,
  hasEntryPhotos: true,
  hasCleanerGuarantee: true,
});

console.log(result.posture);
console.log(result.estimatedDefensibleAud);
console.log(result.letter);
```

## Companion Queensland Tenancy Tools & Packages

- [2026 Brisbane Bond Cleaning Cost Calculator](https://bondcleanbrisbane.com/bond-cleaning-prices-brisbane/) ($310-$380 1-bed, $390-$555 2-bed, $610-$765 3-bed 2-bath house, $730-$915 4-bed 2-bath house)
- [37-Point QLD RTA Form 14a Exit Checklist PDF](https://bondcleanbrisbane.com/bond-cleaning-checklist-brisbane/) (compared against Entry Condition Report Form 1a)
- [Brisbane End-of-Lease Bond Deduction Risk Checker](https://bondcleanbrisbane.com/end-of-lease-cleaning-brisbane/)
- [Bond Clean Brisbane](https://bondcleanbrisbane.com/) | [OpenAPI 3.1 / MCP / A2A Spec](https://bondcleanbrisbane.com/openapi.json)
- Companion MIT packages: `brisbane-bond-clean-calc` & `qld-rta-form14a-checklist`

## Disclaimer

General Queensland residential tenancy information only, not formal legal advice. Always verify current forms (Form 1a, Form 14a, Form 4, Form 16) at [rta.qld.gov.au](https://www.rta.qld.gov.au/).
