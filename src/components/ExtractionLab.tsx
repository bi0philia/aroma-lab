import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Beaker,
  Droplets,
  Flame,
  Info,
  Package,
  Scale,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { EXTRACTION_METHODS } from '../data/extractionMethods';
import { AROMA_OILS } from '../data/oils';
import { ExtractionMethodId } from '../types/aroma';
import { formatKrw, simulateExtraction } from '../utils/simulator';

const WEIGHT_PRESETS = [1, 10, 50, 100, 500, 1000];

export const ExtractionLab: React.FC = () => {
  const [selectedOilId, setSelectedOilId] = useState<string>('lavender');
  const [methodId, setMethodId] = useState<ExtractionMethodId>('steam_distillation');
  const [rawWeightKg, setRawWeightKg] = useState<number>(100);
  const [yieldScenario, setYieldScenario] = useState<'min' | 'typical' | 'max'>('typical');
  const [customCost, setCustomCost] = useState<string>('');
  const [partFilter, setPartFilter] = useState<string>('all');

  const filteredOils = useMemo(() => {
    if (partFilter === 'all') return AROMA_OILS;
    return AROMA_OILS.filter((o) => {
      if (partFilter === 'flower') return o.plantPart.includes('꽃');
      if (partFilter === 'leaf') return o.plantPart.includes('잎') || o.plantPart.includes('솔잎');
      if (partFilter === 'peel') return o.plantPart.includes('과피');
      if (partFilter === 'wood')
        return (
          o.plantPart.includes('목부') ||
          o.plantPart.includes('심재') ||
          o.plantPart.includes('수지') ||
          o.plantPart.includes('뿌리')
        );
      return true;
    });
  }, [partFilter]);

  const handleSelectOil = (oilId: string) => {
    setSelectedOilId(oilId);
    const found = AROMA_OILS.find((o) => o.id === oilId);
    if (found) {
      setMethodId(found.primaryMethod);
      setCustomCost('');
    }
  };

  const result = useMemo(
    () =>
      simulateExtraction({
        oilId: selectedOilId,
        methodId,
        rawWeightKg,
        yieldScenario,
        customRawCostPerKgKrw: customCost ? Number(customCost) : undefined,
      }),
    [selectedOilId, methodId, rawWeightKg, yieldScenario, customCost]
  );

  const methodList = Object.values(EXTRACTION_METHODS);

  const formatBaskets = (baskets: number) => {
    if (baskets < 0.1) return '약 0.1바구니 미만';
    if (baskets < 10) return `약 ${baskets.toFixed(1)}바구니`;
    return `약 ${Math.round(baskets).toLocaleString('ko-KR')}바구니`;
  };

  return (
    <div>
      <div className="section-intro">
        <h2>추출 공정 &amp; 수율·실물 수확량 시뮬레이터</h2>
        <p>
          24종 식물을 선택해 원물 몇 kg이 <strong>실제 꽃송이·과일·허브팩·10L 바구니로 어느 정도 분량</strong>인지, 그리고 오일 10mL를 얻기 위해 얼마나 수확해야 하는지 체감해 보세요.
        </p>
      </div>

      <div className="grid-2-wide">
        {/* Left: Controls */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>
              <Beaker size={18} />
              1. 식물 원물 선택 ({filteredOils.length}종)
            </div>
            <div className="chip-row" style={{ gap: 4 }}>
              {[
                { id: 'all', label: '전체' },
                { id: 'flower', label: '꽃' },
                { id: 'leaf', label: '잎' },
                { id: 'peel', label: '과피' },
                { id: 'wood', label: '목부·수지·뿌리' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`chip ${partFilter === f.id ? 'active' : ''}`}
                  style={{ padding: '4px 9px', fontSize: '0.75rem' }}
                  onClick={() => setPartFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="oil-mini-grid-scroll" style={{ marginBottom: 18 }}>
            {filteredOils.map((oil) => (
              <button
                key={oil.id}
                type="button"
                className={`oil-mini-btn ${selectedOilId === oil.id ? 'selected' : ''}`}
                onClick={() => handleSelectOil(oil.id)}
              >
                <span className="oil-mini-name">
                  {oil.emoji} {oil.nameKo}
                </span>
                <span className="oil-mini-meta">
                  수율 {oil.yieldPct.typical}% · {oil.plantPart.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="card-title" style={{ marginTop: 8 }}>
            <Flame size={18} />
            2. 추출 방식 선택
          </div>
          <div className="chip-row" style={{ marginBottom: 16 }}>
            {methodList.map((m) => {
              const supported = result.oil.supportedMethods.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`chip ${methodId === m.id ? 'active' : ''}`}
                  onClick={() => setMethodId(m.id)}
                >
                  {m.nameKo} {supported ? '✓' : '(비권장)'}
                </button>
              );
            })}
          </div>

          <div className="card-title" style={{ marginTop: 8 }}>
            <Scale size={18} />
            3. 원물 투입량 &amp; 조건
          </div>

          <div className="field-group">
            <div className="field-label">
              <span>투입 식물 원물량</span>
              <strong style={{ color: 'var(--forest)', fontSize: '1.05rem' }}>
                {rawWeightKg.toLocaleString('ko-KR')} kg
              </strong>
            </div>
            <input
              type="range"
              min={1}
              max={1000}
              step={1}
              value={Math.min(1000, rawWeightKg)}
              onChange={(e) => setRawWeightKg(Number(e.target.value))}
              className="range-slider"
            />
            <div className="chip-row" style={{ marginTop: 8 }}>
              {WEIGHT_PRESETS.map((w) => (
                <button
                  key={w}
                  type="button"
                  className={`chip ${rawWeightKg === w ? 'active' : ''}`}
                  onClick={() => setRawWeightKg(w)}
                >
                  {w >= 1000 ? '1톤 (1,000kg)' : `${w}kg`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label">수율 시나리오 (작황/품질)</label>
              <select
                className="select"
                value={yieldScenario}
                onChange={(e) =>
                  setYieldScenario(e.target.value as 'min' | 'typical' | 'max')
                }
              >
                <option value="min">보수적 (최소 {result.oil.yieldPct.min}%)</option>
                <option value="typical">표준 평균 ({result.oil.yieldPct.typical}%)</option>
                <option value="max">최상 작황 (최대 {result.oil.yieldPct.max}%)</option>
              </select>
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label">
                <span>원물 단가 (원/kg)</span>
              </label>
              <input
                type="number"
                className="input"
                placeholder={`기본 ${result.oil.rawMaterialCostPerKgKrw.toLocaleString()}원`}
                value={customCost}
                onChange={(e) => setCustomCost(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!result.isRecommendedMethod && (
            <div className="alert alert-warn" style={{ marginBottom: 0 }}>
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>학습 포인트: 비권장 추출 방식입니다!</strong>
                <div>
                  {result.oil.nameKo}의 추출 부위({result.oil.plantPart})에는{' '}
                  <strong>{result.method.nameKo}</strong>이 적합하지 않아 수율이 급감하거나 향이 손상됩니다. 표준 방식은{' '}
                  <strong>
                    {EXTRACTION_METHODS[result.oil.primaryMethod].nameKo}
                  </strong>
                  입니다.
                </div>
              </div>
            </div>
          )}

          {/* Botanical Photo + Real-world Harvest Scale */}
          <div className="card">
            <div className="plant-hero-row" style={{ marginBottom: 14 }}>
              <div className="plant-photo-wrap">
                <img
                  src={result.oil.imageUrl}
                  alt={result.oil.nameKo}
                  className="plant-photo"
                  loading="lazy"
                />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '1.15rem', color: 'var(--forest)' }}>
                    {result.oil.emoji} {result.oil.nameKo}
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    <em>{result.oil.scientificName}</em>
                  </span>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: 'var(--ink)' }}>
                  {result.oil.appearance}
                </p>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  추출 부위: <strong>{result.oil.plantPart}</strong> · {result.oil.harvestUnit.unitBasis}
                </div>
              </div>
            </div>

            <div className="harvest-scale-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--forest)', fontSize: '0.92rem' }}>
                <Sprout size={17} />
                실물 수확량 체감 환산 (무게 감각 잡기)
              </div>
              <div className="harvest-metric-grid">
                <div className="harvest-metric">
                  <div className="kpi-label">
                    현재 투입 {rawWeightKg.toLocaleString()}kg = 실물로 어느 정도?
                  </div>
                  <div className="harvest-big">
                    {result.oil.harvestUnit.unitName} 약{' '}
                    {result.harvestCountForInput.toLocaleString('ko-KR')}개
                  </div>
                  <div className="kpi-sub">
                    <Package size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    부피 약 {Math.round(result.volumeLitersForInput).toLocaleString()}L (10L 수확 바구니{' '}
                    <strong>{formatBaskets(result.baskets10LForInput)}</strong>)
                  </div>
                </div>

                <div className="harvest-metric">
                  <div className="kpi-label">
                    순수 오일 10mL 1병을 얻으려면?
                  </div>
                  <div className="harvest-big" style={{ color: 'var(--amber)' }}>
                    {result.oil.harvestUnit.unitName} 약{' '}
                    {Math.max(1, result.harvestCountFor10ml).toLocaleString('ko-KR')}개
                  </div>
                  <div className="kpi-sub">
                    원물 <strong>{result.rawKgNeededFor10ml.toFixed(2)}kg</strong> 필요 (10L 바구니{' '}
                    <strong>{formatBaskets(result.baskets10LFor10ml)}</strong>)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Numeric Output KPIs */}
          <div className="card">
            <div className="card-title">
              <Droplets size={18} />
              추출 시뮬레이션 결과 ({rawWeightKg.toLocaleString()}kg → {result.method.nameKo})
            </div>

            <div className="grid-2" style={{ gap: 12, marginBottom: 14 }}>
              <div className="kpi-box highlight">
                <div className="kpi-label">예상 순수 에센셜 오일 수득량</div>
                <div className="kpi-value">
                  {result.oilVolumeMl >= 1000
                    ? `${(result.oilVolumeMl / 1000).toFixed(2)} L`
                    : `${result.oilVolumeMl.toFixed(1)} mL`}
                </div>
                <div className="kpi-sub">
                  무게 {result.oilWeightGrams.toFixed(1)}g · 약{' '}
                  {result.dropsCount.toLocaleString()}방울 (적용 수율{' '}
                  {result.effectiveYieldPct.toFixed(3)}%)
                </div>
              </div>

              <div className="kpi-box">
                <div className="kpi-label">10mL 시판 병 환산</div>
                <div className="kpi-value" style={{ color: 'var(--forest)' }}>
                  약 {result.bottles10ml.toFixed(1)} 병
                </div>
                <div className="kpi-sub">
                  10mL 1병 원물량{' '}
                  <strong>{result.rawKgNeededFor10ml.toFixed(2)} kg</strong>
                </div>
              </div>
            </div>

            <div className="grid-3" style={{ gap: 10 }}>
              <div className="kpi-box">
                <div className="kpi-label">부산물 하이드로졸</div>
                <div className="kpi-value" style={{ fontSize: '1.1rem' }}>
                  {result.hydrosolLiters > 0
                    ? `${result.hydrosolLiters.toLocaleString()} L`
                    : '생성 안 됨'}
                </div>
                <div className="kpi-sub">
                  {result.hydrosolLiters > 0
                    ? '토너·미스트 2차 원료'
                    : '수증기 증류 시에만 생성'}
                </div>
              </div>

              <div className="kpi-box">
                <div className="kpi-label">추정 제조원가 (10mL당)</div>
                <div className="kpi-value" style={{ fontSize: '1.1rem', color: 'var(--amber)' }}>
                  {formatKrw(result.costPer10mlKrw)}
                </div>
                <div className="kpi-sub">
                  원물+에너지 기준 (용기·인건비 제외)
                </div>
              </div>

              <div className="kpi-box">
                <div className="kpi-label">시중 10mL 평균 소매가</div>
                <div className="kpi-value" style={{ fontSize: '1.1rem' }}>
                  {formatKrw(result.oil.marketPrice10mlKrw)}
                </div>
                <div className="kpi-sub">
                  총 투입비 {formatKrw(result.totalProductionCostKrw)}
                </div>
              </div>
            </div>
          </div>

          {/* Method Process Card */}
          <div className="card">
            <div className="card-title">
              <Info size={18} />
              {result.method.nameKo} ({result.method.nameEn}) 공정 이해하기
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
              {result.method.description}
            </p>
            <div className="chip-row" style={{ marginBottom: 12 }}>
              <span className="badge badge-safe">
                온도: {result.method.temperatureRange}
              </span>
              <span className="badge badge-top">
                설비 투자: {result.method.equipmentCostLevel}
              </span>
              <span className="badge badge-base">
                적합 부위: {result.method.bestForParts.join(', ')}
              </span>
            </div>

            <div className="step-list">
              {result.method.processSteps.map((step, idx) => (
                <div key={idx} className="step-card">
                  <div className="step-num">{idx + 1}</div>
                  <div style={{ fontSize: '0.82rem' }}>{step}</div>
                </div>
              ))}
            </div>

            <div className="alert alert-info" style={{ marginTop: 14, marginBottom: 0 }}>
              <Sparkles size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>{result.oil.nameKo} 사업화 인사이트:</strong>{' '}
                {result.oil.businessTip}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
