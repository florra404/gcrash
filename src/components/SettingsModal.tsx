// src/components/SettingsModal.tsx
import { motion } from 'framer-motion';
import { RefreshCw, MonitorDot, Database, X } from 'lucide-react';
import '../styles/AddGameModal.scss'; // Используем те же стили для экономии

type Props = {
  appVersion: string;
  onClose: () => void;
  onCheckUpdates: () => void;
};

export const SettingsModal = ({ appVersion, onClose, onCheckUpdates }: Props) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div 
        className="modal-content glass-panel"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        style={{ maxWidth: '400px' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Настройки Системы</h2>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer' }}><X size={20}/></button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MonitorDot size={18} color="#a78bfa" />
              <div>
                <div style={{ fontSize: '14px', color: '#fff' }}>Версия gcrash</div>
                <div style={{ fontSize: '12px', color: '#a1a1aa' }}>Текущая: {appVersion}</div>
              </div>
            </div>
            <button 
              onClick={onCheckUpdates}
              style={{ background: 'rgba(139, 92, 246, 0.2)', border: '1px solid #8b5cf6', color: '#fff', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <RefreshCw size={14} /> Проверить
            </button>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Database size={18} color="#a78bfa" />
            <div>
              <div style={{ fontSize: '14px', color: '#fff' }}>The Oracle API</div>
              <div style={{ fontSize: '12px', color: '#22c55e' }}>Подключено (RAWG)</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};