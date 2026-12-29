import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Calculator,
  FileCheck2,
  GraduationCap,
} from 'lucide-react';
import { formatKrw } from '../utils/simulator';

interface StudyItem {
  id: string;
  phase: string;
  title: string;
  detail: string;
}

const STUDY_CURRICULUM: StudyItem[] = [
  {
    id: 's1',
    phase: '1단계 · 기초 과학',
    title: '식물 학명(Botanical Name)과 케모타입(ct.) 구분하기',
    detail: '같은 로즈마리라도 ct. cineole(집중)과 ct. verbenone(피부)은 성분과 안전성이 다릅니다.',
  },
  {
    id: 's2',
    phase: '1단계 · 기초 과학',
    title: '4대 추출법과 수율·하이드로졸 이해하기',
    detail: '수증기 증류·냉압착·초임계 CO₂·앱솔루트의 원리와 원가 차이를 시뮬레이터로 익힙니다.',
  },
  {
    id: 's3',
    phase: '2단계 · 향기와 안전성',
    title: '탑·미들·베이스 노트 피라미드와 궁합(Accord) 익히기',
    detail: '시트러스+우디, 플로럴+허벌 등 대표 어코드를 직접 블렌딩하며 발향 지속력을 이해합니다.',
  },
  {
    id: 's4',
    phase: '2단계 · 향기와 안전성',
    title: 'IFRA 안전 기준, 광독성(FCF), 반려동물·영유아 금기 숙지',
    detail: '피부 도포 제품과 공간 발향 제품의 허용 농도와 위험 성분을 철저히 구분합니다.',
  },
  {
    id: 's5',
    phase: '3단계 · 품질·소싱',
    title: 'GC-MS 성적서, COA, MSDS 읽는 법 익히기',
    detail: '합성 향료(프래그런스 오일)가 섞이지 않은 100% 천연 에센셜 오일을 검증하는 필수 서류입니다.',
  },
  {
    id: 's6',
    phase: '4단계 · 한국 사업화',
    title: '제품군별 인허가 트랙 결정 (생활화학제품 vs 화장품)',
    detail: '디퓨저·룸스프레이는 안전확인대상생활화학제품(초록누리 신고), 롤온·오일은 화장품책임판매업 등록이 필요합니다.',
  },
];

const STORAGE_KEY = 'aroma-lab-study-progress-v1';

