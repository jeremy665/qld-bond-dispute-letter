export type ClaimCategory = 'fair_wear' | 'depreciated' | 'tenant_cleaning';

export interface DisputeClaim {
  id: string;
  label: string;
  category: ClaimCategory;
  categoryLabel: string;
  qldBasis: string;
  guidance: string;
  defaultEstimate: number;
}

export interface DisputeInput {
  selectedClaims?: string[];
  tenancyYears?: number;
  bondAmount?: number;
  claimedDeduction?: number;
  lateReturn?: boolean;
  hasEntryPhotos?: boolean;
  hasCleanerGuarantee?: boolean;
}

export interface DisputePreset {
  id: string;
  label: string;
  input: Required<DisputeInput>;
}

export interface DisputeEvaluation {
  selectedCount: number;
  tenancyYears: number;
  bondAmount: number;
  claimedDeduction: number;
  estimatedDefensibleAud: number;
  posture: string;
  postureTone: 'ok' | 'warn';
  recommendedAction: string;
  carpetRemainingPct: number;
  blindsRemainingPct: number;
  counts: {
    fairWear: number;
    depreciated: number;
    cleaning: number;
  };
  items: DisputeClaim[];
  letter: string;
}

export declare const DISPUTE_CLAIMS: DisputeClaim[];
export declare const DISPUTE_PRESETS: DisputePreset[];
export declare function evaluateBondDispute(rawInput?: DisputeInput): DisputeEvaluation;
export declare function buildForm14aDisputeComparisonCsv(
  checklistSections: Array<{ title: string; items: Array<{ text: string }> }>,
): string;
