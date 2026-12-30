export type GrowingZone = 'open_field' | 'greenhouse' | 'heated_greenhouse';

export type CatSafetyLevel = 'caution_hydrosol_only' | 'avoid_moderate' | 'high_risk_toxic';

export type AllelopathyType = 'strong_inhibitor' | 'mild_or_invasive' | 'companion_friendly';

export interface PlantEcologyInfo {
  growingZone: GrowingZone;
  hardinessTemp: string;
  koreanCentralGuide: string;
  soilAndSun: string;
  catSafety: {
    level: CatSafetyLevel;
    summary: string;
    detail: string;
  };
  allelopathy: {
    type: AllelopathyType;
    compounds: string;
    guidance: string;
    goodNeighbors: string[];
    avoidNeighbors: string[];
  };
}

export const GROWING_ZONE_LABELS: Record<
  GrowingZone,
  { label: string; short: string; badgeClass: string }
> = {
  open_field: {
    label: '중부 노지 월동 가능',
    short: '노지 가능',
    badgeClass: 'badge-safe',
  },
  greenhouse: {
    label: '중부 무가온/보온 온실 권장',
    short: '온실 권장',
    badgeClass: 'badge-top',
  },
  heated_greenhouse: {
    label: '가온 온실 전용 (열대·아열대)',
    short: '가온 온실',
    badgeClass: 'badge-danger',
  },
};

export const CAT_SAFETY_LABELS: Record<
  CatSafetyLevel,
  { label: string; short: string; badgeClass: string }
> = {
  caution_hydrosol_only: {
    label: '상대적 저위험 (환기·하이드로졸 위주)',
    short: '상대적 주의',
    badgeClass: 'badge-safe',
  },
  avoid_moderate: {
    label: '고양이 공간 회피 권장',
    short: '회피 권장',
    badgeClass: 'badge-top',
  },
  high_risk_toxic: {
    label: '고양이 고위험 (격리 필수)',
    short: '고양이 주의!',
    badgeClass: 'badge-danger',
  },
};

export const ALLELOPATHY_LABELS: Record<
  AllelopathyType,
  { label: string; short: string; badgeClass: string }
> = {
  strong_inhibitor: {
    label: '강한 타감작용 (격리 식재 필수)',
    short: '강한 타감',
    badgeClass: 'badge-danger',
  },
  mild_or_invasive: {
    label: '약한 타감 / 뿌리 번식 주의',
    short: '경쟁/번식 주의',
    badgeClass: 'badge-top',
  },
  companion_friendly: {
    label: '동반재배 우호적',
    short: '동반 우호',
    badgeClass: 'badge-safe',
  },
};

