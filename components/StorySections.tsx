import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Button } from './Button';

// Animations
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Arrow Icon SVG
const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform rotate-180">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 5 12 12 19"></polyline>
  </svg>
);

// Section 2: Intro
export const IntroSection: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <div className="flex flex-col items-center justify-center h-full px-6 text-center">
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={staggerContainer}
      className="max-w-2xl w-full bg-slate-900/30 backdrop-blur-sm p-8 rounded-3xl border border-white/5"
    >
      <motion.div variants={fadeInUp} className="text-6xl mb-8">👋</motion.div>
      <motion.p variants={fadeInUp} className="text-2xl md:text-3xl leading-relaxed font-light text-slate-200 mb-4">
        “يمكن ما بعرفك من زمان،
        <br />
        بس خلال الفترة القصيرة هاي،”
      </motion.p>
      <motion.p variants={fadeInUp} className="text-2xl md:text-3xl leading-relaxed font-bold text-amber-100/90">
        “قدرت أشوف إنك شخص لطيف وبتترك أثر حلو بكل مكان.”
      </motion.p>
      <motion.div variants={fadeInUp} className="pt-10 flex justify-center">
        <Button onClick={onNext} variant="secondary">
          <span>أكمل</span>
          <ArrowIcon />
        </Button>
      </motion.div>
    </motion.div>
  </div>
);

// Section 3: The Message
export const MainMessageSection: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <div className="flex flex-col items-center justify-center h-full px-4 text-center">
    <motion.div 
      initial={{ opacity: 0, y: 30 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
      className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-[2rem] border border-white/20 shadow-2xl max-w-2xl w-full"
    >
      <h2 className="text-3xl font-bold mb-8 text-amber-200">رسالتي إلك 📩</h2>
      <div className="space-y-6 text-lg md:text-2xl text-slate-100 leading-loose text-right font-light">
        <p>كل عام وانت بخير يا <span className="font-bold text-white">عبد الرحمن</span>.</p>
        <p>بتمنى يكون يومك مختلف، لطيف، وقريب من الأشياء اللي بتحبها.</p>
        <p>أنا ما قدّمتلك شي كبير… بس هاي رسالة منّي إلك.</p>
        <p className="font-medium text-amber-100 border-r-2 border-amber-300/50 pr-4 my-4">
          رسالة بقولك فيها إنك شخص بستاهل الفرح،
          <br/>
          وبستاهل تبدأ سنتك الجديدة بابتسامة وأمان.
        </p>
      </div>
      <div className="mt-10 flex justify-center">
         <Button onClick={onNext}>شو بتستاهل؟</Button>
      </div>
    </motion.div>
  </div>
);

// Section 4: Things You Deserve
export const DeserveSection: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const items = [
    { icon: "☕", text: "الهدوء" },
    { icon: "🤍", text: "الطمأنينة" },
    { icon: "✨", text: "الفرص الحلوة" },
    { icon: "🫂", text: "الناس اللي يشبهوا لطفك" },
    { icon: "☀️", text: "أيام أحلى من اللي قبل" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-full px-4 py-8">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-amber-100">أشياء بتستاهلها</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl w-full mb-10">
        {items.map((item, index) => (
          <DeserveCard key={index} icon={item.icon} text={item.text} delay={index * 0.1} />
        ))}
      </div>
      <Button onClick={onNext} variant="outline">
        <span>أمنياتي لك</span>
        <ArrowIcon />
      </Button>
    </div>
  );
};

const DeserveCard: React.FC<{ icon: string, text: string, delay: number }> = ({ icon, text, delay }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      onClick={() => setIsOpen(true)}
      className="bg-white/5 border border-white/10 hover:border-amber-300/30 p-6 rounded-2xl cursor-pointer hover:bg-white/10 transition-all h-36 flex items-center justify-center relative overflow-hidden group shadow-lg"
    >
      <div className={`absolute inset-0 bg-gradient-to-br from-amber-600 to-orange-700 flex items-center justify-center transition-transform duration-500 ${isOpen ? 'translate-y-full' : 'translate-y-0'} z-10`}>
        <span className="text-sm font-bold text-white/90 tracking-wider">اضغط لتشوف</span>
      </div>
      
      <div className="flex flex-col items-center gap-4 z-0">
        <div className="text-4xl filter drop-shadow-md">{icon}</div>
        <span className="font-bold text-xl text-slate-100">{text}</span>
      </div>
    </motion.div>
  );
};

// Section 5: Wishes
export const WishesSection: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const wishes = [
    "سنة تضحك فيها من قلب.",
    "أيام بلا ضغط.",
    "قرارات صح وطرق مفتوحة.",
    "طاقة إيجابية تحيطك.",
    "لحظات تستاهل تظل ذِكرى."
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full px-6">
      <h2 className="text-4xl font-bold mb-12 text-amber-200">أتمنى لك... ✨</h2>
      <div className="space-y-6 max-w-xl w-full mb-12">
        {wishes.map((wish, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.3, type: "spring", stiffness: 100 }}
            className="bg-white/5 p-5 rounded-2xl border-r-4 border-amber-400/60 flex items-center shadow-sm backdrop-blur-sm"
          >
            <span className="text-xl md:text-2xl font-light text-slate-100">{wish}</span>
          </motion.div>
        ))}
      </div>
      <Button onClick={onNext} variant="primary">وقت اللعب! 🎮</Button>
    </div>
  );
};