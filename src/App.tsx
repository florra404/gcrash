// src/App.tsx
import { useState, useEffect } from 'react';
import { DragDropContext, type DropResult } from '@hello-pangea/dnd';
import { Plus, Settings, LayoutList, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// Хуки
import { useGames } from './hooks/useGames';
import { useElectron } from './hooks/useElectron';

// Стили и компоненты
import './styles/global.scss';
import { AiCore } from './components/AiCore';
import { ProgressionFlow } from './components/ProgressionFlow';
import { AddGameModal } from './components/AddGameModal';
import { ContextMenu } from './components/ContextMenu';
import { ZoneGallery } from './components/ZoneGallery';
import { SettingsModal } from './components/SettingsModal';

function App() {
  const { queue, onDragEnd, addGame, sortWithAI, performMenuAction } = useGames();
  const { appVersion, updateStatus, isUpdateReady, checkForUpdates, restartApp } = useElectron();

  // Локальные состояния интерфейса
  const [activeZone, setActiveZone] = useState<'flow' | 'fame' | 'graveyard'>('flow');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menu, setMenu] = useState({ isOpen: false, x: 0, y: 0, gameId: null as string | null });
  
  // НОВОЕ: Состояние для компактного вида
  const [isCompact, setIsCompact] = useState(false);

  // Скрытие контекстного меню при клике мимо
  useEffect(() => {
    const closeMenu = () => setMenu(prev => ({ ...prev, isOpen: false }));
    window.addEventListener('click', closeMenu);
    return () => window.removeEventListener('click', closeMenu);
  }, []);

  // Перехват клавиш для невидимого поиска
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen || isSettingsOpen) return;
      if (e.key === 'Escape') return setSearchQuery('');
      if (e.key === 'Backspace') return setSearchQuery(prev => prev.slice(0, -1));
      if (e.key.length === 1 && e.key.match(/[a-zA-Z0-а-яА-Я0-9\s-]/)) {
        setSearchQuery(prev => prev + e.key);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, isSettingsOpen]);

  const handleRightClick = (e: React.MouseEvent, gameId: string) => {
    e.preventDefault();
    setMenu({ isOpen: true, x: e.pageX, y: e.pageY, gameId });
  };

  // Фильтрация игр для зон
  const flowGames = queue.filter(g => g.status !== 'HALL OF FAME' && g.status !== 'GRAVEYARD');
  const fameGames = queue.filter(g => g.status === 'HALL OF FAME');
  const graveGames = queue.filter(g => g.status === 'GRAVEYARD');

  return (
    <div className="space-canvas" onContextMenu={(e) => e.preventDefault()}>
      
      {/* --- НАВИГАЦИЯ ПО ЗОНАМ --- */}
      <div className="zone-nav">
        <button className={activeZone === 'flow' ? 'active' : ''} onClick={() => setActiveZone('flow')}>Поток</button>
        <button className={activeZone === 'fame' ? 'active' : ''} onClick={() => setActiveZone('fame')}>Зал Славы</button>
        <button className={activeZone === 'graveyard' ? 'active' : ''} onClick={() => setActiveZone('graveyard')}>Кладбище</button>
      </div>

      {/* --- КНОПКИ В ПРАВОМ ВЕРХНЕМ УГЛУ --- */}
      <div style={{ position: 'absolute', top: 40, right: 40, display: 'flex', gap: '10px', zIndex: 100 }}>
        {/* Кнопка Компактного вида (показываем только в Потоке) */}
        {activeZone === 'flow' && (
          <button 
            onClick={() => setIsCompact(!isCompact)}
            style={{ background: 'rgba(24, 24, 27, 0.6)', border: '1px solid rgba(255,255,255,0.05)', color: isCompact ? '#a78bfa' : '#a1a1aa', cursor: 'pointer', padding: '8px', borderRadius: '50%', transition: 'all 0.3s', backdropFilter: 'blur(12px)' }}
            title={isCompact ? "Вернуть галерею" : "Включить компактный список"}
          >
            {isCompact ? <LayoutList size={20} /> : <LayoutGrid size={20} />}
          </button>
        )}

        <button 
          onClick={() => setIsSettingsOpen(true)}
          style={{ background: 'rgba(24, 24, 27, 0.6)', border: '1px solid rgba(255,255,255,0.05)', color: '#a1a1aa', cursor: 'pointer', padding: '8px', borderRadius: '50%', transition: 'all 0.3s', backdropFilter: 'blur(12px)' }}
        >
          <Settings size={20} />
        </button>
      </div>

      {/* --- ПОИСК --- */}
      <AnimatePresence>
        {searchQuery && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{ position: 'absolute', top: 80, left: '50%', transform: 'translateX(-50%)', zIndex: 50, color: '#fff', fontSize: '24px', fontWeight: 800, letterSpacing: '4px', textShadow: '0 0 20px #8b5cf6', pointerEvents: 'none' }}
          >
            SYS.SEARCH: <span style={{ color: '#a78bfa' }}>{searchQuery.toUpperCase()}</span>
            <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }}>_</motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <ContextMenu isOpen={menu.isOpen} x={menu.x} y={menu.y} gameId={menu.gameId} onClose={() => setMenu({ ...menu, isOpen: false })} onAction={performMenuAction} />

      <div style={{ position: 'absolute', bottom: 20, right: 20, color: '#a1a1aa', fontSize: '10px', letterSpacing: '2px', zIndex: 100 }}>
        GCRASH {appVersion}
      </div>

      {updateStatus && (
        <div style={{ position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid #8b5cf6', padding: '12px 24px', borderRadius: '8px', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', gap: '16px', zIndex: 1000, color: '#fff' }}>
          <span style={{ fontSize: '14px', fontWeight: 500 }}>{updateStatus}</span>
          {isUpdateReady && <button onClick={restartApp} style={{ background: '#8b5cf6', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>ОБНОВИТЬ</button>}
        </div>
      )}

      {/* Кнопки и Ядро видны только в активном Потоке */}
      {activeZone === 'flow' && (
        <>
          <AiCore onAnalyze={sortWithAI} />
          <button className="add-trigger-btn" onClick={() => setIsModalOpen(true)}>
            <Plus size={24} />
          </button>
        </>
      )}

      {/* Модальные окна */}
      {isModalOpen && <AddGameModal onClose={() => setIsModalOpen(false)} onAdd={(game) => { addGame(game); setIsModalOpen(false); }} />}
      {isSettingsOpen && <SettingsModal appVersion={appVersion} onClose={() => setIsSettingsOpen(false)} onCheckUpdates={checkForUpdates} />}

      {/* --- РЕНДЕР ЗОН --- */}
      {activeZone === 'flow' && (
        <DragDropContext onDragEnd={onDragEnd}>
          <ProgressionFlow 
            games={flowGames} 
            onCardRightClick={handleRightClick} 
            searchQuery={searchQuery} 
            isCompact={isCompact} // ПЕРЕДАЕМ ПРОПС
          />
        </DragDropContext>
      )}
      {activeZone === 'fame' && <ZoneGallery games={fameGames} zoneType="fame" searchQuery={searchQuery} />}
      {activeZone === 'graveyard' && <ZoneGallery games={graveGames} zoneType="graveyard" searchQuery={searchQuery} />}

    </div>
  );
}

export default App;