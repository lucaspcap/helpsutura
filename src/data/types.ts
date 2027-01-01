import type { ControversyKey } from './controversies';

export type ModuleTab = 'suturas' | 'fios' | 'condutas' | 'calculadoras' | 'doses' | 'medicacoes' | 'emergencia' | 'exames' | 'pcr' | 'notas';

export type PersistableItemType = 'suture' | 'thread' | 'protocol';

export interface ClinicalReference {
  source: string;
  detail: string;
  year?: string;
}

export interface StitchRecommendation {
  name: string;
  tag: 'Principal' | 'Alternativa' | 'Tensão / Hemostasia' | 'Estético';
  whenToUse: string;
}

export interface ClinicalAlert {
  level: 'critical' | 'warning';
  title: string;
  description: string;
}

export type BodySegment =
  | 'cabeca-pescoco'
  | 'tronco'
  | 'membro-superior'
  | 'membro-inferior'
  | 'mucosas';

export interface AnatomicalSutureGuide {
  id: string;
  region: string;
  shortLabel: string;
  segment: BodySegment;
  subRegions: string;
  badgeSummary: string;
  iconKey:
    | 'face'
    | 'scalp'
    | 'neck'
    | 'trunk'
    | 'arm'
    | 'hand'
    | 'leg'
    | 'foot'
    | 'mucosa';
  recommendedThread: string;
  gauge: string;
  deepLayer?: string;
  removalDays: string;
  removalDetails: string;
  stitches: StitchRecommendation[];
  alerts: ClinicalAlert[];
  quickPearl: string;
  references: ClinicalReference[];
  keywords: string[];
}

export type ThreadAbsorption = 'absorvivel' | 'inabsorvivel';
export type ThreadStructure = 'monofilamentar' | 'multifilamentar';
export type ThreadOrigin = 'sintetico' | 'natural';

export interface SurgicalThread {
  id: string;
  name: string;
  genericName: string;
  commercialExamples: string[];
  absorption: ThreadAbsorption;
  structure: ThreadStructure;
  origin: ThreadOrigin;
  tensileStrengthRetention: string;
  totalAbsorptionTime: string;
  tissueReactivity: 'Muito baixa' | 'Baixa' | 'Moderada' | 'Alta';
  knotSecurity: 'Baixa (exige mais nós)' | 'Moderada' | 'Boa' | 'Excelente';
  indicatedPlanes: string[];
  typicalGauges: string;
  clinicalSummary: string;
  pearl: string;
  caution?: string;
  references: ClinicalReference[];
  keywords: string[];
}

export interface ProtocolConduct {
  title: string;
  severity: 'routine' | 'attention' | 'urgent';
  primaryAction: string;
  antibioticRecommendation: string;
  drainOrPacking?: string;
  /** Título do quadro acima; padrão: dreno / raiva */
  specificLabel?: string;
  /** Conduta sem dose de antibiótico: dispensa o aviso de dose para adultos */
  noAntibioticDose?: boolean;
  /** Pontos em discussão marcados com asterisco no texto */
  controversies?: ControversyKey[];
  steps: string[];
  redFlags: string[];
  followUp: string;
  references: ClinicalReference[];
}

export interface AnestheticDrug {
  id: string;
  name: string;
  shortName: string;
  hasVasoconstrictor: boolean;
  maxMgPerKg: number;
  absoluteMaxMg: number;
  concentrations: {
    label: string;
    percent: number;
    mgPerMl: number;
  }[];
  defaultConcentrationPercent: number;
  onsetMinutes: string;
  durationHours: string;
  clinicalNote: string;
  references: ClinicalReference[];
}

export interface StoredFavorite {
  itemId: string;
  itemType: PersistableItemType;
  createdAt: string;
}

export interface StoredNote {
  itemId: string;
  itemType: PersistableItemType;
  content: string;
  updatedAt: string;
}

/**
 * Estrutura preparada para sincronização futura com Supabase
 * (tabelas sugeridas: `user_favorites` e `user_notes`).
 */
export interface UserClinicalStore {
  version: number;
  favorites: Record<string, StoredFavorite>;
  notes: Record<string, StoredNote>;
}
