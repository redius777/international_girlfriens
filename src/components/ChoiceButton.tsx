'use client';

import { motion } from 'framer-motion';
import type { Choice } from '@/types/game';

interface ChoiceButtonProps {
  choice: Choice;
  index: number;
  onSelect: (choice: Choice) => void;
}

export default function ChoiceButton({ choice, index, onSelect }: ChoiceButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, x: 5 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(choice)}
      className="w-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 hover:from-pink-500/40 hover:to-purple-500/40 text-white p-4 rounded-lg border border-white/30 transition-all duration-200 text-left group"
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl font-bold text-pink-400 group-hover:text-pink-300">
          {String.fromCharCode(65 + index)}
        </span>
        <div className="flex-1">
          <div className="text-lg font-japanese mb-1">{choice.text}</div>
          {choice.description && (
            <div className="text-sm text-gray-400 italic">({choice.description})</div>
          )}
        </div>
      </div>
    </motion.button>
  );
}
