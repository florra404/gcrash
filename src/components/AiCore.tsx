// src/components/AiCore.tsx
import { motion } from 'framer-motion';
import '../styles/AiCore.scss';

// Добавляем пропсы, чтобы Ядро могло принимать команду при клике
type Props = {
  onAnalyze: () => void;
};

export const AiCore = ({ onAnalyze }: Props) => {
  return (
    <motion.div
      className="ai-core"
      onClick={onAnalyze} // Вешаем клик на всё ядро
      whileHover={{ scale: 1.1 }} // Ядро будет чуть увеличиваться, когда подносишь мышку
      whileTap={{ scale: 0.95 }}  // И сжиматься при клике
      animate={{
        boxShadow: [
          "0 0 30px rgba(139, 92, 246, 0.3)",
          "0 0 70px rgba(139, 92, 246, 0.6)",
          "0 0 30px rgba(139, 92, 246, 0.3)"
        ]
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="core-inner">
        <span className="logo-text">gcrash</span>
        <small className="logo-sub">AI CORE</small>
      </div>
      
      <div className="core-ring ring-1"></div>
      <div className="core-ring ring-2"></div>
    </motion.div>
  );
};