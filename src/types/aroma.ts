export type NotePosition = 'top' | 'middle' | 'base';

export type ScentFamily =
  | 'citrus'
  | 'floral'
  | 'herbal'
  | 'woody'
  | 'resinous'
  | 'minty';

export type ExtractionMethodId =
  | 'steam_distillation'
  | 'cold_press'
  | 'co2_supercritical'
  | 'solvent_absolute';

export interface ExtractionMethod {
  id: ExtractionMethodId;
  nameKo: string;
  nameEn: string;
  tagline: string;
  description: string;
  temperatureRange: string;
  producesHydrosol: boolean;
  hydrosolLitersPerKg: number;
  equipmentCostLevel: '낮음' | '중간' | '높음' | '매우 높음';
  energyCostPerKgKrw: number;
  yieldFactor: number;
  bestForParts: string[];
  pros: string[];
  cons: string[];
  processSteps: string[];
}

export interface ChemicalComponent {
  name: string;
  percentage: string;
  role: string;
}

export interface OilPairing {
  oilId: string;
  synergyTitle: string;
  reason: string;
  ratioHint: string;
}

export interface ScentProfile {
  fresh: number;
  floral: number;
  herbal: number;
  woody: number;
  sweet: number;
  earthy: number;
}

export interface AromaOil {
  id: string;
  nameKo: string;
  nameEn: string;
  scientificName: string;
  botanicalFamily: string;
  origin: string[];
  plantPart: string;
  emoji: string;
  accentColor: string;
  note: NotePosition;
  scentFamily: ScentFamily;
  scentDescription: string;
  scentProfile: ScentProfile;
  primaryMethod: ExtractionMethodId;
  supportedMethods: ExtractionMethodId[];
  /** Typical essential oil yield (% by weight of raw botanical material) */
  yieldPct: {
    min: number;
    typical: number;
    max: number;
  };
  /** Oil density in g/mL */
  densityGPerMl: number;
  /** Indicative wholesale raw botanical cost per kg (KRW) */
  rawMaterialCostPerKgKrw: number;
  /** Typical retail/market price per 10mL pure EO (KRW) */
  marketPrice10mlKrw: number;
  /** Olfactory / psychological efficacy of the scent itself */
  scentEfficacy: {
    mental: string[];
    physical: string[];
    mechanism: string;
  };
  chemicals: ChemicalComponent[];
  pairings: OilPairing[];
  safety: {
    phototoxic: boolean;
    maxDermalPct: number;
    petWarning: string;
    cautions: string[];
  };
  businessTip: string;
}

export interface ExtractionSimulationInput {
  oilId: string;
  methodId: ExtractionMethodId;
  rawWeightKg: number;
  yieldScenario: 'min' | 'typical' | 'max';
  customRawCostPerKgKrw?: number;
}

export interface ExtractionSimulationResult {
  oil: AromaOil;
  method: ExtractionMethod;
  isRecommendedMethod: boolean;
  effectiveYieldPct: number;
  oilWeightGrams: number;
  oilVolumeMl: number;
  dropsCount: number;
  bottles10ml: number;
  hydrosolLiters: number;
  rawMaterialTotalKrw: number;
  processingCostKrw: number;
  totalProductionCostKrw: number;
  costPer10mlKrw: number;
  rawKgNeededFor10ml: number;
}

export interface BlendIngredient {
  oilId: string;
  drops: number;
}

export type ProductTypeId =
  | 'diffuser'
  | 'rollon'
  | 'room_spray'
  | 'massage_oil'
  | 'perfume_oil';

export interface ProductPreset {
  id: ProductTypeId;
  nameKo: string;
  carrierName: string;
  defaultVolumeMl: number;
  recommendedDilutionMin: number;
  recommendedDilutionMax: number;
  description: string;
}
