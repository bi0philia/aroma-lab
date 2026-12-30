import React, { useState } from 'react';
import {
  Beaker,
  BookOpen,
  Briefcase,
  FlaskConical,
  Leaf,
  Sprout,
} from 'lucide-react';
import { BlendingLab } from './components/BlendingLab';
import { BotanicalAtlas } from './components/BotanicalAtlas';
import { BusinessHub } from './components/BusinessHub';
import { CultivationMatrix } from './components/CultivationMatrix';
import { ExtractionLab } from './components/ExtractionLab';
import { BlendIngredient } from './types/aroma';

type TabId = 'extraction' | 'atlas' | 'cultivation' | 'blending' | 'business';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('extraction');
  const [blendIngredients, setBlendIngredients] = useState<BlendIngredient[]>([
    { oilId: 'bergamot', drops: 12 },
    { oilId: 'lavender', drops: 16 },
    { oilId: 'frankincense', drops: 6 },
  ]);

  const handleSendPairToBlender = (oilIdA: string, oilIdB: string) => {
    setBlendIngredients([
      { oilId: oilIdA, drops: 12 },
      { oilId: oilIdB, drops: 10 },
    ]);
    setActiveTab('blending');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="header-inner">
          <div className="brand-row">
            <div className="brand-title-group">
              <div className="brand-badge">
                <Leaf size={24} />
              </div>
              <div>
                <div className="brand-title">
                  Aroma Lab <span>천연 아로마 디지털 시뮬레이터 &amp; 연구소</span>
                </div>
                <div className="brand-sub">
                  식물 원물 추출 · 수율 · 향기 효능 · 궁합 블렌딩 · 사업화 원가까지 한 번에 실험하고 공부하는 오픈 연구실
                </div>
              </div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="주요 실험실 메뉴">
            <button
              type="button"
              className={`nav-tab ${activeTab === 'extraction' ? 'active' : ''}`}
              onClick={() => setActiveTab('extraction')}
            >
              <Beaker size={17} />
              추출·수율 시뮬레이터
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'atlas' ? 'active' : ''}`}
              onClick={() => setActiveTab('atlas')}
            >
              <BookOpen size={17} />
              식물·향기 효능 도감
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'cultivation' ? 'active' : ''}`}
              onClick={() => setActiveTab('cultivation')}
            >
              <Sprout size={17} />
              재배·고양이·타감 가이드
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'blending' ? 'active' : ''}`}
              onClick={() => setActiveTab('blending')}
            >
              <FlaskConical size={17} />
              블렌딩 &amp; 궁합 랩
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'business' ? 'active' : ''}`}
              onClick={() => setActiveTab('business')}
            >
              <Briefcase size={17} />
              사업화·공부 로드맵
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'extraction' && <ExtractionLab />}
        {activeTab === 'atlas' && (
          <BotanicalAtlas onSendPairToBlender={handleSendPairToBlender} />
        )}
        {activeTab === 'cultivation' && <CultivationMatrix />}
        {activeTab === 'blending' && (
          <BlendingLab
            ingredients={blendIngredients}
            setIngredients={setBlendIngredients}
          />
        )}
        {activeTab === 'business' && <BusinessHub />}
      </main>

      <footer className="app-footer">
        <strong>Aroma Lab</strong> · 천연 아로마 학습 및 사업화 기획용 디지털 시뮬레이터 (의료 행위 대체 목적이 아니며, 실제 피부·상업용 제조 시 최신 IFRA 기준 및 원료사 COA/MSDS를 반드시 확인하세요.)
      </footer>
    </div>
  );
};

export default App;
