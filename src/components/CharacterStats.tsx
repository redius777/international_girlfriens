'use client';

import { motion } from 'framer-motion';
import type { Character, CharacterStats as Stats } from '@/types/game';
import { getCharacterColor, getAffectionLevel, calculateProgress } from '@/lib/gameUtils';

interface CharacterStatsProps {
  character: Character;
  stats: Stats;
  compact?: boolean;
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="mb-2">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">{label}</span>
        <span className="text-white font-bold">{value}/100</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}

export default function CharacterStats({ character, stats, compact = false }: CharacterStatsProps) {
  const affectionLevel = getAffectionLevel(stats.affection);

  if (compact) {
    return (
      <div className="bg-gray-800/60 backdrop-blur-sm p-3 rounded-lg border border-white/10">
        <div className="flex items-center gap-3 mb-2">
          <div className={`w-3 h-3 rounded-full ${getCharacterColor(character.id)}`} />
          <span className="font-bold text-white">{character.name}</span>
          <span className={`text-xs ${affectionLevel.color}`}>{affectionLevel.level}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <StatBar label="好感度" value={stats.affection} color="bg-pink-500" />
          <StatBar label="信頼度" value={stats.trust} color="bg-blue-500" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-lg border border-white/20 shadow-xl"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getCharacterColor(character.id)} text-white text-2xl font-bold`}>
          {character.name.charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-1">{character.name}</h3>
          <p className="text-sm text-gray-400">{character.position_ja}</p>
          <p className={`text-sm font-bold ${affectionLevel.color}`}>{affectionLevel.level}</p>
        </div>
      </div>

      <div className="space-y-3">
        <StatBar label="好感度 (Affection)" value={stats.affection} color="bg-pink-500" />
        <StatBar label="信頼度 (Trust)" value={stats.trust} color="bg-blue-500" />
        <StatBar label="嫉妬度 (Jealousy)" value={stats.jealousy} color="bg-red-500" />
        <StatBar label="忠誠度 (Loyalty)" value={stats.loyalty} color="bg-purple-500" />
      </div>

      <div className="mt-4 p-3 bg-gray-900/50 rounded text-sm text-gray-300">
        {affectionLevel.description}
      </div>
    </motion.div>
  );
}
