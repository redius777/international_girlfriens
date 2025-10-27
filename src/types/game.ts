// キャラクター関連の型定義

export interface CharacterTraits {
  passion?: number;
  conscientiousness?: number;
  independence?: number;
  openness?: number;
  extraversion?: number;
  agreeableness?: number;
  neuroticism?: number;
  creativity?: number;
}

export interface CharacterPersonality {
  description: string;
  strengths: string[];
  weaknesses: string[];
}

export interface CharacterStats {
  affection: number;
  trust: number;
  jealousy: number;
  loyalty: number;
}

export interface Character {
  id: string;
  name: string;
  name_en: string;
  age: number;
  country: string;
  city: string;
  major: string;
  position: string;
  position_ja: string;
  personality: CharacterPersonality;
  traits: CharacterTraits;
  likes: string[];
  dislikes: string[];
  story_summary: string;
  initial_stats: CharacterStats;
}

// シナリオ関連の型定義

export type EmotionType = 'happy' | 'sad' | 'angry' | 'surprised' | 'neutral' | 'love' | 'worried';

export interface StatChange {
  affection?: number;
  trust?: number;
  jealousy?: number;
  loyalty?: number;
}

export interface Choice {
  id: string;
  text: string;
  stat_changes: Record<string, StatChange>; // character_id -> stat changes
  next_scene_id?: string;
  description?: string; // プレイヤー向けの説明（誠実な対応、冷淡な対応など）
}

export interface DialogueLine {
  speaker: 'narrator' | string; // 'narrator' or character_id
  text: string;
  emotion?: EmotionType;
}

export interface Scene {
  id: string;
  title: string;
  stage: number;
  character_id?: string; // どのキャラクターとのシーンか（nullの場合は共通シーン）
  location: string;
  dialogue: DialogueLine[];
  choices?: Choice[];
  next_scene_id?: string; // 選択肢がない場合の次のシーン
  stage_completion_check?: boolean; // このシーンでステージクリア判定を行うか
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  scenes: Scene[];
}

// ゲーム状態の型定義

export interface GameProgress {
  current_scene_id: string;
  current_stage: number;
  completed_scenes: string[];
  character_stats: Record<string, CharacterStats>; // character_id -> stats
  unlocked_endings: string[];
}

export interface SaveData {
  id: string;
  player_name: string;
  created_at: string;
  updated_at: string;
  progress: GameProgress;
}

// ゲーム設定

export interface GameSettings {
  text_speed: 'slow' | 'normal' | 'fast';
  auto_mode: boolean;
  skip_read_text: boolean;
  volume: {
    master: number;
    bgm: number;
    se: number;
    voice: number;
  };
}

// ステージ要件

export interface StageRequirement {
  stage: number;
  min_affection: number;
  min_trust: number;
  max_jealousy?: number;
  description: string;
}

export const STAGE_REQUIREMENTS: StageRequirement[] = [
  {
    stage: 1,
    min_affection: 60,
    min_trust: 50,
    description: 'ステージ1: 出会いと関係構築',
  },
  {
    stage: 2,
    min_affection: 75,
    min_trust: 65,
    description: 'ステージ2: メインストーリーの展開',
  },
  {
    stage: 3,
    min_affection: 80,
    min_trust: 75,
    max_jealousy: 50,
    description: 'ステージ3: ハーレムの発覚と受け入れ',
  },
  {
    stage: 4,
    min_affection: 70,
    min_trust: 70,
    description: 'ステージ4: 統合と日常生活',
  },
  {
    stage: 5,
    min_affection: 80,
    min_trust: 75,
    description: 'ステージ5: 最終エンディング - 結婚式',
  },
];

// エンディングの型

export type EndingType =
  | 'harem'
  | 'jin_individual'
  | 'yuki_individual'
  | 'isabella_individual'
  | 'aisha_individual'
  | 'lucia_individual'
  | 'bad';

export interface Ending {
  id: EndingType;
  title: string;
  description: string;
  unlocked: boolean;
}
