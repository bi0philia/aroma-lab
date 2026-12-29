import { CORE_AROMA_OILS } from './oilsCore';
import { EXTENDED_AROMA_OILS } from './oilsExtended';
import { AromaOil } from '../types/aroma';

export const AROMA_OILS: AromaOil[] = [...CORE_AROMA_OILS, ...EXTENDED_AROMA_OILS];

export const SCENT_FAMILY_LABELS: Record<string, { label: string; color: string }> = {
  citrus: { label: '시트러스', color: '#d9822b' },
  floral: { label: '플로럴', color: '#b5537c' },
  herbal: { label: '허벌', color: '#3f7d58' },
  woody: { label: '우디', color: '#7a5230' },
  resinous: { label: '레진/수지', color: '#a86c2c' },
  minty: { label: '민트/청량', color: '#2a8f82' },
};

export const NOTE_LABELS: Record<string, { label: string; volatility: string; duration: string }> = {
  top: { label: '탑 노트 (Top)', volatility: '빠른 휘발', duration: '15분 ~ 1시간' },
  middle: { label: '미들 노트 (Middle)', volatility: '중간 휘발', duration: '1 ~ 4시간' },
  base: { label: '베이스 노트 (Base)', volatility: '느린 휘발', duration: '4 ~ 12시간+' },
};
