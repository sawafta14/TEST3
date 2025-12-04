import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppStep } from './types';
import { Button } from './components/Button';
import { IntroSection, MainMessageSection, DeserveSection, WishesSection } from './components/StorySections';
import { BalloonPopGame, MemoryGame, CatchStarsGame } from './components/Games';

// --- Local Hook for Window Size ---
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

// --- Local Simple Confetti Component ---
const SimpleConfetti: React.FC = () => {
  const { width, height } = useWindowSize();
  const colors = ['#f59e0b', '#ec4899', '#8b5cf6', '#10b981', '#3b82f6']; // Amber, Pink, Violet, Emerald, Blue
  
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, x: Math.random() * width, rotate: 0 }}
          animate={{ y: height + 50, rotate: 360 }}
          transition={{ 
            duration: Math.random() * 2 + 3, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 5 
          }}
          className="absolute w-3 h-3 rounded-sm opacity-80"
          style={{
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            left: Math.random() * width
          }}
        />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.OPENING);
  
  const goToStep = (step: AppStep) => setCurrentStep(step);

  const renderContent = () => {
    switch (currentStep) {
      case AppStep.OPENING:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-6 space-y-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="text-7xl md:text-9xl mb-4 filter drop-shadow-2xl"
            >
              🎉
            </motion.div>
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-white to-amber-200 leading-tight pb-2"
              >
                Happy Birthday
              </motion.h1>
              <motion.h2
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.5 }}
                 className="text-4xl md:text-6xl font-bold text-slate-200"
              >
                Abdulrahman
              </motion.h2>
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-xl md:text-2xl text-slate-300 font-light"
            >
              “هذه هدية صغيرة مني… أتمنى تفرّحك.”
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <Button onClick={() => goToStep(AppStep.INTRO)} className="mt-4 px-12 py-4 text-xl">ابدأ</Button>
            </motion.div>
          </div>
        );

      case AppStep.INTRO:
        return <IntroSection onNext={() => goToStep(AppStep.MESSAGE)} />;

      case AppStep.MESSAGE:
        return <MainMessageSection onNext={() => goToStep(AppStep.DESERVE)} />;

      case AppStep.DESERVE:
        return <DeserveSection onNext={() => goToStep(AppStep.WISHES)} />;

      case AppStep.WISHES:
        return <WishesSection onNext={() => goToStep(AppStep.GAMES_INTRO)} />;

      case AppStep.GAMES_INTRO:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-6 space-y-8">
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-8xl mb-4">
              🎮
            </motion.div>
            <h2 className="text-4xl font-bold text-amber-200">استراحة ترفيهية</h2>
            <p className="text-2xl max-w-lg text-slate-200 leading-relaxed font-light">
              جهزت لك 3 ألعاب صغيرة وبسيطة.<br/>
              كل لعبة بتعطيك رسالة خاصة بنهايتها.
            </p>
            <Button onClick={() => goToStep(AppStep.GAME_1)}>يلا نلعب</Button>
          </div>
        );

      case AppStep.GAME_1:
        return <BalloonPopGame onComplete={() => goToStep(AppStep.GAME_2)} />;

      case AppStep.GAME_2:
        return <MemoryGame onComplete={() => goToStep(AppStep.GAME_3)} />;

      case AppStep.GAME_3:
        return <CatchStarsGame onComplete={() => goToStep(AppStep.MOOD_CHECK)} />;

      case AppStep.MOOD_CHECK:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-6 space-y-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="bg-white/5 p-10 rounded-[3rem]">
              <p className="text-3xl md:text-4xl font-medium italic text-amber-100 leading-loose">
                “إذا يوم ميلادك بس خلى مزاجك أحسن 1%…<br />
                بكون الموقع نجح.”
              </p>
            </motion.div>
            <Button onClick={() => goToStep(AppStep.CLOSING)} variant="secondary">النهاية ❤️</Button>
          </div>
        );

      case AppStep.CLOSING:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-6 relative z-10">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="bg-white/10 backdrop-blur-xl p-10 md:p-14 rounded-[2.5rem] border border-white/20 shadow-2xl max-w-3xl"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-rose-300">
                عيد ميلاد سعيد
                <br/>
                عبد الرحمن
              </h1>
              <p className="text-2xl text-slate-100 font-light mb-10">وشكرًا إنك أعطيت وقت تشوف هديتي الصغيرة.</p>
              <div className="flex justify-center gap-6 items-center">
                <span className="text-3xl animate-pulse">✨</span>
                <span className="text-xl text-slate-300 tracking-widest uppercase">أتمنى لك سنة عظيمة</span>
                <span className="text-3xl animate-pulse">✨</span>
              </div>
            </motion.div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 overflow-hidden relative font-['Tajawal'] selection:bg-amber-500/30">
      {/* Professional Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#111827] animate-gradient"></div>
      
      {/* Ambient Light Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[120px] opacity-50"></div>
      </div>

      {currentStep === AppStep.CLOSING && <SimpleConfetti />}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.6 }}
          className="h-screen w-full max-w-6xl mx-auto relative z-10"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default App;