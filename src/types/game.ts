export type CandyColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple';

export type SpecialType = 'none' | 'striped-h' | 'striped-v' | 'wrapped' | 'color-bomb';

export interface Candy {
  id: string;
  color: CandyColor | 'rainbow';
  special: SpecialType;
  isNew?: boolean;
}

export interface TileCell {
  row: number;
  col: number;
  blocked: boolean;
  jelly: 0 | 1 | 2;
  frosting: 0 | 1 | 2;
  candy: Candy | null;
}

export type BoardGrid = TileCell[][];

export interface GridCoord {
  row: number;
  col: number;
}

export type ObjectiveType = 'score' | 'jelly' | 'collect' | 'frosting';

export interface CandyOrderTarget {
  color: CandyColor;
  target: number;
}

export interface LevelConfig {
  id: number;
  name: string;
  subtitle: string;
  moves: number;
  colors: CandyColor[];
  objectiveType: ObjectiveType;
  targetScore: number;
  starThresholds: [number, number, number];
  orders?: CandyOrderTarget[];
  /**
   * 8x8 layout map:
   * '.' = normal cell
   * 'X' = void cutout (blocked)
   * 'J' = single jelly
   * 'D' = double jelly
   * 'F' = single frosting
   * 'I' = double frosting (thick icing)
   */
  layout: string[];
  isEndless?: boolean;
}

export type BoosterType = 'hammer' | 'free-swap' | 'shuffle';

export type GameState =
  | 'TITLE_MENU'
  | 'LEVEL_MAP'
  | 'PLAYING'
  | 'PAUSED'
  | 'LEVEL_COMPLETE'
  | 'GAME_OVER';

export interface BeamEffect {
  id: string;
  orientation: 'h' | 'v';
  index: number;
  color: CandyColor | 'rainbow';
}

export interface ShockwaveEffect {
  id: string;
  row: number;
  col: number;
  color: CandyColor | 'rainbow';
  large?: boolean;
}

export interface FloatingScore {
  id: string;
  row: number;
  col: number;
  text: string;
  accent?: boolean;
}

export interface PraiseBanner {
  id: string;
  text: string;
  subtext?: string;
}

export interface LevelRecord {
  stars: number;
  bestScore: number;
  completed: boolean;
}

export interface SavedProgress {
  unlockedLevel: number;
  levels: Record<number, LevelRecord>;
  endlessBestScore: number;
  boosters: Record<BoosterType, number>;
  muted: boolean;
}

export const CANDY_META: Record<
  CandyColor,
  { label: string; hex: string; light: string; dark: string; shape: string }
> = {
  red: {
    label: 'Ruby Drop',
    hex: '#E11D48',
    light: '#FB7185',
    dark: '#9F1239',
    shape: 'Heart Cushion',
  },
  orange: {
    label: 'Tangerine Gem',
    hex: '#F97316',
    light: '#FDBA74',
    dark: '#C2410C',
    shape: 'Oval Lozenge',
  },
  yellow: {
    label: 'Lemon Star',
    hex: '#EAB308',
    light: '#FEF08A',
    dark: '#A16207',
    shape: 'Sugar Star',
  },
  green: {
    label: 'Mint Square',
    hex: '#10B981',
    light: '#6EE7B7',
    dark: '#047857',
    shape: 'Mint Cushion',
  },
  blue: {
    label: 'Sapphire Swirl',
    hex: '#2563EB',
    light: '#93C5FD',
    dark: '#1D4ED8',
    shape: 'Teardrop Gem',
  },
  purple: {
    label: 'Amethyst Bonbon',
    hex: '#9333EA',
    light: '#D8B4FE',
    dark: '#6B21A8',
    shape: 'Faceted Diamond',
  },
};

export const BOARD_SIZE = 8;
