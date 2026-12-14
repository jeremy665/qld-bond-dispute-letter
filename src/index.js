// Pure browser + Node engine for the QLD RTA Bond Refund (Form 4) & Dispute (Form 16) Response Letter Builder.
// Zero external dependencies, zero network calls, zero em dashes.
// References: Residential Tenancies and Rooming Accommodation Act 2008 (Qld) s.65, s.66, s.188;
// QLD RTA Form 1a (Entry Condition Report), Form 14a (Exit Condition Report), Form 4 (Bond Refund), Form 16 (Dispute Resolution).

export const DISPUTE_CLAIMS = [
  {
    id: 'faded_blinds',
    label: 'Sun-faded or brittle blinds / curtains',
    category: 'fair_wear',
    categoryLabel: 'Fair Wear & Tear (Protected)',
    qldBasis: 'RTRA Act 2008 (Qld) s.188(4): Tenants are not responsible for fair wear and tear from normal sunlight, humidity, and ageing.',
    guidance: 'Decline the deduction politely. Note the length of tenancy and Queensland UV exposure on window furnishings.',
    defaultEstimate: 280,
  },
  {
    id: 'hallway_carpet_wear',
    label: 'Minor hallway / living carpet traffic flattening',
    category: 'fair_wear',
    categoryLabel: 'Fair Wear & Tear (Protected)',
    qldBasis: 'RTRA Act 2008 (Qld) s.188(4): Foot-traffic pile flattening and normal ageing over a tenancy constitute fair wear and tear, not damage.',
    guidance: 'Decline replacement or depreciation claims. Attach vacuumed exit photos and compare with Form 1a carpet age notes.',
    defaultEstimate: 350,
  },
  {
    id: 'preexisting_scuffs',
    label: 'Pre-existing wall scuffs, chips, or marks noted on Form 1a',
    category: 'fair_wear',
    categoryLabel: 'Entry Report Defence (Protected)',
    qldBasis: 'RTRA Act 2008 (Qld) s.65 & s.66: Exit condition must be compared strictly against the signed Entry Condition Report (Form 1a).',
    guidance: 'Cite the exact Form 1a room line and entry photo timestamp showing the mark predated your tenancy.',
    defaultEstimate: 220,
  },
  {
    id: 'plaster_ageing',
    label: 'Hairline plaster cracks, ageing grout/silicone, or peeling paint',
    category: 'fair_wear',
    categoryLabel: 'Fair Wear & Tear / Maintenance (Protected)',
    qldBasis: 'RTRA Act 2008 (Qld) s.185 & s.188(4): Structural movement, ageing seals, and paint degradation are owner maintenance items, not tenant damage.',
    guidance: 'Decline liability and note that structural or seal deterioration falls under lessor maintenance obligations.',
    defaultEstimate: 260,
  },
  {
    id: 'blanket_carpet_receipt',
    label: 'Mandatory professional carpet receipt demanded (no pets, not steam-cleaned at entry)',
    category: 'fair_wear',
    categoryLabel: 'Conditional Obligation Check (Challengeable)',
    qldBasis: 'QLD RTA guidance & s.188(4): A blanket carpet-cleaning demand is unenforceable if carpets were returned in the same clean entry state and no pet/entry steam-clean condition applied.',
    guidance: 'Ask the agency to cite the specific lawful special term and provide proof carpets were professionally steam-cleaned immediately prior to move-in.',
    defaultEstimate: 165,
  },
  {
    id: 'pet_flea_no_pets',
    label: 'Pet flea / pest fumigation receipt demanded (no pets kept)',
    category: 'fair_wear',
    categoryLabel: 'Not Applicable / Unenforceable (Protected)',
    qldBasis: 'QLD RTA rules: Professional flea/pest treatment applies only where required by agreed pet conditions or property condition (for example, pets lived on site).',
    guidance: 'Confirm in writing that no pets resided at the property during the tenancy and decline the pest invoice claim.',
    defaultEstimate: 140,
  },
  {
    id: 'new_for_old_replacement',
    label: 'Full brand-new replacement cost claimed on older carpet, blind, or appliance',
    category: 'depreciated',
    categoryLabel: 'Depreciated Value Only (Cap Claim)',
    qldBasis: 'Depreciation / no-betterment principles: Lessors generally cannot claim full new-for-old replacement cost on aged items. Any compensation is typically assessed against depreciated value and actual item age.',
    guidance: 'Request the original purchase tax invoice showing installation date, two independent repair/replacement quotes, and a depreciated calculation.',
    defaultEstimate: 450,
  },
  {
    id: 'wall_or_carpet_damage',
    label: 'Unapproved picture hooks, wall gouge, or permanent stain beyond fair wear',
    category: 'depreciated',
    categoryLabel: 'Depreciated / Partial Liability (Verify Quotes)',
    qldBasis: 'RTRA Act 2008 (Qld) s.188(3): Tenants are liable for actual damage beyond fair wear, limited to reasonable repair cost or depreciated value (not full-room repainting or new carpet).',
    guidance: 'Ask for itemised trade quotes limited to the affected patch/area plus age documentation before agreeing to any partial Form 4 split.',
    defaultEstimate: 240,
  },
  {
    id: 'oven_rangehood_grease',
    label: 'Oven glass / racks or greasy rangehood mesh filters',
    category: 'tenant_cleaning',
    categoryLabel: 'Tenant Cleaning Scope (Offer Rectification)',
    qldBasis: 'RTRA Act 2008 (Qld) s.188(4): Built-up cooking grease and carbon are cleaning responsibilities rather than fair wear and tear.',
    guidance: 'Request reasonable access to rectify directly or trigger your bond cleaner 72-hour free re-clean guarantee instead of paying an agency cleaner surcharge.',
    defaultEstimate: 150,
  },
  {
    id: 'window_tracks_fans',
    label: 'Window tracks, sliding door grit, ceiling fans, or cobwebs',
    category: 'tenant_cleaning',
    categoryLabel: 'Tenant Cleaning Scope (Offer Rectification)',
    qldBasis: 'RTRA Act 2008 (Qld) s.188(4): Dust, dead insects in tracks, and cobwebs are standard Form 14a exit cleaning checkpoints.',
    guidance: 'Offer a targeted return visit (or dispatch your bond cleaner under guarantee) within 24-48 hours rather than accepting an inflated agency deduction.',
    defaultEstimate: 110,
  },
  {
    id: 'shower_soap_scum',
    label: 'Bathroom shower glass soap scum or calcium build-up',
    category: 'tenant_cleaning',
    categoryLabel: 'Tenant Cleaning Scope (Offer Rectification)',
    qldBasis: 'RTRA Act 2008 (Qld) s.188(4): Soap scum and removable hard-water residue fall under tenant cleaning obligations unless pre-existing on Form 1a.',
    guidance: 'Check Form 1a for pre-existing etched glass. If removable soap scum, offer swift rectification or cleaner re-attendance before agreeing to any bond deduction.',
    defaultEstimate: 95,
  },
  {
    id: 'late_form14a_return',
    label: 'Property manager returned Form 14a more than 3 business days after key handover',
    category: 'fair_wear',
    categoryLabel: 'Statutory Timing Objection (s.66(4))',
    qldBasis: 'RTRA Act 2008 (Qld) s.66(4): The lessor/agent must inspect, sign, and return a copy of the Exit Condition Report within 3 business days of receiving the tenant copy.',
    guidance: 'Place the late return date on the written record, attach your timestamped handover proof, and lodge Form 4 directly via RTA Web Services if agreement stalls.',
    defaultEstimate: 0,
  },
];

