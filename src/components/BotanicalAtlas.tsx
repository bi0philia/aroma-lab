import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  FlaskConical,
  HeartHandshake,
  Search,
  ShieldAlert,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { EXTRACTION_METHODS } from '../data/extractionMethods';
import {
  ALLELOPATHY_LABELS,
  CAT_SAFETY_LABELS,
  GROWING_ZONE_LABELS,
  PLANT_ECOLOGY,
} from '../data/cultivationData';
import { AROMA_OILS, NOTE_LABELS, SCENT_FAMILY_LABELS } from '../data/oils';
import { getOilById } from '../utils/simulator';
import { ScentRadar } from './ScentRadar';

interface BotanicalAtlasProps {
  onSendPairToBlender: (oilIdA: string, oilIdB: string) => void;
}

export const BotanicalAtlas: React.FC<BotanicalAtlasProps> = ({
  onSendPairToBlender,
}) => {
  const [search, setSearch] = useState('');
  const [familyFilter, setFamilyFilter] = useState<string>('all');
  const [noteFilter, setNoteFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>('lavender');

  const filteredOils = useMemo(() => {
    const q = search.trim().toLowerCase();
    return AROMA_OILS.filter((oil) => {
      if (familyFilter !== 'all' && oil.scentFamily !== familyFilter) return false;
      if (noteFilter !== 'all' && oil.note !== noteFilter) return false;
      if (!q) return true;
      const haystack = [
        oil.nameKo,
        oil.nameEn,
        oil.scientificName,
        oil.scentDescription,
        oil.appearance,
        ...oil.origin,
        ...oil.scentEfficacy.mental,
        ...oil.scentEfficacy.physical,
        ...oil.chemicals.map((c) => c.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [search, familyFilter, noteFilter]);

  const selectedOil = getOilById(selectedId);

  return (
    <div>
      <div className="section-intro">
        <h2>식물·아로마 도감 &amp; 향기 효능·궁합 백과 ({AROMA_OILS.length}종)</h2>
        <p>
          실제 식물 사진과 외형, 학명, 추출 부위, 핵심 화학 성분, <strong>향기 자체의 심리·신체 효능</strong>, 그리고 <strong>환상의 궁합(시너지)</strong>을 한눈에 탐구하세요.
        </p>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 18, padding: 16 }}>
        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 360 }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--ink-muted)',
              }}
            />
            <input
              type="text"
              className="input"
              style={{ paddingLeft: 36 }}
              placeholder="오일명, 원산지(한국/제주), 효능(수면, 집중), 성분 검색..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="chip-row">
            <button
              type="button"
              className={`chip ${familyFilter === 'all' ? 'active' : ''}`}
              onClick={() => setFamilyFilter('all')}
            >
              전체 계열
            </button>
            {Object.entries(SCENT_FAMILY_LABELS).map(([key, info]) => (
              <button
                key={key}
                type="button"
                className={`chip ${familyFilter === key ? 'active' : ''}`}
                onClick={() => setFamilyFilter(key)}
              >
                {info.label}
              </button>
            ))}
          </div>

          <div className="chip-row">
            {(['all', 'top', 'middle', 'base'] as const).map((n) => (
              <button
                key={n}
                type="button"
                className={`chip ${noteFilter === n ? 'active' : ''}`}
                onClick={() => setNoteFilter(n)}
              >
                {n === 'all' ? '전체 노트' : NOTE_LABELS[n].label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2-wide">
        {/* Oil List */}
        <div className="card" style={{ padding: 14 }}>
          <div className="card-title" style={{ marginBottom: 10 }}>
            <BookOpen size={18} />
            등록 원료 ({filteredOils.length}종)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 740, overflowY: 'auto' }}>
            {filteredOils.map((oil) => (
              <button
                key={oil.id}
                type="button"
                className={`oil-mini-btn ${selectedOil.id === oil.id ? 'selected' : ''}`}
                style={{ padding: 10, display: 'flex', gap: 10, alignItems: 'center' }}
                onClick={() => setSelectedId(oil.id)}
              >
                <img
                  src={oil.imageUrl}
                  alt={oil.nameKo}
                  className="plant-thumb"
                  loading="lazy"
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2, gap: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                      {oil.nameKo}{' '}
                      <span style={{ fontWeight: 400, fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                        {oil.nameEn}
                      </span>
                    </span>
                    <span className={`badge badge-${oil.note}`}>
                      {oil.note.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)', marginBottom: 4 }}>
                    <em>{oil.scientificName}</em> · {SCENT_FAMILY_LABELS[oil.scentFamily].label} · 수율 {oil.yieldPct.typical}%
                  </div>
                  <div className="chip-row" style={{ gap: 4 }}>
                    {oil.scentEfficacy.mental.slice(0, 2).map((eff) => (
                      <span key={eff} className="badge badge-safe" style={{ fontSize: '0.7rem' }}>
                        {eff}
                      </span>
                    ))}
                    {oil.safety.phototoxic && (
                      <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>
                        광독성
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Oil Detail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.5rem' }}>{selectedOil.emoji}</span>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--forest)' }}>
                    {selectedOil.nameKo}
                  </h3>
                  <span className={`badge badge-${selectedOil.note}`}>
                    {NOTE_LABELS[selectedOil.note].label}
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  <em>{selectedOil.scientificName}</em> · {selectedOil.botanicalFamily} · 주요 산지: {selectedOil.origin.join(', ')}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>표준 추출 / 평균 수율</div>
                <strong style={{ color: 'var(--forest)' }}>
                  {EXTRACTION_METHODS[selectedOil.primaryMethod].nameKo} · {selectedOil.yieldPct.typical}%
                </strong>
              </div>
            </div>

            {/* Real Plant Photo & Appearance */}
            <div className="plant-hero-row" style={{ marginBottom: 16 }}>
              <div className="plant-photo-wrap">
                <img
                  src={selectedOil.imageUrl}
                  alt={selectedOil.nameKo}
                  className="plant-photo"
                />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--forest)', fontSize: '0.88rem', marginBottom: 4 }}>
                  <Sprout size={16} />
                  식물 생김새 &amp; 수확 특징
                </div>
                <p style={{ margin: '0 0 8px', fontSize: '0.86rem' }}>
                  {selectedOil.appearance}
                </p>
                <div style={{ fontSize: '0.8rem', background: 'var(--surface-soft)', padding: '8px 10px', borderRadius: 8 }}>
                  <strong>실물 무게 감각:</strong> 원물 1kg ≈{' '}
                  <strong>
                    {selectedOil.harvestUnit.unitName} 약{' '}
                    {Math.round(selectedOil.harvestUnit.unitsPerKg).toLocaleString()}개
                  </strong>{' '}
                  (부피 약 {selectedOil.harvestUnit.volumeLitersPerKg}L) — {selectedOil.harvestUnit.unitBasis}
                </div>
              </div>
            </div>

            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.86rem', background: 'var(--surface-soft)', padding: 12, borderRadius: 10, marginBottom: 12 }}>
                  <strong>향기 인상:</strong> {selectedOil.scentDescription}
                </div>
                <div style={{ fontSize: '0.84rem', marginBottom: 8 }}>
                  <strong>추출 부위:</strong> {selectedOil.plantPart}
                </div>
                <div style={{ fontSize: '0.84rem', marginBottom: 8 }}>
                  <strong>휘발 지속력:</strong> {NOTE_LABELS[selectedOil.note].duration} ({NOTE_LABELS[selectedOil.note].volatility})
                </div>
                <div style={{ fontSize: '0.84rem' }}>
                  <strong>시중 10mL 기준가:</strong> 약 {selectedOil.marketPrice10mlKrw.toLocaleString()}원
                </div>
              </div>
              <div>
                <ScentRadar profile={selectedOil.scentProfile} size={210} />
              </div>
            </div>
          </div>

          {/* Scent Efficacy */}
          <div className="card">
            <div className="card-title">
              <Sparkles size={18} />
              향기 자체의 효능 (후각·심리 &amp; 신체 작용)
            </div>
            <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
              <div className="kpi-box">
                <div className="kpi-label">심리·정서적 향기 효능</div>
                <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.88rem' }}>
                  {selectedOil.scentEfficacy.mental.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div className="kpi-box">
                <div className="kpi-label">신체·공간 기능적 효능</div>
                <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.88rem' }}>
                  {selectedOil.scentEfficacy.physical.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="alert alert-info" style={{ marginBottom: 0 }}>
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>작용 원리:</strong> {selectedOil.scentEfficacy.mechanism}
              </div>
            </div>
          </div>

          {/* Pairings */}
          <div className="card">
            <div className="card-title">
              <HeartHandshake size={18} />
              환상의 궁합 (추천 시너지 페어링)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {selectedOil.pairings.map((p) => {
                const partner = getOilById(p.oilId);
                return (
                  <div
                    key={p.oilId}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                      background: 'var(--surface-soft)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <strong style={{ color: 'var(--forest)', fontSize: '0.94rem' }}>
                        {selectedOil.emoji} {selectedOil.nameKo} + {partner.emoji} {partner.nameKo} — {p.synergyTitle}
                      </strong>
                      <button
                        type="button"
                        className="btn btn-soft"
                        style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                        onClick={() => onSendPairToBlender(selectedOil.id, partner.id)}
                      >
                        블렌딩 랩에서 테스트 →
                      </button>
                    </div>
                    <p style={{ margin: '4px 0 6px', fontSize: '0.85rem', color: 'var(--ink)' }}>
                      {p.reason}
                    </p>
                    <span className="badge badge-top">추천 비율: {p.ratioHint}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chemistry & Safety */}
          <div className="grid-2" style={{ gap: 16 }}>
            <div className="card">
              <div className="card-title">
                <FlaskConical size={18} />
                핵심 방향 화학 성분
              </div>
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>성분명</th>
                    <th>함량</th>
                    <th>역할</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOil.chemicals.map((c) => (
                    <tr key={c.name}>
                      <td><strong>{c.name.split(' (')[0]}</strong></td>
                      <td>{c.percentage}</td>
                      <td>{c.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card">
              <div className="card-title">
                <ShieldAlert size={18} />
                안전성 &amp; 주의사항
              </div>
              <div className="chip-row" style={{ marginBottom: 10 }}>
                <span className={`badge ${selectedOil.safety.phototoxic ? 'badge-danger' : 'badge-safe'}`}>
                  {selectedOil.safety.phototoxic ? '광독성 있음' : '비광독성'}
                </span>
                <span className="badge badge-top">
                  피부 최대 희석률 {selectedOil.safety.maxDermalPct}%
                </span>
              </div>
              <div style={{ fontSize: '0.84rem', marginBottom: 8 }}>
                <strong>반려동물:</strong> {selectedOil.safety.petWarning}
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                {selectedOil.safety.cautions.map((c) => (
                  <li key={c} style={{ marginBottom: 4 }}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Cultivation, Cat Safety & Allelopathy */}
          {PLANT_ECOLOGY[selectedOil.id] && (() => {
            const eco = PLANT_ECOLOGY[selectedOil.id];
            const z = GROWING_ZONE_LABELS[eco.growingZone];
            const c = CAT_SAFETY_LABELS[eco.catSafety.level];
            const a = ALLELOPATHY_LABELS[eco.allelopathy.type];
            return (
              <div className="card">
                <div className="card-title">
                  <Sprout size={18} />
                  한국 중부 재배 · 고양이 안전 · 타감작용
                </div>
                <div className="chip-row" style={{ marginBottom: 12 }}>
                  <span className={`badge ${z.badgeClass}`}>{z.label}</span>
                  <span className={`badge ${c.badgeClass}`}>{c.label}</span>
                  <span className={`badge ${a.badgeClass}`}>{a.label}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.84rem' }}>
                  <div>
                    <strong>🌡️ 중부 재배 ({eco.hardinessTemp}):</strong> {eco.koreanCentralGuide}
                  </div>
                  <div>
                    <strong>☀️ 햇빛·토양:</strong> {eco.soilAndSun}
                  </div>
                  <div>
                    <strong>🐱 고양이 안전:</strong> {eco.catSafety.summary} — {eco.catSafety.detail}
                  </div>
                  <div>
                    <strong>🌿 타감작용 ({eco.allelopathy.compounds}):</strong> {eco.allelopathy.guidance}
                    <br />
                    <span style={{ color: 'var(--ink-muted)', fontSize: '0.8rem' }}>
                      좋은 이웃: {eco.allelopathy.goodNeighbors.join(', ')} · 피할 이웃: {eco.allelopathy.avoidNeighbors.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
