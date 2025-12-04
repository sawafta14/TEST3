import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';

// --- Game 1: Balloon Pop ---
export const BalloonPopGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [balloons, setBalloons] = useState<{ id: number; x: number; color: string; popped: boolean }[]>([]);
  const [score, setScore] = useState(0);
  const target = 8;
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // Generate balloons
    const colors = ['bg-rose-500', 'bg-blue-500', 'bg-amber-500', 'bg-purple-500', 'bg-emerald-500'];
    const newBalloons = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80 + 10, // 10% to 90%
      color: colors[Math.floor(Math.random() * colors.length)],
      popped: false,
    }));
    setBalloons(newBalloons);
  }, []);

  const popBalloon = (id: number) => {
    setBalloons(prev => prev.map(b => b.id === id ? { ...b, popped: true } : b));
    const newScore = score + 1;
    setScore(newScore);
    if (newScore >= target) {
      setTimeout(() => setFinished(true), 800);
    }
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-8 px-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-8xl">
          🎯
        </motion.div>
        <h3 className="text-3xl font-bold text-emerald-400">رائع!</h3>
        <p className="text-2xl max-w-md leading-relaxed text-slate-200">
          مثل ما فرقعت هاي البالونات بسهولة...<br/>
          بتمنى أي صعوبة بحياتك تختفي بلمح البصر.
        </p>
        <Button onClick={onComplete}>اللعبة التالية</Button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col items-center">
      <div className="mt-8 z-10 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
        <h3 className="text-xl font-bold text-white">
          فجّر {target} بالونات: <span className="text-amber-300">{score}</span>/{target}
        </h3>
      </div>
      
      {balloons.map((b) => (
        !b.popped && (
          <motion.div
            key={b.id}
            initial={{ y: 800, opacity: 0 }}
            animate={{ y: -100, opacity: 1 }}
            transition={{ 
              duration: Math.random() * 5 + 6, 
              repeat: Infinity, 
              repeatType: "loop",
              delay: Math.random() * 3,
              ease: "linear"
            }}
            onClick={() => popBalloon(b.id)}
            className={`absolute w-20 h-24 ${b.color} rounded-[50%] cursor-pointer shadow-lg flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-110 active:scale-90 transition-transform`}
            style={{ left: `${b.x}%`, borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%' }}
          >
            {/* Balloon shine */}
            <div className="absolute top-4 right-4 w-3 h-6 bg-white/30 rounded-full rotate-[30deg] blur-[1px]"></div>
            {/* Balloon string */}
            <div className="absolute -bottom-8 w-[2px] h-8 bg-white/40"></div>
          </motion.div>
        )
      ))}
    </div>
  );
};

// --- Game 2: Memory Match ---
const CARD_PAIRS = ['🎂', '🎁', '🎉', '🌟'];
export const MemoryGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [cards, setCards] = useState<{ id: number; content: string; flipped: boolean; matched: boolean }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const shuffled = [...CARD_PAIRS, ...CARD_PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((content, i) => ({ id: i, content, flipped: false, matched: false }));
    setCards(shuffled);
  }, []);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [first, second] = flippedIndices;
      if (cards[first].content === cards[second].content) {
        setCards(prev => prev.map((c, i) => (i === first || i === second) ? { ...c, matched: true } : c));
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => (i === first || i === second) ? { ...c, flipped: false } : c));
          setFlippedIndices([]);
        }, 1000);
      }
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (cards.length > 0 && cards.every(c => c.matched)) {
      setTimeout(() => setFinished(true), 800);
    }
  }, [cards]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length < 2 && !cards[index].flipped && !cards[index].matched) {
      setCards(prev => prev.map((c, i) => i === index ? { ...c, flipped: true } : c));
      setFlippedIndices(prev => [...prev, index]);
    }
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-8 px-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-8xl">
          🧠
        </motion.div>
        <h3 className="text-3xl font-bold text-amber-300">ذاكرة ممتازة!</h3>
        <p className="text-2xl max-w-md leading-relaxed text-slate-200">
          مثل ما جمعت الصور المتشابهة...<br/>
          بتمنى حياتك تجمعك دايمًا بالناس اللي بتشبه لطف قلبك.
        </p>
        <Button onClick={onComplete}>اللعبة الأخيرة</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h3 className="text-2xl font-bold mb-10 text-slate-200">طابق الصور</h3>
      <div className="grid grid-cols-4 gap-3 sm:gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(index)}
            className={`w-16 h-20 sm:w-24 sm:h-32 rounded-xl flex items-center justify-center text-3xl sm:text-5xl cursor-pointer transition-all duration-300 shadow-xl border border-white/10 ${
              card.flipped || card.matched 
                ? 'bg-amber-100 rotate-y-180' 
                : 'bg-gradient-to-br from-indigo-600 to-purple-700'
            }`}
          >
            {(card.flipped || card.matched) ? card.content : '🦁'}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- Game 3: Catch The Stars ---
export const CatchStarsGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [score, setScore] = useState(0);
  const [starPos, setStarPos] = useState({ top: '50%', left: '50%' });
  const [finished, setFinished] = useState(false);

  const moveStar = () => {
    const top = Math.random() * 70 + 15; // Keep within 15-85% to avoid edges
    const left = Math.random() * 70 + 15;
    setStarPos({ top: `${top}%`, left: `${left}%` });
  };

  const handleCatch = () => {
    const newScore = score + 1;
    setScore(newScore);
    if (newScore >= 5) {
      setFinished(true);
    } else {
      moveStar();
    }
  };

  useEffect(() => {
    moveStar();
  }, []);

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-8 px-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-8xl">
          🌟
        </motion.div>
        <h3 className="text-3xl font-bold text-yellow-300">أبدعت!</h3>
        <p className="text-2xl max-w-md leading-relaxed text-slate-200">
          صدت النجوم بسرعة...<br/>
          بتمنى السنة هاي تكون مليانة فرص حلوة تلتقطها وتحقق فيها أحلامك.
        </p>
        <Button onClick={onComplete} variant="primary">إنهاء الألعاب</Button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col items-center">
      <div className="mt-8 z-10 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
        <h3 className="text-xl font-bold text-white">اجمع 5 نجوم: <span className="text-yellow-300">{score}</span>/5</h3>
      </div>
      
      <motion.button
        layout
        onClick={handleCatch}
        className="absolute p-4 text-5xl filter drop-shadow-[0_0_15px_rgba(250,204,21,0.6)] hover:scale-110 active:scale-90 transition-transform cursor-pointer"
        style={{ top: starPos.top, left: starPos.left }}
      >
        🌟
      </motion.button>
      <p className="absolute bottom-10 text-slate-400 text-sm bg-black/20 px-4 py-1 rounded-full">اضغط على النجمة بسرعة!</p>
    </div>
  );
};