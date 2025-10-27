'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/gameStore';
import { loadCharacters } from '@/lib/gameUtils';
import { Heart, Play, BookOpen, Users } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [playerName, setPlayerName] = useState('');
  const { setPlayerName: savePlayerName, startGame, loadCharacters: storeCharacters } = useGameStore();

  useEffect(() => {
    // キャラクターデータをロード
    loadCharacters().then((characters) => {
      storeCharacters(characters);
    });
  }, [storeCharacters]);

  const handleStartGame = () => {
    if (playerName.trim()) {
      savePlayerName(playerName);
      startGame();
      router.push('/game');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Heart className="w-12 h-12 text-pink-500" />
          <h1 className="text-6xl font-bold text-shadow bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Global Girl Friends
          </h1>
          <Heart className="w-12 h-12 text-pink-500" />
        </div>
        <p className="text-xl text-gray-300 font-japanese">
          5人の多国籍ヒロインとの恋愛ビジュアルノベル
        </p>
        <p className="text-sm text-gray-400 mt-2">
          ポリアモリー対応 - すべての愛を受け入れよう
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass max-w-md w-full p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="text-2xl font-bold mb-6 text-center flex items-center justify-center gap-2">
          <Play className="w-6 h-6 text-pink-400" />
          新しいゲームを開始
        </h2>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2 text-gray-300">
            プレイヤー名を入力してください
          </label>
          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="例: 大和田陽人"
            className="w-full px-4 py-3 bg-gray-800/50 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-white placeholder-gray-500"
            onKeyDown={(e) => e.key === 'Enter' && handleStartGame()}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStartGame}
          disabled={!playerName.trim()}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:cursor-not-allowed"
        >
          <Play className="w-5 h-5" />
          ゲームスタート
        </motion.button>

        <div className="mt-8 pt-6 border-t border-white/20">
          <h3 className="text-lg font-bold mb-4 text-center">ゲーム情報</h3>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
              <p>
                <span className="font-bold text-white">5人のヒロイン:</span> 韓国、日本、ブラジル、インド、イタリアから
              </p>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <p>
                <span className="font-bold text-white">5つのステージ:</span> 出会いから結婚式まで
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Heart className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
              <p>
                <span className="font-bold text-white">ハーレムエンディング:</span> 全員との幸せな結末を目指そう
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-center text-sm text-gray-400"
      >
        <p>© 2025 Global Girl Friends Development Team</p>
        <p className="mt-1">Made with ❤️ using Next.js, TypeScript & Tailwind CSS</p>
      </motion.div>
    </div>
  );
}
