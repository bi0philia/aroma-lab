import { EXTRACTION_METHODS } from '../data/extractionMethods';
import { AROMA_OILS } from '../data/oils';
import {
  AromaOil,
  BlendIngredient,
  ExtractionSimulationInput,
  ExtractionSimulationResult,
  ScentProfile,
} from '../types/aroma';

export const DROPS_PER_ML = 20;

export function getOilById(id: string): AromaOil {
  return AROMA_OILS.find((o) => o.id === id) ?? AROMA_OILS[0];
}

export function simulateExtraction(
  input: ExtractionSimulationInput
): ExtractionSimulationResult {
  const oil = getOilById(input.oilId);
  const method = EXTRACTION_METHODS[input.methodId];
  const isRecommendedMethod = oil.supportedMethods.includes(input.methodId);

  const baseYieldPct = oil.yieldPct[input.yieldScenario];
  const compatibilityPenalty = isRecommendedMethod ? 1.0 : 0.35;
  const primaryFactor = EXTRACTION_METHODS[oil.primaryMethod].yieldFactor;
  const relativeMethodFactor = method.yieldFactor / primaryFactor;

  const effectiveYieldPct = Math.max(
    0.005,
    baseYieldPct * relativeMethodFactor * compatibilityPenalty
  );

  const rawWeightKg = Math.max(0.1, input.rawWeightKg);
  const oilWeightGrams = rawWeightKg * 1000 * (effectiveYieldPct / 100);
  const oilVolumeMl = oilWeightGrams / oil.densityGPerMl;
  const dropsCount = Math.round(oilVolumeMl * DROPS_PER_ML);
  const bottles10ml = oilVolumeMl / 10;

  const hydrosolLiters = method.producesHydrosol
    ? rawWeightKg * method.hydrosolLitersPerKg
    : 0;

  const rawCostPerKg =
    input.customRawCostPerKgKrw ?? oil.rawMaterialCostPerKgKrw;
  const rawMaterialTotalKrw = rawWeightKg * rawCostPerKg;
  const processingCostKrw = rawWeightKg * method.energyCostPerKgKrw;
  const totalProductionCostKrw = rawMaterialTotalKrw + processingCostKrw;

  const costPer10mlKrw =
    oilVolumeMl > 0 ? (totalProductionCostKrw / oilVolumeMl) * 10 : 0;

  const rawKgNeededFor10ml =
    oilVolumeMl > 0 ? (rawWeightKg / oilVolumeMl) * 10 : 0;

  const harvestCountForInput = Math.round(
    rawWeightKg * oil.harvestUnit.unitsPerKg
  );
  const harvestCountFor10ml = Math.round(
    rawKgNeededFor10ml * oil.harvestUnit.unitsPerKg
  );
  const volumeLitersForInput = rawWeightKg * oil.harvestUnit.volumeLitersPerKg;
  const baskets10LForInput = volumeLitersForInput / 10;
  const baskets10LFor10ml =
    (rawKgNeededFor10ml * oil.harvestUnit.volumeLitersPerKg) / 10;

  return {
    oil,
    method,
    isRecommendedMethod,
    effectiveYieldPct,
    oilWeightGrams,
    oilVolumeMl,
    dropsCount,
    bottles10ml,
    hydrosolLiters,
    rawMaterialTotalKrw,
    processingCostKrw,
    totalProductionCostKrw,
    costPer10mlKrw,
    rawKgNeededFor10ml,
    harvestCountForInput,
    harvestCountFor10ml,
    volumeLitersForInput,
    baskets10LForInput,
    baskets10LFor10ml,
  };
}

export interface BlendAnalysis {
  totalDrops: number;
  totalOilMl: number;
  dilutionPct: number;
  noteDistribution: {
    top: number;
    middle: number;
    base: number;
  };
  scentProfile: ScentProfile;
  synergies: {
    oilA: AromaOil;
    oilB: AromaOil;
    title: string;
    reason: string;
  }[];
  warnings: {
    level: 'danger' | 'warn' | 'info';
    message: string;
  }[];
  estimatedOilCostKrw: number;
  efficacySummary: string[];
}