export const DISPUTE_PRESETS = [
  {
    id: 'fair_wear_carpet_pushback',
    label: 'Fair Wear + Blanket Carpet Receipt',
    input: {
      selectedClaims: ['faded_blinds', 'hallway_carpet_wear', 'blanket_carpet_receipt'],
      tenancyYears: 3,
      bondAmount: 2400,
      claimedDeduction: 680,
      lateReturn: false,
      hasEntryPhotos: true,
      hasCleanerGuarantee: false,
    },
  },
  {
    id: 'preexisting_entry_defence',
    label: 'Pre-Existing Marks + Late Form 14a',
    input: {
      selectedClaims: ['preexisting_scuffs', 'plaster_ageing', 'late_form14a_return'],
      tenancyYears: 2,
      bondAmount: 2600,
      claimedDeduction: 480,
      lateReturn: true,
      hasEntryPhotos: true,
      hasCleanerGuarantee: false,
    },
  },
  {
    id: 'mixed_offer_reclean',
    label: 'Mixed Claim (Offer Re-Clean Only)',
    input: {
      selectedClaims: ['oven_rangehood_grease', 'window_tracks_fans', 'faded_blinds', 'new_for_old_replacement'],
      tenancyYears: 4,
      bondAmount: 2800,
      claimedDeduction: 890,
      lateReturn: false,
      hasEntryPhotos: true,
      hasCleanerGuarantee: true,
    },
  },
  {
    id: 'pet_clause_depreciation',
    label: 'No-Pet Flea Demand + Aged Carpet',
    input: {
      selectedClaims: ['pet_flea_no_pets', 'new_for_old_replacement', 'wall_or_carpet_damage'],
      tenancyYears: 5,
      bondAmount: 2200,
      claimedDeduction: 760,
      lateReturn: false,
      hasEntryPhotos: true,
      hasCleanerGuarantee: false,
    },
  },
];

