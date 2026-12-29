import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  HeartHandshake,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PRODUCT_PRESETS } from '../data/extractionMethods';
import { AROMA_OILS } from '../data/oils';
import { BlendIngredient, ProductTypeId } from '../types/aroma';
import { analyzeBlend, formatKrw, getOilById } from '../utils/simulator';
import { ScentRadar } from './ScentRadar';

interface BlendingLabProps {
  ingredients: BlendIngredient[];
  setIngredients: React.Dispatch<React.SetStateAction<BlendIngredient[]>>;
}

const SIGNATURE_PRESETS: {
  name: string;
  tag: string;
  productType: ProductTypeId;
  items: BlendIngredient[];
}[] = [
  {
    name: '꿀잠 프로방스 미스트',
    tag: '수면 · 진정',
    productType: 'room_spray',
    items: [
      { oilId: 'bergamot', drops: 12 },
      { oilId: 'lavender', drops: 16 },
      { oilId: 'frankincense', drops: 6 },
    ],
  },
  {
    name: 'K-스파 유자·편백',
    tag: '로컬 시그니처 · 산림욕',
    productType: 'diffuser',
    items: [
      { oilId: 'yuzu', drops: 120 },
      { oilId: 'hinoki', drops: 110 },
      { oilId: 'cedarwood', drops: 50 },
    ],
  },
  {
    name: '스터디 딥 포커스 롤온',
    tag: '집중력 · 졸음 타파',
    productType: 'rollon',
    items: [
      { oilId: 'peppermint', drops: 2 },
      { oilId: 'rosemary', drops: 3 },
      { oilId: 'cedarwood', drops: 1 },
    ],
  },
  {
    name: '부티크 호텔 로비',
    tag: '고급 우디 시트러스',
    productType: 'diffuser',
    items: [
      { oilId: 'bergamot', drops: 130 },
      { oilId: 'ylang_ylang', drops: 40 },
      { oilId: 'sandalwood', drops: 60 },
      { oilId: 'cedarwood', drops: 70 },
    ],
  },
];