export function analyzeBlend(
  ingredients: BlendIngredient[],
  carrierVolumeMl: number,
  recommendedMinPct: number,
  recommendedMaxPct: number,
  isSkinContact: boolean
): BlendAnalysis {
  const active = ingredients.filter((i) => i.drops > 0);
  const totalDrops = active.reduce((sum, i) => sum + i.drops, 0);
  const totalOilMl = totalDrops / DROPS_PER_ML;
  const totalVolume = Math.max(1, carrierVolumeMl);
  const dilutionPct = (totalOilMl / totalVolume) * 100;

  const noteCounts = { top: 0, middle: 0, base: 0 };
  const profileSum: ScentProfile = {
    fresh: 0,
    floral: 0,
    herbal: 0,
    woody: 0,
    sweet: 0,
    earthy: 0,
  };

  let estimatedOilCostKrw = 0;
  const mentalTags = new Map<string, number>();

  for (const item of active) {
    const oil = getOilById(item.oilId);
    noteCounts[oil.note] += item.drops;
    const weight = totalDrops > 0 ? item.drops / totalDrops : 0;

    profileSum.fresh += oil.scentProfile.fresh * weight;
    profileSum.floral += oil.scentProfile.floral * weight;
    profileSum.herbal += oil.scentProfile.herbal * weight;
    profileSum.woody += oil.scentProfile.woody * weight;
    profileSum.sweet += oil.scentProfile.sweet * weight;
    profileSum.earthy += oil.scentProfile.earthy * weight;

    const itemMl = item.drops / DROPS_PER_ML;
    estimatedOilCostKrw += (oil.marketPrice10mlKrw / 10) * itemMl;

    for (const tag of oil.scentEfficacy.mental) {
      mentalTags.set(tag, (mentalTags.get(tag) ?? 0) + item.drops);
    }
  }

  const noteDistribution = {
    top: totalDrops > 0 ? Math.round((noteCounts.top / totalDrops) * 100) : 0,
    middle:
      totalDrops > 0 ? Math.round((noteCounts.middle / totalDrops) * 100) : 0,
    base: totalDrops > 0 ? Math.round((noteCounts.base / totalDrops) * 100) : 0,
  };

  const synergies: BlendAnalysis['synergies'] = [];
  const seenPairs = new Set<string>();
  const activeIds = new Set(active.map((i) => i.oilId));

  for (const item of active) {
    const oilA = getOilById(item.oilId);
    for (const p of oilA.pairings) {
      if (activeIds.has(p.oilId)) {
        const key = [oilA.id, p.oilId].sort().join('--');
        if (!seenPairs.has(key)) {
          seenPairs.add(key);
          synergies.push({
            oilA,
            oilB: getOilById(p.oilId),
            title: p.synergyTitle,
            reason: p.reason,
          });
        }
      }
    }
  }

  const warnings: BlendAnalysis['warnings'] = [];

  if (totalDrops > 0 && dilutionPct > recommendedMaxPct) {
    warnings.push({
      level: 'danger',
      message: `현재 희석 농도(${dilutionPct.toFixed(1)}%)가 선택 제품의 권장 상한(${recommendedMaxPct}%)을 초과합니다.`,
    });
  } else if (totalDrops > 0 && dilutionPct < recommendedMinPct) {
    warnings.push({
      level: 'info',
      message: `현재 희석 농도(${dilutionPct.toFixed(1)}%)가 권장 하한(${recommendedMinPct}%)보다 낮아 향이 약할 수 있습니다.`,
    });
  }

  for (const item of active) {
    const oil = getOilById(item.oilId);
    const individualPct = (item.drops / DROPS_PER_ML / totalVolume) * 100;
    if (
      isSkinContact &&
      oil.safety.phototoxic &&
      individualPct > oil.safety.maxDermalPct
    ) {
      warnings.push({
        level: 'danger',
        message: `${oil.nameKo}은(는) 광독성 오일입니다! 현재 농도(${individualPct.toFixed(2)}%)가 피부 안전 상한(${oil.safety.maxDermalPct}%)을 넘습니다. FCF 원료를 사용하거나 비율을 낮추세요.`,
      });
    } else if (isSkinContact && individualPct > oil.safety.maxDermalPct) {
      warnings.push({
        level: 'warn',
        message: `${oil.nameKo} 개별 농도(${individualPct.toFixed(2)}%)가 피부 권장 상한(${oil.safety.maxDermalPct}%)을 초과합니다.`,
      });
    }
  }

  if (active.length >= 2 && noteDistribution.base === 0) {
    warnings.push({
      level: 'info',
      message:
        '베이스 노트가 없어 향기가 빨리 날아갈 수 있습니다. 시더우드·편백·프랑킨센스·베티버·샌달우드를 1~2방울 더해보세요.',
    });
  }

  const efficacySummary = Array.from(mentalTags.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([tag]) => tag);

  return {
    totalDrops,
    totalOilMl,
    dilutionPct,
    noteDistribution,
    scentProfile: {
      fresh: Number(profileSum.fresh.toFixed(1)),
      floral: Number(profileSum.floral.toFixed(1)),
      herbal: Number(profileSum.herbal.toFixed(1)),
      woody: Number(profileSum.woody.toFixed(1)),
      sweet: Number(profileSum.sweet.toFixed(1)),
      earthy: Number(profileSum.earthy.toFixed(1)),
    },
    synergies,
    warnings,
    estimatedOilCostKrw: Math.round(estimatedOilCostKrw),
    efficacySummary,
  };
}

export function formatKrw(amount: number): string {
  return `${Math.round(amount).toLocaleString('ko-KR')}원`;
}
