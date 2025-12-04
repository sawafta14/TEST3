import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ onClick, children, className = '', variant = 'primary' }) => {
  const baseStyle = "px-8 py-3 rounded-2xl font-bold text-lg transition-all shadow-lg backdrop-blur-sm flex items-center justify-center gap-2";
  
  let variantStyle = "";
  switch (variant) {
    case 'primary':
      // Elegant Gold/Amber gradient for warmth
      variantStyle = "bg-gradient-to-r from-amber-500/90 to-orange-600/90 text-white border border-amber-400/30 hover:shadow-amber-500/20";
      break;
    case 'secondary':
      // Glassy white
      variantStyle = "bg-white/10 text-white border border-white/20 hover:bg-white/20";
      break;
    case 'outline':
      variantStyle = "border-2 border-white/30 text-white hover:bg-white/5";
      break;
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${baseStyle} ${variantStyle} ${className}`}
    >
      {children}
    </motion.button>
  );
};