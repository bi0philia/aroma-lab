import React, { useMemo, useState } from 'react';
import { Cat, ShieldAlert, Sprout, Sun } from 'lucide-react';
import {
  ALLELOPATHY_LABELS,
  AllelopathyType,
  CAT_SAFETY_LABELS,
  CatSafetyLevel,
  GROWING_ZONE_LABELS,
  GrowingZone,
  PLANT_ECOLOGY,
} from '../data/cultivationData';
import { AROMA_OILS } from '../data/oils';

export const CultivationMatrix: React.FC = () => {
  const [zoneFilter, setZoneFilter] = useState<'all' | GrowingZone>('all');
  const [catFilter, setCatFilter] = useState<'all' | CatSafetyLevel>('all');
  const [alleloFilter, setAlleloFilter] = useState<'all' | AllelopathyType>('all');

  const rows = useMemo(() => {
    return AROMA_OILS.map((oil) => ({
      oil,
      eco: PLANT_ECOLOGY[oil.id],
    })).filter(({ eco }) => {
      if (!eco) return false;
      if (zoneFilter !== 'all' && eco.growingZone !== zoneFilter) return false;
      if (catFilter !== 'all' && eco.catSafety.level !== catFilter) return false;
      if (alleloFilter !== 'all' && eco.allelopathy.type !== alleloFilter) return false;
      return true;
    });
  }, [zoneFilter, catFilter, alleloFilter]);

  return (
    <div>
      <div className="section-intro">
        <h2>한국 중부 재배 · 고양이 안전 · 타감작용 매트릭스</h2>
        <p>
          직접 토지와 온실에서 식물을 키울 때 꼭 알아야 할 <strong>노지 월동 vs 온실 구분</strong>, <strong>고양이 친화도</strong>, <strong>식물 간 타감작용(격리·동반식물)</strong>을 한눈에 비교합니다.
        </p>
      </div>

      <div className="alert alert-warn" style={{ marginBottom: 16 }}>
        <Cat size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>고양이와 함께하는 아로마 핵심 원칙:</strong> 고양이는 간에 방향족 화합물을 해독하는 효소(UGT1A6)가 부족해,{' '}
          <strong>대부분의 고농축 에센셜 오일(특히 시트러스·티트리·민트·유칼립투스·침엽수·쑥)</strong>을 생활 공간에서 직접 발향하면 위험합니다. 고양이 친화적인 작업 환경은{' '}
          <strong>① 작업실(쉼터) 환기·공간 분리</strong>, <strong>② 고양이 주변에는 순한 하이드로졸(로즈·캐모마일 등) 위주</strong>로 설계하는 것이 정석입니다.
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 18, padding: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '0.82rem', minWidth: 92 }}>
              <Sun size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              재배 환경:
            </strong>
            <div className="chip-row">
              <button
                type="button"
                className={`chip ${zoneFilter === 'all' ? 'active' : ''}`}
                onClick={() => setZoneFilter('all')}
              >
                전체 ({AROMA_OILS.length})
              </button>
              {(Object.keys(GROWING_ZONE_LABELS) as GrowingZone[]).map((z) => (
                <button
                  key={z}
                  type="button"
                  className={`chip ${zoneFilter === z ? 'active' : ''}`}
                  onClick={() => setZoneFilter(z)}
                >
                  {GROWING_ZONE_LABELS[z].label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '0.82rem', minWidth: 92 }}>
              <Cat size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              고양이 안전:
            </strong>
            <div className="chip-row">
              <button
                type="button"
                className={`chip ${catFilter === 'all' ? 'active' : ''}`}
                onClick={() => setCatFilter('all')}
              >
                전체
              </button>
              {(Object.keys(CAT_SAFETY_LABELS) as CatSafetyLevel[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${catFilter === c ? 'active' : ''}`}
                  onClick={() => setCatFilter(c)}
                >
                  {CAT_SAFETY_LABELS[c].label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '0.82rem', minWidth: 92 }}>
              <Sprout size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              타감작용:
            </strong>
            <div className="chip-row">
              <button
                type="button"
                className={`chip ${alleloFilter === 'all' ? 'active' : ''}`}
                onClick={() => setAlleloFilter('all')}
              >
                전체
              </button>
              {(Object.keys(ALLELOPATHY_LABELS) as AllelopathyType[]).map((a) => (
                <button
                  key={a}
                  type="button"
                  className={`chip ${alleloFilter === a ? 'active' : ''}`}
                  onClick={() => setAlleloFilter(a)}
                >
                  {ALLELOPATHY_LABELS[a].label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Cards */}
      <div className="grid-2" style={{ gap: 14 }}>
        {rows.map(({ oil, eco }) => {
          const z = GROWING_ZONE_LABELS[eco.growingZone];
          const c = CAT_SAFETY_LABELS[eco.catSafety.level];
          const a = ALLELOPATHY_LABELS[eco.allelopathy.type];

          return (
            <div key={oil.id} className="card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                <img
                  src={oil.imageUrl}
                  alt={oil.nameKo}
                  className="plant-thumb"
                  style={{ width: 54, height: 54 }}
                  loading="lazy"
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--forest)' }}>
                    {oil.emoji} {oil.nameKo}{' '}
                    <span style={{ fontWeight: 400, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      <em>{oil.scientificName}</em>
                    </span>
                  </div>
                  <div className="chip-row" style={{ gap: 4, marginTop: 4 }}>
                    <span className={`badge ${z.badgeClass}`}>{z.short}</span>
                    <span className={`badge ${c.badgeClass}`}>{c.short}</span>
                    <span className={`badge ${a.badgeClass}`}>{a.short}</span>
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.83rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ background: 'var(--surface-soft)', padding: '8px 10px', borderRadius: 8 }}>
                  <strong>🌡️ 중부 재배 ({eco.hardinessTemp}):</strong> {eco.koreanCentralGuide}
                </div>

                <div style={{ background: '#fdf7f8', border: '1px solid #f0d7dd', padding: '8px 10px', borderRadius: 8 }}>
                  <strong>
                    <Cat size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    고양이 안전:
                  </strong>{' '}
                  {eco.catSafety.summary} — <span style={{ color: 'var(--ink-muted)' }}>{eco.catSafety.detail}</span>
                </div>

                <div style={{ background: '#f4f8f5', border: '1px solid #d4e4d9', padding: '8px 10px', borderRadius: 8 }}>
                  <strong>
                    <ShieldAlert size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    타감작용 ({eco.allelopathy.compounds}):
                  </strong>{' '}
                  {eco.allelopathy.guidance}
                  <div style={{ marginTop: 4, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    ✅ 좋은 이웃: {eco.allelopathy.goodNeighbors.join(', ')} · ❌ 피할 이웃:{' '}
                    {eco.allelopathy.avoidNeighbors.join(', ')}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