export const PLANT_ECOLOGY: Record<string, PlantEcologyInfo> = {
  lavender: {
    growingZone: 'greenhouse',
    hardinessTemp: '약 -10°C ~ -15°C (단, 한국 장마·겨울 과습에 취약)',
    koreanCentralGuide:
      '잉글리시 라벤더는 추위보다 여름 장마철 과습·겨울 동해에 약해, 중부 지방에서는 배수가 완벽한 온실이나 비가림 하우스 재배가 훨씬 안정적입니다.',
    soilAndSun: '양지(하루 6시간+) · 알칼리성~중성 · 마사토 섞은 극배수 토양',
    catSafety: {
      level: 'avoid_moderate',
      summary: '에센셜 오일 고농도 발향 회피 (리날룰 대사 부담)',
      detail:
        '고양이는 간의 UGT1A6 효소가 부족해 라벤더 정유의 리날룰을 분해하기 어렵습니다. 고양이가 출입하지 않는 작업실에서만 사용하고, 식물 자체도 씹지 못하게 하세요.',
    },
    allelopathy: {
      type: 'mild_or_invasive',
      compounds: '리날룰, 캠퍼, 1,8-시네올',
      guidance:
        '건조·알칼리 토양을 좋아해 습한 토양을 좋아하는 허브(민트·바질)와 구역을 분리해야 합니다. 발아 직후 어린 채소 옆은 피하세요.',
      goodNeighbors: ['로즈마리', '타임', '세이지', '장미'],
      avoidNeighbors: ['페퍼민트(습도 충돌)', '수분 많은 엽채류'],
    },
  },
  bergamot: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 0°C ~ -2°C (영하권 동사)',
    koreanCentralGuide:
      '감귤류 중에서도 추위에 민감해 중부 지방 노지는 불가능하며, 겨울철 5°C 이상 유지되는 온실 화분 재배가 필요합니다.',
    soilAndSun: '강한 햇빛 · 약산성 배수 양호 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (리모넨·푸로쿠마린)',
      detail:
        '모든 감귤류(시트러스) 오일은 고양이에게 간독성·신경 자극 위험이 높습니다. 고양이 생활 공간에서는 절대 발향하지 마세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '과피 리모넨 (낙과·낙엽 과다 적치 시만 억제)',
      guidance:
        '화분·온실 재배 시 다른 온실 허브와 무난하게 어울립니다. 떨어진 껍질을 화분 흙에 그대로 많이 묻지 마세요.',
      goodNeighbors: ['로즈마리', '라벤더', '메리골드'],
      avoidNeighbors: ['호두나무류'],
    },
  },
  sweet_orange: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 -2°C (결실·생육은 5°C+ 필요)',
    koreanCentralGuide:
      '중부 지방에서는 가온 온실 대형 화분에서만 재배 가능합니다. 원료 목적이라면 국내 감귤/유자 부산물 소싱이 현실적입니다.',
    soilAndSun: '양지 · 약산성 비옥·배수 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (d-리모넨 90%+)',
      detail:
        '고양이가 본능적으로 싫어하며 d-리모넨이 간 대사에 부담을 줍니다. 고양이와 분리된 작업실에서만 다루세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: 'd-리모넨 (낙엽 소량은 무해)',
      guidance: '온실 내 큰 화분으로 독립 관리하면 타감 문제가 거의 없습니다.',
      goodNeighbors: ['제라늄', '라벤더'],
      avoidNeighbors: ['민트(화분 합식 시 뿌리 침범)'],
    },
  },
  rosemary: {
    growingZone: 'greenhouse',
    hardinessTemp: '약 -5°C ~ -8°C (중부 노지 월동 불가)',
    koreanCentralGuide:
      '중부 겨울(-15°C)에는 노지에서 동사합니다. **온실 재배의 핵심 에이스 식물**로, 무가온 이중 비닐/PC 온실에서도 사계절 잘 자랍니다.',
    soilAndSun: '강한 양지 · 건조気味 · 배수 최우선',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '식물 자체는 비독성(ASPCA) / 단, 정유 고농도 발향 주의',
      detail:
        '로즈마리 식물(생잎) 자체는 고양이에게 안전한 허브로 분류되지만, 농축된 에센셜 오일(1,8-시네올·캠퍼)은 고농도 흡입을 피하고 환기해야 합니다.',
    },
    allelopathy: {
      type: 'strong_inhibitor',
      compounds: '1,8-시네올, 캠퍼, 로즈마린산',
      guidance:
        '잎에서 휘발되는 테르펜과 낙엽 성분이 주변 어린 모종의 발아를 억제할 수 있습니다. 온실 내 지중해성 건조 허브 구역(라벤더·세이지·타임)으로 묶어 심으세요.',
      goodNeighbors: ['라벤더', '클라리 세이지', '타임'],
      avoidNeighbors: ['바질', '어린 채소 파종상', '민트'],
    },
  },
  peppermint: {
    growingZone: 'open_field',
    hardinessTemp: '-20°C 이하 거뜬히 노지 월동',
    koreanCentralGuide:
      '한국 중부 노지에서 가장 잘 자라는 다년생 허브! 겨울에 지상부는 마르지만 봄에 뿌리에서 폭발적으로 다시 올라옵니다.',
    soilAndSun: '양지~반양지 · 습윤하고 비옥한 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (멘톨·살리실산 계열 자극)',
      detail:
        '페퍼민트 정유와 생잎 모두 고양이에게 구토·호흡기/간 자극 위험이 있습니다. 고양이 접근 구역과 철저히 분리하세요.',
    },
    allelopathy: {
      type: 'mild_or_invasive',
      compounds: '멘톨·멘톤 + 극강의 지하경(뿌리) 침략성',
      guidance:
        '타감물질보다 **뿌리(런너) 번식력**이 무서워 노지에 그냥 심으면 밭 전체를 점령합니다! 반드시 **땅속 30cm 이상 방근 시트/대형 화분·독립 베드**에 격리 식재하세요.',
      goodNeighbors: ['독립 베드 단독 식재 권장'],
      avoidNeighbors: ['라벤더', '로즈마리', '캐모마일(뿌리 침범으로 고사)'],
    },
  },
  tea_tree: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 -2°C ~ 0°C',
    koreanCentralGuide:
      '호주 아열대 수목이라 중부 노지는 불가능하며, 영상 온도가 유지되는 온실 화분 재배가 필요합니다.',
    soilAndSun: '양지 · 약산성 · 수분 유지되는 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 극고위험 (소량 피부 접촉·섭취도 중독 사례)',
      detail:
        '티트리 오일은 고양이 중독 사고가 가장 많이 보고된 오일 중 하나입니다. 고양이와 100% 분리된 공간에서 취급하고 손 세척을 철저히 하세요.',
    },
    allelopathy: {
      type: 'strong_inhibitor',
      compounds: '테르피넨-4-올, 1,8-시네올',
      guidance: '낙엽에 강한 항균·타감 성분이 있어 화분 단독 관리가 안전합니다.',
      goodNeighbors: ['단독 화분 재배'],
      avoidNeighbors: ['어린 허브 묘목'],
    },
  },
  eucalyptus: {
    growingZone: 'greenhouse',
    hardinessTemp: '품종별 -5°C ~ -10°C (중부 노지 월동 어려움)',
    koreanCentralGuide:
      '성장이 매우 빠르지만 중부 한파에는 동사합니다. 온실 대형 화분에서 전정(가지치기)하며 키우면 사계절 잎 수확과 플라워 소재로 훌륭합니다.',
    soilAndSun: '강한 햇빛 · 배수 양호 · 물 요구량 높음',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (1,8-시네올 70~85%)',
      detail:
        '유칼립투스 잎과 오일 모두 고양이에게 침 흘림·구토·무기력 독성이 있습니다. 고양이 출입 금지 구역에서만 관리하세요.',
    },
    allelopathy: {
      type: 'strong_inhibitor',
      compounds: '1,8-시네올, α-피넨, 페놀산',
      guidance:
        '**대표적인 강한 타감작용 식물!** 잎에서 빗물에 씻겨 내려오는 성분이 주변 식물 발아를 강하게 억제합니다. 반드시 독립 화분에 키우고 낙엽은 다른 화단에 섞지 마세요.',
      goodNeighbors: ['독립 대형 화분'],
      avoidNeighbors: ['대부분의 채소·허브·꽃밭'],
    },
  },
  rose_otto: {
    growingZone: 'open_field',
    hardinessTemp: '-20°C 내외 노지 월동 가능',
    koreanCentralGuide:
      '다마스크 장미는 내한성이 강해 중부 노지 월동이 가능합니다. 단, 오일 10mL를 얻으려면 수백 그루가 필요하므로 소규모 생추어리에서는 **로즈 하이드로졸·천연 안료** 목적의 소량 식재가 현실적입니다.',
    soilAndSun: '양지(통풍 필수) · 유기질 풍부한 배수 토양',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '장미 식물 자체는 고양이 안전(ASPCA) / 하이드로졸 저위험',
      detail:
        '진짜 장미 꽃잎(가시 제외)은 고양이에게 비독성입니다. 고농축 정유보다 순한 로즈 하이드로졸이 훨씬 안전합니다.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '특이 타감작용 없음',
      guidance: '라벤더·제라늄·메리골드와 함께 심으면 진딧물 등 해충 기피 동반 시너지가 납니다.',
      goodNeighbors: ['라벤더', '메리골드', '제라늄', '캐모마일'],
      avoidNeighbors: ['유칼립투스', '쑥(근접 밀식)'],
    },
  },
  ylang_ylang: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 10°C 이상 (완전 열대 수목)',
    koreanCentralGuide:
      '한국에서는 식물원급 가온 온실이 아니면 재배·개화가 어렵습니다. 수입 에센셜 오일 원료로 공부·블렌딩하는 것을 추천합니다.',
    soilAndSun: '고온다습 · 양지',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (호흡기·신경 자극)',
      detail: '강한 에스테르·테르펜 성분으로 고양이에게 독성 보고가 있어 격리 사용 필수입니다.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '특이 타감작용 보고 적음',
      guidance: '국내 재배 대상보다는 원료 소싱 품목입니다.',
      goodNeighbors: ['열대 관엽류'],
      avoidNeighbors: ['-'],
    },
  },
  frankincense: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 10°C 이상 (건조 사막 수목)',
    koreanCentralGuide:
      '오만·소말리아 사막 수목이라 국내 수지 채취 재배는 어렵습니다. 원료(수지 덩어리)를 구입해 직접 소형 증류기로 추출 실습하는 재미가 큽니다!',
    soilAndSun: '극건조 · 강한 직사광선',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '상대적 저위험 (단, 정유 α-피넨 고농도·밀폐 발향은 주의)',
      detail:
        '보스웰리아 수지 하이드로졸이나 잘 환기된 원거리 저농도는 비교적 순한 편이나, 고농축 오일을 고양이 피부나 밀폐 공간에 직접 쓰지는 마세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '수지 테르펜 (국내 노지 재배 비해당)',
      guidance: '수지 원물을 구입해 증류·인센스·천연 바니시 재료로 활용하기 좋습니다.',
      goodNeighbors: ['-'],
      avoidNeighbors: ['-'],
    },
  },
  cedarwood: {
    growingZone: 'greenhouse',
    hardinessTemp: '약 -12°C ~ -15°C (중부 내륙 한파 시幼목 주의)',
    koreanCentralGuide:
      '대형 교목(30m+)이라 소규모 토지에 심재 수확용으로 키우긴 어렵고, 국산 대체재로 **측백나무·편백·적송**을 심어 방풍림 겸 원료로 쓰는 것이 훨씬 좋습니다.',
    soilAndSun: '양지 · 배수 좋은 사질양토',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '아틀라스 시더우드는 페놀류 적어 비교적 순함 (환기 필수)',
      detail:
        '일반 소나무/침엽수(α-피넨 위주)와 달리 세스퀴테르펜 위주라 비교적 순하지만, 고양이와 같은 밀폐 공간에서의 고농도 디퓨징은 피하세요.',
    },
    allelopathy: {
      type: 'strong_inhibitor',
      compounds: '침엽수 수지·낙엽 산성화',
      guidance: '침엽수 아래 토양을 산성화하므로 허브 화단과 거리를 두고 경계 방풍림으로 배치합니다.',
      goodNeighbors: ['편백', '소나무(방풍림 구역)'],
      avoidNeighbors: ['알칼리 선호 허브(라벤더)'],
    },
  },
  hinoki: {
    growingZone: 'greenhouse',
    hardinessTemp: '약 -10°C ~ -12°C (중부 북부는 겨울 북서풍 동해 주의)',
    koreanCentralGuide:
      '남부(장흥·제주)가 주산지이지만, 중부 지방에서도 바람이 덜 타는 양지나 남쪽 경계·측백나무와 혼식하면 생육 가능합니다(강추위 지역은 **측백나무·적송**이 더 안전).',
    soilAndSun: '양지~반양지 · 습윤·배수 균형 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 주의 (α-피넨 등 침엽수 피톤치드)',
      detail:
        '피톤치드(α-피넨)는 사람에겐 훌륭하지만 고양이 간에 부담이 됩니다. 고양이 생활 공간에서 편백 오일·고농도 편백수 분사는 피하세요.',
    },
    allelopathy: {
      type: 'strong_inhibitor',
      compounds: 'α-피넨, 히노키티올, 피톤치드',
      guidance:
        '주변 잡초와 병원균을 억제하는 타감 효과가 있습니다. 토지 북서쪽 경계에 **방풍림 겸 경계목**으로 배치하면 허브 밭과 자연스럽게 격리됩니다.',
      goodNeighbors: ['적송', '측백나무(경계 방풍림)'],
      avoidNeighbors: ['허브·꽃밭 바로 인접 식재'],
    },
  },
  yuzu: {
    growingZone: 'greenhouse',
    hardinessTemp: '약 -7°C ~ -9°C (감귤류 중 내한성 최강이나 중부 노지는 한계)',
    koreanCentralGuide:
      '감귤류 중 가장 추위에 강해 남해안 노지에서 자랍니다. 중부 지방에서는 무가온 보온 온실에 심으면 겨울을 나며 수확할 수 있습니다.',
    soilAndSun: '양지 · 배수 양호 약산성 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (감귤류 d-리모넨)',
      detail: '시트러스 정유는 고양이에게 독성이 있으므로 분리된 작업실에서만 사용하세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '특이 토양 타감 적음',
      guidance: '온실 남측 가장 햇빛이 좋은 구석에 대형 화분 또는 지중 식재하면 좋습니다.',
      goodNeighbors: ['로즈마리', '라벤더'],
      avoidNeighbors: ['유칼립투스'],
    },
  },
  sandalwood: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 10°C 이상 + 숙주식물 필요한 반기생 수목',
    koreanCentralGuide:
      '숙주 나무 뿌리에 기생하며 15~30년 자라야 해 국내 재배는 불가능합니다. 지속가능 재배(호주산) 인증 오일을 소량 소싱해 베이스로 활용하세요.',
    soilAndSun: '열대·건조 양지',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '상대적 저위험 (세스퀴테르펜 위주, 환기·저농도 유지)',
      detail: '산탈롤은 페놀·케톤이 없어 비교적 순하지만, 고양이에게 직접 도포나 밀폐 발향은 금물입니다.',
    },
    allelopathy: {
      type: 'mild_or_invasive',
      compounds: '반기생 식물 (숙주 뿌리에서 양분 흡수)',
      guidance: '국내 재배 비해당 (원료 소싱 품목).',
      goodNeighbors: ['-'],
      avoidNeighbors: ['-'],
    },
  },
  jeju_mandarin: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '약 -5°C (중부 지방은 온실 필수)',
    koreanCentralGuide:
      '중부에서는 겨울철 영하로 떨어지지 않는 온실 화분에서 관상·소량 수확 가능합니다. 대량 원물은 제주 감귤박 업사이클링 소싱이 유리합니다.',
    soilAndSun: '양지 · 약산성 배수 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (d-리모넨 85%+)',
      detail: '감귤류 정유는 고양이에게 독성 주의가 필요합니다.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '특이 타감작용 적음',
      guidance: '온실 내 화분 재배 시 다른 허브와 잘 어울립니다.',
      goodNeighbors: ['라벤더', '메리골드'],
      avoidNeighbors: ['유칼립투스'],
    },
  },
  red_pine: {
    growingZone: 'open_field',
    hardinessTemp: '-25°C 이하 완벽한 중부 노지 월동',
    koreanCentralGuide:
      '한국 중부 토지에 가장 완벽히 적응한 토종 수목! 토지 북서쪽 **방풍림**으로 심으면 겨울 찬바람을 막아 온실 난방비도 줄이고 솔잎 추출·섬유질 재료도 얻습니다.',
    soilAndSun: '양지 · 척박하고 배수 잘 되는 산성 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (α-피넨·송진 페놀류)',
      detail: '소나무 오일과 솔잎은 고양이에게 간독성·위장 자극 위험이 높습니다.',
    },
    allelopathy: {
      type: 'strong_inhibitor',
      compounds: 'α-피넨, 갈로탄닌, 낙엽 산성화',
      guidance:
        '**강한 타감작용!** 떨어진 솔잎이 바닥을 덮으면 다른 식물이 거의 자라지 못합니다. 토지 외곽 방풍림으로 분리하고, 솔잎은 모아 추출·수제종이 섬유질로 쓰세요.',
      goodNeighbors: ['편백', '측백나무(외곽 방풍림)'],
      avoidNeighbors: ['노지 허브밭', '꽃밭(직접 인접 금지)'],
    },
  },
  mugwort: {
    growingZone: 'open_field',
    hardinessTemp: '-25°C 이하 최강의 중부 노지 월동',
    koreanCentralGuide:
      '한국 중부 노지에서 가장 키우기 쉽고 생명력이 강한 토종 식물! 추출 후 남은 찌꺼기는 **천연 올리브그린 안료·한지 섬유질·점토** 재료로 최고입니다.',
    soilAndSun: '양지 · 토양 안 가림 (배수만 되면 폭풍 성장)',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (투존·1,8-시네올·캠퍼)',
      detail: '쑥 정유는 케톤류(투존/캠퍼) 위험이 있어 고양이 접근 공간에서 절대 사용 금지입니다.',
    },
    allelopathy: {
      type: 'strong_inhibitor',
      compounds: '아르테미시닌, 1,8-시네올, 페놀산 + 강한 지하경',
      guidance:
        '**매우 강한 타감작용 + 뿌리 번식력!** 쑥 밭은 반드시 다른 허브·꽃밭과 **경계판(깊이 30cm)이나 통로로 확실히 격리된 독립 구역**에 배치하세요.',
      goodNeighbors: ['독립 구역 단독 재배'],
      avoidNeighbors: ['배초향', '국화', '메리골드', '대부분의 허브'],
    },
  },
  lemon: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 0°C (영하 동사)',
    koreanCentralGuide:
      '중부에서는 가온 온실 화분 재배가 필요합니다. 겨울 최저 5°C 이상을 유지하면 열매 수확과 잎 차로도 즐길 수 있습니다.',
    soilAndSun: '강한 햇빛 · 약산성 배수 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (d-리모넨·시트랄)',
      detail: '레몬 오일 및 껍질은 고양이에게 독성이 있습니다.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '특이 토양 타감 적음',
      guidance: '온실 화분 재배 시 무난합니다.',
      goodNeighbors: ['로즈마리', '제라늄'],
      avoidNeighbors: ['유칼립투스'],
    },
  },
  grapefruit: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 0°C ~ 2°C',
    koreanCentralGuide: '중부 지방은 가온 온실 대형 화분에서만 재배 가능합니다.',
    soilAndSun: '강한 햇빛 · 따뜻하고 배수 좋은 토양',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 고위험 (d-리모넨 90%+)',
      detail: '감귤류 정유는 고양이 생활 공간에서 사용을 피하세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '특이 타감작용 적음',
      guidance: '온실 화분 단독 관리 권장.',
      goodNeighbors: ['온실 감귤류 구역'],
      avoidNeighbors: ['-'],
    },
  },
  chamomile: {
    growingZone: 'open_field',
    hardinessTemp: '-15°C ~ -20°C 노지 월동 가능',
    koreanCentralGuide:
      '로만 캐모마일은 중부 노지에서 월동이 가능하며, 봄~초여름 하얀 꽃이 지피식물처럼 예쁘게 핍니다(여름 고온다습 시 배수 주의).',
    soilAndSun: '양지 · 배수 양호한 중성 토양',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '하이드로졸은 상대적 순함 / 생식물 과다 섭취는 구토 주의',
      detail:
        '로만 캐모마일 하이드로졸은 고양이 친화적 대안으로 자주 언급되지만, 생식물을 다량 씹으면 위장 자극(ASPCA 주의)이 있으므로 꽃밭 접근만 조절하세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '"식물의 의사(Plant Doctor)" — 동반재배 최고봉',
      guidance:
        '주변 허브의 향을 더 진하게 만들고 토양 미생물을 돕는 최고의 동반식물입니다! 노지 꽃·허브 구역 가장자리에 심어보세요.',
      goodNeighbors: ['라벤더', '배초향', '장미', '메리골드', '로즈마리'],
      avoidNeighbors: ['박하(뿌리 침범)'],
    },
  },
  geranium: {
    growingZone: 'greenhouse',
    hardinessTemp: '최저 0°C ~ 2°C (서리 맞으면 동사)',
    koreanCentralGuide:
      '봄~가을에는 노지·화단에서 폭풍 성장하지만 겨울엔 반드시 **온실로 들여 월동**시켜야 합니다. 삽목(꺾꽂이)이 매우 쉬워 번식이 즐겁습니다.',
    soilAndSun: '양지 · 배수 좋은 토양 · 과습 금지',
    catSafety: {
      level: 'high_risk_toxic',
      summary: '고양이 주의 (제라니올·리날룰 — 식물 자체도 ASPCA 독성)',
      detail: '제라늄 잎과 오일 모두 고양이에게 구토·피부염 유발 가능성이 있어 고양이와 격리하세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '해충 기피 향기 (동반식물로 우수)',
      guidance: '진딧물·모기 등 해충을 쫓아 온실 내 다른 허브들을 지켜주는 훌륭한 동반식물입니다.',
      goodNeighbors: ['로즈마리', '라벤더', '장미', '레몬그라스'],
      avoidNeighbors: ['과습한 민트 구역'],
    },
  },
  clary_sage: {
    growingZone: 'open_field',
    hardinessTemp: '-15°C 내외 노지 월동 가능 (두해살이)',
    koreanCentralGuide:
      '중부 노지에서 월동이 가능하며 1년 차에 잎을 키우고 2년 차 초여름에 거대한 꽃대를 올립니다. 온실과 노지 양쪽 모두 시도해 볼 만합니다.',
    soilAndSun: '양지 · 건조하고 배수 잘 되는 토양',
    catSafety: {
      level: 'avoid_moderate',
      summary: '정유 고농도 회피 권장 (리날릴 아세테이트·리날룰)',
      detail: '식물 자체의 급성 독성은 낮으나 정유는 고양이 생활 공간에서 발향을 피하세요.',
    },
    allelopathy: {
      type: 'mild_or_invasive',
      compounds: '약한 테르펜 억제 (로즈마리보다 약함)',
      guidance: '건조 허브 구역에 배치하면 잘 자라며, 덩치가 커서 간격을 60cm 이상 띄워 심어야 합니다.',
      goodNeighbors: ['로즈마리', '라벤더', '타임'],
      avoidNeighbors: ['오이 등 습한 작물'],
    },
  },
  jasmine: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 5°C (중부 노지 불가)',
    koreanCentralGuide:
      '온실 내 지지대(트렐리스)를 세워 덩굴로 키우면 봄~가을 밤마다 온실에 환상적인 향기가 가득합니다.',
    soilAndSun: '양지~반양지 · 비옥하고 배수 좋은 토양',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '트루 자스민(Jasminum) 식물 자체는 비독성(ASPCA) / 앱솔루트는 주의',
      detail:
        '진짜 자스민 식물은 고양이에게 안전하지만(단, 가짜 자스민/캐롤라이나 자스민은 맹독!), 농축 앱솔루트 오일은 용매 추출물이라 고양이 공간 사용을 피하세요.',
    },
    allelopathy: {
      type: 'companion_friendly',
      compounds: '특이 타감작용 없음',
      guidance: '온실 벽면 지지대를 타고 올라가게 배치하면 바닥 면적을 아낄 수 있습니다.',
      goodNeighbors: ['제라늄', '로즈마리'],
      avoidNeighbors: ['유칼립투스'],
    },
  },
  vetiver: {
    growingZone: 'heated_greenhouse',
    hardinessTemp: '최저 0°C ~ -5°C (중부 겨울 뿌리 동해 위험)',
    koreanCentralGuide:
      '뿌리가 2~3m까지 내려가는 열대 벼과 풀이라 중부 노지 월동은 어렵고, 온실 대형 깊숙한 화분이나 특수 베드에서 소량 시험 재배할 수 있습니다.',
    soilAndSun: '강한 햇빛 · 배수·수분 균형',
    catSafety: {
      level: 'caution_hydrosol_only',
      summary: '상대적 저위험 (세스퀴테르펜 위주, 환기·저농도 유지)',
      detail: '고양이에게 비교적 덜 자극적인 베이스 오일로 꼽히나, 밀폐 공간 고농도 디퓨징은 피하세요.',
    },
    allelopathy: {
      type: 'mild_or_invasive',
      compounds: '깊고 촘촘한 뿌리 경쟁 (씨앗 번식은 거의 안 함)',
      guidance: '다른 식물 뿌리 공간을 잠식할 수 있어 독립 깊은 화분이나 경계 구역에 심습니다.',
      goodNeighbors: ['독립 대형 화분'],
      avoidNeighbors: ['얕은 뿌리 허브와 근접 식재'],
    },
  },
};