export function evaluateBondDispute(rawInput = {}) {
  const selectedIds = Array.isArray(rawInput.selectedClaims) && rawInput.selectedClaims.length
    ? rawInput.selectedClaims
    : ['faded_blinds'];
  const selectedSet = new Set(selectedIds);
  if (rawInput.lateReturn) selectedSet.add('late_form14a_return');

  const items = DISPUTE_CLAIMS.filter((c) => selectedSet.has(c.id));
  const tenancyYears = Math.max(0.5, Math.min(20, Number(rawInput.tenancyYears) || 2));
  const bondAmount = Math.max(0, Math.min(25000, Number(rawInput.bondAmount) || 2400));
  const claimedDeduction = Math.max(0, Math.min(bondAmount || 25000, Number(rawInput.claimedDeduction) || 0));
  const hasEntryPhotos = rawInput.hasEntryPhotos !== false;
  const hasCleanerGuarantee = rawInput.hasCleanerGuarantee === true;

  const fairWearItems = items.filter((i) => i.category === 'fair_wear');
  const depreciatedItems = items.filter((i) => i.category === 'depreciated');
  const cleaningItems = items.filter((i) => i.category === 'tenant_cleaning');

  // Illustrative ATO residential rental effective-life benchmarks (carpet ~8y, blinds ~10y; QCAT assesses actual age & invoices per case)
  const carpetRemainingPct = Math.max(0, Math.round(((8 - Math.min(8, tenancyYears)) / 8) * 100));
  const blindsRemainingPct = Math.max(0, Math.round(((10 - Math.min(10, tenancyYears)) / 10) * 100));

  let posture = 'Strong Full-Bond Refund Posture';
  let postureTone = 'ok';
  let recommendedAction = 'Decline disputed fair-wear or unsupported claims in writing and invite joint RTA Form 4 release of your full bond.';

  if (cleaningItems.length > 0 && fairWearItems.length === 0 && depreciatedItems.length === 0) {
    posture = 'Rectify Cleaning First (Avoid Agency Surcharge)';
    postureTone = 'warn';
    recommendedAction = hasCleanerGuarantee
      ? 'Invoke your bond cleaner written re-clean guarantee immediately and ask the property manager for access within 48 hours.'
      : 'Request reasonable access to rectify the listed cleaning items directly rather than authorising an inflated agency cleaning invoice.';
  } else if (cleaningItems.length > 0 || depreciatedItems.length > 0) {
    posture = 'Split Strategy: Decline Fair Wear, Rectify or Cap Remainder';
    postureTone = 'warn';
    recommendedAction = 'Put in writing that you dispute fair-wear and new-for-old claims while offering prompt cleaning rectification (or depreciated quote review) on legitimate items only.';
  }

  // Estimate defensible share of claimed deduction
  const totalWeight = items.reduce((s, i) => s + (i.defaultEstimate || 100), 0) || 1;
  const protectedWeight = fairWearItems.reduce((s, i) => s + (i.defaultEstimate || 100), 0);
  const depreciatedWeight = depreciatedItems.reduce((s, i) => s + (i.defaultEstimate || 100) * 0.55, 0);
  const cleanSaveWeight = cleaningItems.reduce((s, i) => s + (i.defaultEstimate || 100) * (hasCleanerGuarantee ? 0.9 : 0.65), 0);
  const defensibleRatio = Math.min(1, (protectedWeight + depreciatedWeight + cleanSaveWeight) / totalWeight);
  const estimatedDefensibleAud = Math.round((claimedDeduction * defensibleRatio) / 5) * 5;

  const letter = buildDisputeLetterText({
    items,
    fairWearItems,
    depreciatedItems,
    cleaningItems,
    tenancyYears,
    bondAmount,
    claimedDeduction,
    hasEntryPhotos,
    hasCleanerGuarantee,
    carpetRemainingPct,
    blindsRemainingPct,
  });

  return {
    selectedCount: items.length,
    tenancyYears,
    bondAmount,
    claimedDeduction,
    estimatedDefensibleAud,
    posture,
    postureTone,
    recommendedAction,
    carpetRemainingPct,
    blindsRemainingPct,
    counts: {
      fairWear: fairWearItems.length,
      depreciated: depreciatedItems.length,
      cleaning: cleaningItems.length,
    },
    items,
    letter,
  };
}

