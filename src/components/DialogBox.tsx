'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { DialogueLine } from '@/types/game';
import { getEmotionEmoji } from '@/lib/gameUtils';
import { useGameStore } from '@/lib/gameStore';

interface DialogBoxProps {
  dialogue: DialogueLine;
  onComplete?: () => void;
  autoAdvance?: boolean;
}

export default function DialogBox({ dialogue, onComplete, autoAdvance = false }: DialogBoxProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const { characters, settings } = useGameStore();

  const speaker = dialogue.speaker === 'narrator' ? 'ナレーター' :
    characters.find(c => c.id === dialogue.speaker)?.name || dialogue.speaker;

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);

    const textSpeed = settings.text_speed === 'slow' ? 80 :
                     settings.text_speed === 'fast' ? 20 : 40;

    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex < dialogue.text.length) {
        setDisplayedText(dialogue.text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(timer);

        if (autoAdvance && onComplete) {
          setTimeout(onComplete, 1500);
        }
      }
    }, textSpeed);

    return () => clearInterval(timer);
  }, [dialogue, settings.text_speed, autoAdvance, onComplete]);

  const handleClick = () => {
    if (!isComplete) {
      setDisplayedText(dialogue.text);
      setIsComplete(true);
    } else if (onComplete) {
      onComplete();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-black/80 backdrop-blur-sm text-white p-6 rounded-lg shadow-2xl border border-white/20 cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex items-center gap-3 mb-3">
        {dialogue.emotion && (
          <span className="text-2xl">{getEmotionEmoji(dialogue.emotion)}</span>
        )}
        <span className="font-bold text-lg text-pink-300">{speaker}</span>
      </div>

      <div className="text-lg leading-relaxed font-japanese">
        {displayedText}
        {!isComplete && <span className="animate-pulse">|</span>}
      </div>

      {isComplete && (
        <div className="mt-4 text-right text-sm text-gray-400 animate-pulse">
          クリックして続ける
        </div>
      )}
    </motion.div>
  );
}
