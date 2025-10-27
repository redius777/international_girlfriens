'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/gameStore';
import { loadScenario, findSceneById } from '@/lib/gameUtils';
import DialogBox from '@/components/DialogBox';
import ChoiceButton from '@/components/ChoiceButton';
import CharacterStats from '@/components/CharacterStats';
import type { Scene, Scenario, Choice } from '@/types/game';
import { Home, Menu } from 'lucide-react';

export default function GamePage() {
  const router = useRouter();
  const {
    isGameStarted,
    playerName,
    characters,
    characterStats,
    progress,
    setCurrentScene,
    makeChoice,
    checkStageCompletion,
  } = useGameStore();

  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [currentScene, setCurrentSceneLocal] = useState<Scene | null>(null);
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [loading, setLoading] = useState(true);

  // ゲーム開始時にシナリオをロード
  useEffect(() => {
    if (!isGameStarted) {
      router.push('/');
      return;
    }

    loadScenario('stage1').then((data) => {
      if (data) {
        setScenario(data);
        const firstScene = findSceneById(data, progress.current_scene_id || 'intro');
        if (firstScene) {
          setCurrentSceneLocal(firstScene);
          setCurrentScene(firstScene);
        }
      }
      setLoading(false);
    });
  }, [isGameStarted, router, progress.current_scene_id, setCurrentScene]);

  // ダイアログ進行処理
  const handleDialogueComplete = () => {
    if (!currentScene) return;

    if (currentDialogueIndex < currentScene.dialogue.length - 1) {
      setCurrentDialogueIndex(currentDialogueIndex + 1);
    } else {
      // ダイアログが終了したら選択肢を表示
      if (currentScene.choices && currentScene.choices.length > 0) {
        setShowChoices(true);
      } else if (currentScene.next_scene_id) {
        // 選択肢がない場合は次のシーンへ
        handleNextScene(currentScene.next_scene_id);
      } else if (currentScene.stage_completion_check) {
        // ステージクリア判定
        handleStageCheck();
      }
    }
  };

  // 選択肢選択処理
  const handleChoiceSelect = (choice: Choice) => {
    makeChoice(choice);
    setShowChoices(false);
    setCurrentDialogueIndex(0);

    if (choice.next_scene_id) {
      handleNextScene(choice.next_scene_id);
    }
  };

  // 次のシーンへ移動
  const handleNextScene = (sceneId: string) => {
    if (!scenario) return;

    const nextScene = findSceneById(scenario, sceneId);
    if (nextScene) {
      setCurrentSceneLocal(nextScene);
      setCurrentScene(nextScene);
      setCurrentDialogueIndex(0);
      setShowChoices(false);
    }
  };

  // ステージクリア判定
  const handleStageCheck = () => {
    const result = checkStageCompletion();
    alert(result.message);

    if (!result.canProgress) {
      // ステージクリアできていない場合、シーンを繰り返すなどの処理
      setCurrentDialogueIndex(0);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-xl text-white">ロード中...</p>
        </div>
      </div>
    );
  }

  if (!currentScene) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-white">シーンが見つかりません</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 px-6 py-2 bg-pink-500 hover:bg-pink-600 rounded-lg"
          >
            ホームに戻る
          </button>
        </div>
      </div>
    );
  }

  const currentDialogue = currentScene.dialogue[currentDialogueIndex];

  return (
    <div className="min-h-screen flex flex-col">
      {/* ヘッダー */}
      <div className="bg-black/60 backdrop-blur-sm border-b border-white/20 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">{currentScene.title}</h2>
            <p className="text-sm text-gray-400">
              ステージ {progress.current_stage} - {currentScene.location}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowStats(!showStats)}
              className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/50 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Menu className="w-4 h-4" />
              ステータス
            </button>
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 bg-gray-500/20 hover:bg-gray-500/40 border border-gray-500/50 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Home className="w-4 h-4" />
              ホーム
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* メインゲーム画面 */}
        <div className="flex-1 flex flex-col">
          {/* ビジュアル表示エリア */}
          <div className="flex-1 bg-gradient-to-b from-purple-900/20 to-pink-900/20 flex items-center justify-center p-8">
            <div className="text-center">
              <p className="text-6xl mb-4">🌍</p>
              <p className="text-2xl text-white font-japanese">{currentScene.location}</p>
              {currentScene.character_id && (
                <p className="text-lg text-pink-300 mt-2">
                  {characters.find(c => c.id === currentScene.character_id)?.name}
                </p>
              )}
            </div>
          </div>

          {/* ダイアログ/選択肢エリア */}
          <div className="p-6 space-y-4">
            <div className="max-w-4xl mx-auto">
              {!showChoices ? (
                <DialogBox
                  dialogue={currentDialogue}
                  onComplete={handleDialogueComplete}
                />
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <p className="text-center text-lg text-gray-300 mb-4">
                    選択肢を選んでください
                  </p>
                  {currentScene.choices?.map((choice, index) => (
                    <ChoiceButton
                      key={choice.id}
                      choice={choice}
                      index={index}
                      onSelect={handleChoiceSelect}
                    />
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* サイドバー（ステータス表示） */}
        {showStats && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-96 bg-black/60 backdrop-blur-sm border-l border-white/20 p-4 overflow-y-auto"
          >
            <h3 className="text-xl font-bold text-white mb-4">キャラクターステータス</h3>
            <p className="text-sm text-gray-400 mb-4">プレイヤー: {playerName}</p>
            <div className="space-y-4">
              {characters.map((character) => (
                <CharacterStats
                  key={character.id}
                  character={character}
                  stats={characterStats[character.id]}
                  compact
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