export const BlendingLab: React.FC<BlendingLabProps> = ({
  ingredients,
  setIngredients,
}) => {
  const [productType, setProductType] = useState<ProductTypeId>('room_spray');
  const [carrierVolumeMl, setCarrierVolumeMl] = useState<number>(50);
  const [oilToAdd, setOilToAdd] = useState<string>('hinoki');

  const preset =
    PRODUCT_PRESETS.find((p) => p.id === productType) ?? PRODUCT_PRESETS[0];

  const isSkinContact =
    productType === 'rollon' ||
    productType === 'massage_oil' ||
    productType === 'perfume_oil';

  const handleProductChange = (id: ProductTypeId) => {
    setProductType(id);
    const next = PRODUCT_PRESETS.find((p) => p.id === id);
    if (next) setCarrierVolumeMl(next.defaultVolumeMl);
  };

  const handleAddOil = () => {
    setIngredients((prev) => {
      if (prev.some((i) => i.oilId === oilToAdd)) return prev;
      return [...prev, { oilId: oilToAdd, drops: 4 }];
    });
  };

  const updateDrops = (oilId: string, drops: number) => {
    setIngredients((prev) =>
      prev.map((i) =>
        i.oilId === oilId ? { ...i, drops: Math.max(0, drops) } : i
      )
    );
  };

  const removeOil = (oilId: string) => {
    setIngredients((prev) => prev.filter((i) => i.oilId !== oilId));
  };

  const applyPreset = (p: (typeof SIGNATURE_PRESETS)[number]) => {
    setProductType(p.productType);
    const prod = PRODUCT_PRESETS.find((x) => x.id === p.productType);
    if (prod) setCarrierVolumeMl(prod.defaultVolumeMl);
    setIngredients(p.items);
  };

  const analysis = useMemo(
    () =>
      analyzeBlend(
        ingredients,
        carrierVolumeMl,
        preset.recommendedDilutionMin,
        preset.recommendedDilutionMax,
        isSkinContact
      ),
    [ingredients, carrierVolumeMl, preset, isSkinContact]
  );

  return (
    <div>
      <div className="section-intro">
        <h2>블렌딩 &amp; 궁합 실험실 (Formulation Lab)</h2>
        <p>
          오일을 방울 단위로 조합하며 <strong>탑·미들·베이스 노트 균형</strong>, <strong>오일 간 궁합 시너지</strong>, <strong>제품별 안전 희석률과 광독성 경고</strong>를 실시간으로 검증해 보세요.
        </p>
      </div>

      {/* Quick Signature Presets */}
      <div className="card" style={{ marginBottom: 18, padding: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <strong style={{ fontSize: '0.88rem', color: 'var(--forest)' }}>
            ✨ 추천 시그니처 레시피 불러오기:
          </strong>
          <div className="chip-row">
            {SIGNATURE_PRESETS.map((sp) => (
              <button
                key={sp.name}
                type="button"
                className="chip"
                onClick={() => applyPreset(sp)}
              >
                {sp.name} <span style={{ color: 'var(--ink-muted)' }}>({sp.tag})</span>
              </button>
            ))}
            <button
              type="button"
              className="chip"
              onClick={() => setIngredients([])}
            >
              <RotateCcw size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
              초기화
            </button>
          </div>
        </div>
      </div>

      <div className="grid-2-wide">
        {/* Left: Formula Builder */}
        <div className="card">
          <div className="card-title">
            <FlaskConical size={18} />
            1. 제품 형태 &amp; 베이스 용량
          </div>

          <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
            <div>
              <label className="field-label">제품 유형</label>
              <select
                className="select"
                value={productType}
                onChange={(e) => handleProductChange(e.target.value as ProductTypeId)}
              >
                {PRODUCT_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nameKo} (권장 {p.recommendedDilutionMin}~{p.recommendedDilutionMax}%)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">총 용량 (mL)</label>
              <input
                type="number"
                min={5}
                max={1000}
                className="input"
                value={carrierVolumeMl}
                onChange={(e) => setCarrierVolumeMl(Math.max(1, Number(e.target.value)))}
              />
            </div>
          </div>

          <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', background: 'var(--surface-soft)', padding: 10, borderRadius: 8, marginBottom: 18 }}>
            <strong>베이스 원료:</strong> {preset.carrierName}
            <br />
            {preset.description}
          </div>

          <div className="card-title">2. 에센셜 오일 배합 (1mL ≈ 20방울)</div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <select
              className="select"
              value={oilToAdd}
              onChange={(e) => setOilToAdd(e.target.value)}
            >
              {AROMA_OILS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.emoji} {o.nameKo} ({o.note.toUpperCase()} · {o.scentEfficacy.mental[0]})
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn btn-primary"
              style={{ whiteSpace: 'nowrap' }}
              onClick={handleAddOil}
            >
              <Plus size={16} />
              추가
            </button>
          </div>

          {ingredients.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 28, color: 'var(--ink-muted)', fontSize: '0.88rem', border: '1px dashed var(--border)', borderRadius: 10 }}>
              오일을 추가하거나 상단의 추천 레시피를 눌러 시작해 보세요.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ingredients.map((item) => {
                const oil = getOilById(item.oilId);
                const share =
                  analysis.totalDrops > 0
                    ? Math.round((item.drops / analysis.totalDrops) * 100)
                    : 0;
                return (
                  <div
                    key={item.oilId}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                      background: '#fff',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <strong>
                          {oil.emoji} {oil.nameKo}
                        </strong>
                        <span className={`badge badge-${oil.note}`}>
                          {oil.note.toUpperCase()}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                          비중 {share}%
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '4px 8px' }}
                        onClick={() => removeOil(item.oilId)}
                        aria-label="오일 제거"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <input
                        type="range"
                        min={1}
                        max={productType === 'diffuser' ? 200 : 40}
                        value={item.drops}
                        onChange={(e) => updateDrops(item.oilId, Number(e.target.value))}
                        className="range-slider"
                      />
                      <input
                        type="number"
                        min={0}
                        className="input"
                        style={{ width: 78, padding: '6px 8px', textAlign: 'right' }}
                        value={item.drops}
                        onChange={(e) => updateDrops(item.oilId, Number(e.target.value))}
                      />
                      <span style={{ fontSize: '0.82rem', whiteSpace: 'nowrap' }}>방울</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Live Analysis */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Dilution & Cost KPIs */}
          <div className="card">
            <div className="grid-3" style={{ gap: 10, marginBottom: 14 }}>
              <div className="kpi-box highlight">
                <div className="kpi-label">현재 부향률 (희석 농도)</div>
                <div className="kpi-value">{analysis.dilutionPct.toFixed(2)}%</div>
                <div className="kpi-sub">
                  권장 {preset.recommendedDilutionMin}~{preset.recommendedDilutionMax}%
                </div>
              </div>
              <div className="kpi-box">
                <div className="kpi-label">총 에센셜 오일량</div>
                <div className="kpi-value" style={{ fontSize: '1.15rem' }}>
                  {analysis.totalOilMl.toFixed(2)} mL
                </div>
                <div className="kpi-sub">총 {analysis.totalDrops}방울</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-label">오일 원료 추정비</div>
                <div className="kpi-value" style={{ fontSize: '1.15rem', color: 'var(--amber)' }}>
                  {formatKrw(analysis.estimatedOilCostKrw)}
                </div>
                <div className="kpi-sub">{carrierVolumeMl}mL 1병 기준</div>
              </div>
            </div>

            {/* Warnings */}
            {analysis.warnings.length > 0 ? (
              analysis.warnings.map((w, i) => (
                <div
                  key={i}
                  className={`alert alert-${w.level}`}
                  style={{ marginBottom: 8 }}
                >
                  <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>{w.message}</div>
                </div>
              ))
            ) : analysis.totalDrops > 0 ? (
              <div className="alert alert-info" style={{ marginBottom: 8 }}>
                <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  안전 기준 및 권장 희석 농도({preset.recommendedDilutionMin}~
                  {preset.recommendedDilutionMax}%) 범위 내에 잘 맞습니다!
                </div>
              </div>
            ) : null}

            {/* Note Pyramid */}
            <div style={{ marginTop: 14 }}>
              <div className="field-label">
                <span>향기 피라미드 비율 (이상적 가이드: 탑 30 · 미들 50 · 베이스 20)</span>
              </div>
              <div className="note-bar-track">
                <div
                  className="note-bar-top"
                  style={{ width: `${analysis.noteDistribution.top}%` }}
                />
                <div
                  className="note-bar-middle"
                  style={{ width: `${analysis.noteDistribution.middle}%` }}
                />
                <div
                  className="note-bar-base"
                  style={{ width: `${analysis.noteDistribution.base}%` }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginTop: 6, color: 'var(--ink-muted)' }}>
                <span>🟡 탑 노트 {analysis.noteDistribution.top}%</span>
                <span>🟣 미들 노트 {analysis.noteDistribution.middle}%</span>
                <span>🟤 베이스 노트 {analysis.noteDistribution.base}%</span>
              </div>
            </div>
          </div>

          {/* Scent Profile & Efficacy */}
          <div className="card">
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <div className="card-title">
                  <Sparkles size={18} />
                  예상 향기 프로파일 &amp; 효능
                </div>
                {analysis.efficacySummary.length > 0 ? (
                  <div className="chip-row" style={{ marginBottom: 12 }}>
                    {analysis.efficacySummary.map((eff) => (
                      <span key={eff} className="badge badge-safe">
                        {eff}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    오일을 추가하면 조합된 향기의 예상 효능이 표시됩니다.
                  </p>
                )}
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', margin: 0 }}>
                  각 오일의 방울 비율에 따라 6축 향기 밸런스가 실시간으로 계산됩니다.
                </p>
              </div>
              <ScentRadar profile={analysis.scentProfile} size={200} />
            </div>
          </div>

          {/* Synergy Detection */}
          <div className="card">
            <div className="card-title">
              <HeartHandshake size={18} />
              감지된 오일 궁합 (시너지 분석)
            </div>
            {analysis.synergies.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {analysis.synergies.map((s) => (
                  <div
                    key={`${s.oilA.id}-${s.oilB.id}`}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      background: 'var(--sage)',
                      border: '1px solid #c5dccd',
                    }}
                  >
                    <strong style={{ color: 'var(--forest)', fontSize: '0.9rem' }}>
                      {s.oilA.emoji} {s.oilA.nameKo} × {s.oilB.emoji} {s.oilB.nameKo} : {s.title}
                    </strong>
                    <p style={{ margin: '4px 0 0', fontSize: '0.84rem' }}>{s.reason}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                아직 대표적인 검증 궁합 쌍이 감지되지 않았습니다. 도감의 "환상의 궁합"을 참고해 보완 오일을 추가해 보세요!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
