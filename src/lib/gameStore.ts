import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Character,
  CharacterStats,
  Scene,
  Choice,
  GameProgress,
  GameSettings,
  SaveData,
} from '@/types/game';

interface GameState {
  // ゲーム基本情報
  playerName: string;
  isGameStarted: boolean;

  // キャラクター情報
  characters: Character[];
  characterStats: Record<string, CharacterStats>;

  // シナリオ進行
  currentScene: Scene | null;
  sceneHistory: string[];

  // ゲーム進行
  progress: GameProgress;

  // 設定
  settings: GameSettings;

  // アクション
  setPlayerName: (name: string) => void;
  startGame: () => void;
  loadCharacters: (characters: Character[]) => void;
  setCurrentScene: (scene: Scene) => void;
  makeChoice: (choice: Choice) => void;
  updateCharacterStats: (characterId: string, stats: Partial<CharacterStats>) => void;
  checkStageCompletion: () => { canProgress: boolean; message: string };
  saveGame: () => SaveData;
  loadGame: (saveData: SaveData) => void;
  resetGame: () => void;
}

const initialSettings: GameSettings = {
  text_speed: 'normal',
  auto_mode: false,
  skip_read_text: false,
  volume: {
    master: 100,
    bgm: 80,
    se: 80,
    voice: 80,
  },
};

const initialProgress: GameProgress = {
  current_scene_id: 'intro',
  current_stage: 1,
  completed_scenes: [],
  character_stats: {},
  unlocked_endings: [],
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      playerName: '',
      isGameStarted: false,
      characters: [],
      characterStats: {},
      currentScene: null,
      sceneHistory: [],
      progress: initialProgress,
      settings: initialSettings,

      setPlayerName: (name) => set({ playerName: name }),

      startGame: () => {
        const { characters } = get();
        const initialStats: Record<string, CharacterStats> = {};

        characters.forEach((char) => {
          initialStats[char.id] = { ...char.initial_stats };
        });

        set({
          isGameStarted: true,
          characterStats: initialStats,
          progress: {
            ...initialProgress,
            character_stats: initialStats,
          },
        });
      },

      loadCharacters: (characters) => set({ characters }),

      setCurrentScene: (scene) => {
        const { sceneHistory, progress } = get();
        const newHistory = [...sceneHistory, scene.id];
        const newCompleted = [...progress.completed_scenes];

        if (!newCompleted.includes(scene.id)) {
          newCompleted.push(scene.id);
        }

        set({
          currentScene: scene,
          sceneHistory: newHistory,
          progress: {
            ...progress,
            current_scene_id: scene.id,
            completed_scenes: newCompleted,
          },
        });
      },

      makeChoice: (choice) => {
        const { characterStats, progress } = get();
        const newStats = { ...characterStats };

        // 選択肢による好感度変化を適用
        Object.entries(choice.stat_changes).forEach(([charId, changes]) => {
          if (newStats[charId]) {
            newStats[charId] = {
              affection: Math.max(0, Math.min(100, newStats[charId].affection + (changes.affection || 0))),
              trust: Math.max(0, Math.min(100, newStats[charId].trust + (changes.trust || 0))),
              jealousy: Math.max(0, Math.min(100, newStats[charId].jealousy + (changes.jealousy || 0))),
              loyalty: Math.max(0, Math.min(100, newStats[charId].loyalty + (changes.loyalty || 0))),
            };
          }
        });

        set({
          characterStats: newStats,
          progress: {
            ...progress,
            character_stats: newStats,
          },
        });
      },

      updateCharacterStats: (characterId, stats) => {
        const { characterStats, progress } = get();
        const newStats = {
          ...characterStats,
          [characterId]: {
            ...characterStats[characterId],
            ...stats,
          },
        };

        set({
          characterStats: newStats,
          progress: {
            ...progress,
            character_stats: newStats,
          },
        });
      },

      checkStageCompletion: () => {
        const { characterStats, progress } = get();
        const currentStage = progress.current_stage;

        // ステージ要件を定義
        const stageRequirements: Record<number, { minAffection: number; minTrust: number; maxJealousy?: number }> = {
          1: { minAffection: 60, minTrust: 50 },
          2: { minAffection: 75, minTrust: 65 },
          3: { minAffection: 80, minTrust: 75, maxJealousy: 50 },
          4: { minAffection: 70, minTrust: 70 },
          5: { minAffection: 80, minTrust: 75 },
        };

        const requirement = stageRequirements[currentStage];
        if (!requirement) return { canProgress: true, message: '' };

        const failedCharacters: string[] = [];

        Object.entries(characterStats).forEach(([charId, stats]) => {
          const meetsAffection = stats.affection >= requirement.minAffection;
          const meetsTrust = stats.trust >= requirement.minTrust;
          const meetsJealousy = requirement.maxJealousy ? stats.jealousy <= requirement.maxJealousy : true;

          if (!meetsAffection || !meetsTrust || !meetsJealousy) {
            const char = get().characters.find(c => c.id === charId);
            if (char) failedCharacters.push(char.name);
          }
        });

        if (failedCharacters.length > 0) {
          return {
            canProgress: false,
            message: `次のキャラクターとの関係が不十分です: ${failedCharacters.join(', ')}`,
          };
        }

        return {
          canProgress: true,
          message: 'ステージクリア！次のステージに進めます。',
        };
      },

      saveGame: () => {
        const state = get();
        const saveData: SaveData = {
          id: `save_${Date.now()}`,
          player_name: state.playerName,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          progress: state.progress,
        };
        return saveData;
      },

      loadGame: (saveData) => {
        set({
          playerName: saveData.player_name,
          isGameStarted: true,
          progress: saveData.progress,
          characterStats: saveData.progress.character_stats,
        });
      },

      resetGame: () => {
        set({
          playerName: '',
          isGameStarted: false,
          characterStats: {},
          currentScene: null,
          sceneHistory: [],
          progress: initialProgress,
        });
      },
    }),
    {
      name: 'global-girl-friends-storage',
    }
  )
);
