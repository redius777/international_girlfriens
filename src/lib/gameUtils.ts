import type { Character, Scene, Scenario } from '@/types/game';

/**
 * キャラクターデータを読み込む
 */
export async function loadCharacters(): Promise<Character[]> {
  try {
    const response = await fetch('/data/characters.json');
    if (!response.ok) throw new Error('Failed to load characters');
    const data = await response.json();
    return data.characters;
  } catch (error) {
    console.error('Error loading characters:', error);
    return [];
  }
}

/**
 * シナリオデータを読み込む
 */
export async function loadScenario(stageId: string): Promise<Scenario | null> {
  try {
    const response = await fetch(`/data/scenarios_${stageId}.json`);
    if (!response.ok) throw new Error(`Failed to load scenario: ${stageId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error loading scenario:', error);
    return null;
  }
}

/**
 * シーンIDからシーンを取得
 */
export function findSceneById(scenario: Scenario, sceneId: string): Scene | null {
  return scenario.scenes.find(scene => scene.id === sceneId) || null;
}

/**
 * 感情タイプから絵文字を取得
 */
export function getEmotionEmoji(emotion?: string): string {
  const emotionMap: Record<string, string> = {
    happy: '😊',
    sad: '😢',
    angry: '😠',
    surprised: '😲',
    neutral: '😐',
    love: '😍',
    worried: '😟',
  };

  return emotion ? emotionMap[emotion] || '😐' : '😐';
}

/**
 * 好感度のレベルを取得
 */
export function getAffectionLevel(affection: number): {
  level: string;
  color: string;
  description: string;
} {
  if (affection >= 80) {
    return {
      level: 'とても良好',
      color: 'text-pink-500',
      description: '深い信頼関係が築けています',
    };
  } else if (affection >= 60) {
    return {
      level: '良好',
      color: 'text-blue-500',
      description: '良い関係が築けています',
    };
  } else if (affection >= 40) {
    return {
      level: '普通',
      color: 'text-yellow-500',
      description: '関係を深める余地があります',
    };
  } else if (affection >= 20) {
    return {
      level: '低い',
      color: 'text-orange-500',
      description: '関係改善が必要です',
    };
  } else {
    return {
      level: 'とても低い',
      color: 'text-red-500',
      description: '関係が危機的な状況です',
    };
  }
}

/**
 * プログレスバーの割合を計算
 */
export function calculateProgress(current: number, max: number = 100): number {
  return Math.max(0, Math.min(100, (current / max) * 100));
}

/**
 * キャラクターIDからキャラクター情報を取得
 */
export function getCharacterById(characters: Character[], characterId: string): Character | null {
  return characters.find(char => char.id === characterId) || null;
}

/**
 * キャラクターの色を取得（Tailwind CSSクラス用）
 */
export function getCharacterColor(characterId: string): string {
  const colorMap: Record<string, string> = {
    jin_kim: 'bg-pink-500',
    yuki_tanaka: 'bg-blue-300',
    isabella_santos: 'bg-yellow-400',
    aisha_patel: 'bg-purple-500',
    lucia_rossi: 'bg-pink-400',
  };

  return colorMap[characterId] || 'bg-gray-500';
}

/**
 * セーブデータをローカルストレージに保存
 */
export function saveToCookies(key: string, data: any): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }
}

/**
 * ローカルストレージからセーブデータを読み込む
 */
export function loadFromCookies(key: string): any {
  if (typeof window !== 'undefined') {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  }
  return null;
}

/**
 * テキスト表示速度を取得（ミリ秒）
 */
export function getTextSpeed(speed: 'slow' | 'normal' | 'fast'): number {
  const speedMap = {
    slow: 100,
    normal: 50,
    fast: 20,
  };

  return speedMap[speed];
}

/**
 * テキストを1文字ずつ表示するアニメーション
 */
export async function animateText(
  text: string,
  callback: (displayedText: string) => void,
  speed: number = 50
): Promise<void> {
  for (let i = 0; i <= text.length; i++) {
    callback(text.slice(0, i));
    await new Promise(resolve => setTimeout(resolve, speed));
  }
}