export function buildDisputeLetterText({
  items,
  fairWearItems,
  depreciatedItems,
  cleaningItems,
  tenancyYears,
  bondAmount,
  claimedDeduction,
  hasEntryPhotos,
  hasCleanerGuarantee,
  carpetRemainingPct,
  blindsRemainingPct,
}) {
  const lines = [
    'Subject: Exit Condition Report (Form 14a) & Bond Refund (Form 4) - [Insert Property Address]',
    '',
    'Dear [Property Manager Name],',
    '',
    `Thank you for sending through your post-inspection notes following our ${tenancyYears}-year tenancy at [Insert Property Address] (Bond held: $${bondAmount} AUD; proposed claim: $${claimedDeduction} AUD).`,
    '',
    'We have reviewed each item against our signed Entry Condition Report (RTA Form 1a), our completed Exit Condition Report (Form 14a), and our obligations under the Residential Tenancies and Rooming Accommodation Act 2008 (Qld). Our itemised response is below:',
    '',
  ];

  if (fairWearItems.length) {
    lines.push('1. ITEMS DISPUTED AS FAIR WEAR AND TEAR, ENTRY CONDITION, OR STATUTORY COMPLIANCE');
    fairWearItems.forEach((it, idx) => {
      lines.push(`   ${idx + 1}. ${it.label}`);
      lines.push(`      Basis: ${it.qldBasis}`);
    });
    if (hasEntryPhotos) {
      lines.push('   Supporting proof: We hold date-stamped entry/exit photographs and Form 1a notes confirming these items reflect normal ageing or pre-existing condition.');
    }
    lines.push('');
  }

  if (depreciatedItems.length) {
    lines.push(`${fairWearItems.length ? '2' : '1'}. ITEMS REQUIRING ITEMISED QUOTES & ATO DEPRECIATION PROOF`);
    depreciatedItems.forEach((it, idx) => {
      lines.push(`   ${idx + 1}. ${it.label}`);
      lines.push(`      Basis: ${it.qldBasis}`);
    });
    lines.push(`   Note on depreciation: After ${tenancyYears} years of tenancy (plus any prior age before move-in), used items cannot reasonably be charged at brand-new replacement cost. As an illustrative ATO effective-life reference, residential carpets (~8-year effective life -> roughly ${carpetRemainingPct}% remaining even if brand new at move-in) and window blinds (~10-year effective life -> roughly ${blindsRemainingPct}% remaining) depreciate substantially over time. Please supply the original purchase invoice/age proof and two independent itemised quotes limited to the affected section.`);
    lines.push('');
  }

  if (cleaningItems.length) {
    const num = (fairWearItems.length ? 1 : 0) + (depreciatedItems.length ? 1 : 0) + 1;
    lines.push(`${num}. CLEANING ITEMS WHERE WE OFFER PROMPT RECTIFICATION`);
    cleaningItems.forEach((it, idx) => {
      lines.push(`   ${idx + 1}. ${it.label}`);
    });
    if (hasCleanerGuarantee) {
      lines.push('   Action: Our professional bond cleaners provide a written re-clean guarantee covering these exact Form 14a checkpoints. Please confirm a 2-hour access window within the next 48 hours so they can attend at zero cost to the owner or our bond.');
    } else {
      lines.push('   Action: To resolve these cleaning checkpoints promptly and mitigate costs, please confirm a brief access window within 48 hours so we can arrange targeted rectification before any third-party invoice is incurred.');
    }
    lines.push('');
  }

  lines.push('NEXT STEPS: BOND REFUND (FORM 4) OR RTA DISPUTE RESOLUTION (FORM 16)');
  if (!cleaningItems.length && !depreciatedItems.length) {
    lines.push(`- As all raised points fall under fair wear and tear, pre-existing entry records, or unenforceable conditions, we respectfully request joint agreement to release the full $${bondAmount} AUD rental bond via RTA Web Services (Form 4).`);
  } else {
    lines.push('- Please confirm access for any cleaning rectification above and supply original age/quote documentation for any remaining damage items so we can finalise an agreed RTA Form 4 bond release.');
  }
  lines.push('- If we cannot reach written agreement within 3 business days, we intend to lodge a Form 4 Refund of Rental Bond through RTA Web Services and, if required, participate in free RTA Dispute Resolution (Form 16).');
  lines.push('');
  lines.push('Kind regards,');
  lines.push('[Your Full Name]');
  lines.push('[Your Mobile Number] | [Your Email]');
  lines.push('');
  lines.push('---');
  lines.push('Information template generated offline via Bond Clean Brisbane (https://bondcleanbrisbane.com/brisbane-property-manager-exit-inspection-study-2026/). General Queensland tenancy information only, not formal legal advice. Verify current forms at rta.qld.gov.au.');

  return lines.join('\n');
}

export function buildForm14aDisputeComparisonCsv(checklistSections) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [
    [
      'Room / Zone',
      'Checkpoint Item',
      'Form 1a (Entry Condition Note)',
      'Form 14a (Exit Condition Note)',
      'Agent Disputed Claim (Yes/No)',
      'Classification (Fair Wear / Entry Pre-Existing / Depreciated / Cleaning)',
      'Entry Photo Filename',
      'Exit Photo Filename',
      'Cleaner Receipt / Invoice Ref',
      'Disputed AUD Amount',
    ].map(esc).join(','),
  ];

  for (const sec of checklistSections || []) {
    for (const item of sec.items || []) {
      rows.push([
        sec.title,
        item.text,
        '',
        '',
        'No',
        '',
        '',
        '',
        '',
        '0',
      ].map(esc).join(','));
    }
  }
  return rows.join('\n') + '\n';
}
