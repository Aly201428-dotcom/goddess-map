// ============ ENUMS ============

export type EvolutionType =
  | 'demonization'    // 污名化
  | 'usurpation'      // 职能剥夺
  | 'degradation'     // 降格
  | 'oblivion';       // 遗忘

export type StatusColor = 'gold' | 'amber' | 'darkRed' | 'grey';

export type EvidenceLevel = 'high' | 'medium' | 'low';

export type FunctionDomain =
  | 'creation'        // 创世
  | 'fertility'       // 生育
  | 'weather'         // 风雨雷电
  | 'war'             // 战争
  | 'healing'         // 医药
  | 'agriculture'     // 农业
  | 'textile'         // 纺织
  | 'water'           // 水系
  | 'mountain'        // 山岳
  | 'fire'            // 火
  | 'sun_moon'        // 日月
  | 'underworld'      // 冥界
  | 'wisdom'          // 智慧
  | 'music'           // 音乐
  | 'protection';     // 守护

export type Dynasty =
  | 'prehistoric'
  | 'shang'
  | 'zhou'
  | 'qin_han'
  | 'three_kingdoms'
  | 'jin_north_south'
  | 'sui_tang'
  | 'song'
  | 'yuan'
  | 'ming'
  | 'qing'
  | 'modern';

// ============ CORE INTERFACES ============

export interface GeoCoordinate {
  lat: number;
  lng: number;
}

export interface Source {
  type: 'archaeological' | 'textual' | 'folk' | 'academic';
  title: string;
  author?: string;
  year?: number;
  description: string;
  url?: string;
}

export interface Story {
  title: string;
  summary: string;
  source: string;
  era: Dynasty;
}

export interface Goddess {
  id: string;
  name: string;
  nameRomanized: string;
  aliases: string[];
  ethnicity: string[];
  dynastyRange: [Dynasty, Dynasty?];

  primaryRegion: string;
  coordinates: GeoCoordinate;
  secondaryRegions?: GeoCoordinate[];

  originalDomain: {
    title: string;
    summary: string;
    description: string;
    functions: FunctionDomain[];
    scopeRating: number; // 1-10
  };

  evolution: {
    type: EvolutionType;
    narrative: string;
    timeOfChange: Dynasty;
    usurperName?: string;
    usurperCoordinates?: GeoCoordinate;
    evidenceLevel: EvidenceLevel;
    catalysts: string[];
  };

  vindication: {
    argument: string;
    archaeologicalEvidence: string[];
    folkRemnants: string[];
    contemporarySignificance: string;
    sources: Source[];
  };

  relatedGoddesses: string[];
  stories: Story[];

  contentStatus: 'draft' | 'reviewed' | 'published';
}

// ============ DERIVED VISUAL (computed at runtime) ============

export interface VisualEncoding {
  haloColor: StatusColor;
  haloSize: number;    // radius in SVG units
  nodeSize: number;
}

export function deriveVisualEncoding(goddess: Goddess): VisualEncoding {
  const { evolution, originalDomain } = goddess;
  const scope = originalDomain.scopeRating;

  let haloColor: StatusColor;
  switch (evolution.type) {
    case 'demonization':
    case 'usurpation':
      haloColor = evolution.evidenceLevel === 'high' ? 'darkRed' : 'amber';
      break;
    case 'degradation':
      haloColor = 'amber';
      break;
    case 'oblivion':
      haloColor = evolution.evidenceLevel === 'low' ? 'grey' : 'amber';
      break;
    default:
      haloColor = 'gold';
  }

  return {
    haloColor,
    haloSize: 20 + scope * 8,  // range: 28px to 100px
    nodeSize: 8 + scope * 1.5,
  };
}

// ============ FILTER STATE ============

export interface FilterState {
  ethnicity: string[];
  domains: FunctionDomain[];
  evolutionTypes: EvolutionType[];
  dynasties: Dynasty[];
  searchQuery: string;
}

// ============ TOUR ============

export interface TourStep {
  goddessId: string;
  narrative: string;
  focusArea: 'originalDomain' | 'evolution' | 'vindication';
  mapAction: 'panTo' | 'zoomTo' | 'drawFlowLine' | 'highlight';
}

export interface Tour {
  id: string;
  title: string;
  description: string;
  steps: TourStep[];
}

// ============ LABELS ============

export const EVOLUTION_LABELS: Record<EvolutionType, string> = {
  demonization: '污名化',
  usurpation: '职能剥夺',
  degradation: '降格',
  oblivion: '遗忘',
};

export const STATUS_COLORS: Record<StatusColor, string> = {
  gold: '#D4A843',
  amber: '#E8A838',
  darkRed: '#8B3A3A',
  grey: '#6B6B6B',
};

export const DOMAIN_LABELS: Record<FunctionDomain, string> = {
  creation: '创世',
  fertility: '生育',
  weather: '风雨雷电',
  war: '战争',
  healing: '医药',
  agriculture: '农业',
  textile: '纺织',
  water: '水系',
  mountain: '山岳',
  fire: '火',
  sun_moon: '日月',
  underworld: '冥界',
  wisdom: '智慧',
  music: '音乐',
  protection: '守护',
};

export const DYNASTY_LABELS: Record<Dynasty, string> = {
  prehistoric: '史前',
  shang: '商',
  zhou: '周',
  qin_han: '秦汉',
  three_kingdoms: '三国',
  jin_north_south: '晋南北朝',
  sui_tang: '隋唐',
  song: '宋',
  yuan: '元',
  ming: '明',
  qing: '清',
  modern: '近现代',
};
