// src/components/ContextMenu.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Trophy, Snowflake, Skull } from 'lucide-react';
import '../styles/ContextMenu.scss';

type Props = {
  isOpen: boolean;
  x: number;
  y: number;
  gameId: string | null;
  onClose: () => void;
  onAction: (action: string, gameId: string) => void;
};

export const ContextMenu = ({ isOpen, x, y, gameId, onClose, onAction }: Props) => {
  if (!isOpen || !gameId) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="custom-context-menu glass-panel"
        initial={{ opacity: 0, scale: 0.9, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -10 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        style={{ top: y, left: x }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="menu-item action-complete" onClick={() => { onAction('complete', gameId); onClose(); }}>
          <Trophy size={14} /> В Зал Славы (100%)
        </button>
        
        <button className="menu-item action-freeze" onClick={() => { onAction('freeze', gameId); onClose(); }}>
          <Snowflake size={14} /> Заморозить
        </button>

        <div className="menu-divider"></div>

        <button className="menu-item action-drop" onClick={() => { onAction('drop', gameId); onClose(); }}>
          <Skull size={14} /> На Кладбище (Дроп)
        </button>

        <div className="menu-divider"></div>

        <button className="menu-item action-delete" onClick={() => { onAction('delete', gameId); onClose(); }}>
          <Trash2 size={14} /> Удалить из базы
        </button>
      </motion.div>
    </AnimatePresence>
  );
};