export const BusinessHub: React.FC = () => {
  const [productName, setProductName] = useState('유자·편백 필로우 미스트 50mL');
  const [eoCost, setEoCost] = useState(3200);
  const [baseCost, setBaseCost] = useState(900);
  const [packagingCost, setPackagingCost] = useState(2600);
  const [labelLaborCost, setLabelLaborCost] = useState(1200);
  const [retailPrice, setRetailPrice] = useState(28000);
  const [channelFeePct, setChannelFeePct] = useState(12);
  const [fixedMonthlyCost, setFixedMonthlyCost] = useState(1500000);

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const unitCogs = eoCost + baseCost + packagingCost + labelLaborCost;
  const channelFeeKrw = Math.round(retailPrice * (channelFeePct / 100));
  const unitProfit = retailPrice - unitCogs - channelFeeKrw;
  const marginPct = retailPrice > 0 ? (unitProfit / retailPrice) * 100 : 0;
  const bepUnits = unitProfit > 0 ? Math.ceil(fixedMonthlyCost / unitProfit) : 0;
  const progressPct = Math.round((checkedIds.length / STUDY_CURRICULUM.length) * 100);

  return (
    <div>
      <div className="section-intro">
        <h2>사업화 원가·마진 계산기 &amp; 학습 로드맵</h2>
        <p>
          천연 아로마 제품 1병을 만들 때의 실제 원가 구조와 손익분기점을 시뮬레이션하고, 공부부터 국내 인허가·런칭까지의 로드맵을 관리하세요.
        </p>
      </div>

      <div className="grid-2-wide">
        {/* Left: Unit Economics Calculator */}
        <div className="card">
          <div className="card-title">
            <Calculator size={18} />
            제품 단위 원가 &amp; 마진 시뮬레이터
          </div>

          <div className="field-group">
            <label className="field-label">기획 제품명</label>
            <input
              type="text"
              className="input"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="field-group">
              <label className="field-label">에센셜 오일 원가 (원)</label>
              <input
                type="number"
                className="input"
                value={eoCost}
                onChange={(e) => setEoCost(Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">베이스/하이드로졸 (원)</label>
              <input
                type="number"
                className="input"
                value={baseCost}
                onChange={(e) => setBaseCost(Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">차광 유리병·펌프·단상자 (원)</label>
              <input
                type="number"
                className="input"
                value={packagingCost}
                onChange={(e) => setPackagingCost(Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">라벨·충진/OEM 가공비 (원)</label>
              <input
                type="number"
                className="input"
                value={labelLaborCost}
                onChange={(e) => setLabelLaborCost(Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">목표 소비자가 (원)</label>
              <input
                type="number"
                className="input"
                value={retailPrice}
                onChange={(e) => setRetailPrice(Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">판매 수수료·결제·배송비 (%)</label>
              <input
                type="number"
                className="input"
                value={channelFeePct}
                onChange={(e) => setChannelFeePct(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">월 고정비 가정 (시험비 분할·마케팅·운영비, 원)</label>
            <input
              type="number"
              className="input"
              value={fixedMonthlyCost}
              onChange={(e) => setFixedMonthlyCost(Number(e.target.value))}
            />
          </div>

          <div className="grid-3" style={{ gap: 10 }}>
            <div className="kpi-box">
              <div className="kpi-label">1병 제조원가 (COGS)</div>
              <div className="kpi-value" style={{ fontSize: '1.15rem' }}>
                {formatKrw(unitCogs)}
              </div>
              <div className="kpi-sub">
                원가율 {retailPrice > 0 ? ((unitCogs / retailPrice) * 100).toFixed(1) : 0}%
              </div>
            </div>
            <div className="kpi-box highlight">
              <div className="kpi-label">1병 순공헌이익</div>
              <div className="kpi-value" style={{ fontSize: '1.15rem' }}>
                {formatKrw(unitProfit)}
              </div>
              <div className="kpi-sub">마진율 {marginPct.toFixed(1)}%</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">월 손익분기 (BEP)</div>
              <div className="kpi-value" style={{ fontSize: '1.15rem', color: 'var(--amber)' }}>
                {bepUnits > 0 ? `${bepUnits.toLocaleString()}병` : '적자'}
              </div>
              <div className="kpi-sub">월매출 {formatKrw(bepUnits * retailPrice)}</div>
            </div>
          </div>
        </div>

        {/* Right: Study Checklist & Korea Regulatory Guide */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div className="card-title" style={{ marginBottom: 0 }}>
                <GraduationCap size={18} />
                나의 아로마 공부 &amp; 사업화 진도
              </div>
              <span className="badge badge-safe">
                {checkedIds.length} / {STUDY_CURRICULUM.length} 완료 ({progressPct}%)
              </span>
            </div>

            {STUDY_CURRICULUM.map((item) => {
              const done = checkedIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`check-item ${done ? 'done' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleCheck(item.id)}
                  />
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--forest)' }}>
                      {item.phase}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      {item.detail}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="card">
            <div className="card-title">
              <FileCheck2 size={18} />
              한국 아로마 사업화 핵심 인허가 비교
            </div>
            <table className="clean-table">
              <thead>
                <tr>
                  <th>제품군</th>
                  <th>적용 법령</th>
                  <th>핵심 준비사항</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>디퓨저·룸스프레이·캔들</strong></td>
                  <td>화학제품안전법<br />(안전확인대상생활화학제품)</td>
                  <td>공인시험기관 안전기준 적합확인 + 초록누리 신고번호 발급</td>
                </tr>
                <tr>
                  <td><strong>롤온·바디오일·미스트(피부)</strong></td>
                  <td>화장품법</td>
                  <td>화장품책임판매업 등록 + 제조업자(OEM/ODM) 위탁 또는 시설 등록</td>
                </tr>
                <tr>
                  <td><strong>100% 천연 오일 원액</strong></td>
                  <td>용도에 따라 생활화학 / 화장품 원료</td>
                  <td>GC-MS 성적서, COA(시험성적서), MSDS(물질안전보건자료), IFRA 증명서</td>
                </tr>
              </tbody>
            </table>
            <div style={{ marginTop: 12, fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Briefcase size={15} />
              <span>
                초기 1인 창업 시에는 직접 증류·제조보다 <strong>안전확인 신고가 간단한 공간 발향(룸미스트·디퓨저) + 국내 로컬 원료(유자·편백) 브랜딩</strong>으로 시장 반응을 먼저 검증하는 전략이 현실적입니다.
              </span>
            </div>
          </div>

          <div className="card">
            <div className="card-title">
              <GraduationCap size={18} />
              국가자격증 팩트체크 (민간·사단법인 제외)
            </div>
            <div className="alert alert-warn" style={{ marginBottom: 12 }}>
              <div>
                <strong>아로마테라피스트 / 조향사 자체는 국가자격증이 없습니다.</strong> 국내·해외(IFA, NAHA 등) 아로마·조향 자격증은 모두 민간(사단법인·협회) 자격입니다.
              </div>
            </div>
            <table className="clean-table">
              <thead>
                <tr>
                  <th>국가자격증</th>
                  <th>주관 / 성격</th>
                  <th>아로마 사업화 활용도</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>맞춤형화장품조제관리사</strong></td>
                  <td>식약처 주관 (국가전문자격)<br />대한상공회의소 시행 · 응시제한 없음</td>
                  <td><strong>가장 직결!</strong> 화장품법·품질·안전관리 체계 학습 + 맞춤형 아로마 롤온·오일·미스트 혼합·소분 판매업 필수 자격</td>
                </tr>
                <tr>
                  <td><strong>화학분석기사 / 화공기사</strong></td>
                  <td>한국산업인력공단 (국가기술자격)</td>
                  <td>GC-MS 성분 분석, 추출 공정 설계, 원료 품질시험(R&amp;D) 역량 증명</td>
                </tr>
                <tr>
                  <td><strong>유기농업기사 / 식물보호기사 / 종자기능사</strong></td>
                  <td>한국산업인력공단 (국가기술자격)</td>
                  <td>국산 허브·편백·유자·약쑥 등 원물 직접 재배 및 스마트팜·로컬 소싱</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
