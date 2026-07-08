// src/components/AddGameModal.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Loader2 } from 'lucide-react';
import '../styles/AddGameModal.scss';

type Props = {
  onClose: () => void;
  onAdd: (game: any) => void;
};

// ВСТАВЬ СВОЙ КЛЮЧ ОТ RAWG СЮДА
const RAWG_API_KEY = '545d1ec531b84c64a6f460a9f464f42a'; 

export const AddGameModal = ({ onClose, onAdd }: Props) => {
  const [name, setName] = useState('');
  const [tags, setTags] = useState('');
  const [priority, setPriority] = useState('medium');
  const [coverUrl, setCoverUrl] = useState('');
  
  // Состояние загрузки для анимации ИИ
  const [isOracleThinking, setIsOracleThinking] = useState(false);

  // --- ЛОГИКА THE ORACLE ---
  const askOracle = async () => {
    if (!name.trim()) return;
    setIsOracleThinking(true);

    try {
      const res = await fetch(`https://api.rawg.io/api/games?search=${encodeURIComponent(name)}&key=${RAWG_API_KEY}`);
      const data = await res.json();

      if (data.results && data.results.length > 0) {
        // Берем самую релевантную игру (первую в поиске)
        const game = data.results[0]; 
        
        setName(game.name);
        setCoverUrl(game.background_image || '');

        // Вытаскиваем жанры (максимум 3, чтобы не засорять карточку)
        if (game.genres) {
          const genres = game.genres.map((g: any) => g.name).slice(0, 3);
          setTags(genres.join(', '));
        }

        // --- УМНЫЙ РАСЧЕТ ПРИОРИТЕТА ---
        // game.playtime - это среднее время прохождения игры в часах
        if (game.playtime > 0) {
          if (game.playtime > 40) setPriority('low'); // Долгие RPG - низкий приоритет
          else if (game.playtime > 15) setPriority('medium'); // Средние игры - средний
          else setPriority('high'); // Короткие игры (< 15ч) - высокий приоритет на быстрое прохождение
        }
      }
    } catch (err) {
      console.error("Ошибка связи с The Oracle:", err);
    } finally {
      setIsOracleThinking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newGame = {
      id: `game-${Date.now()}`, 
      name,
      status: 'IN QUEUE',
      progress: '0%',
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
      priority,
      coverUrl: coverUrl.trim() || 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop'
    };

    onAdd(newGame);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div 
        className="modal-content glass-panel"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
      >
        <h2>Добавить цель</h2>
        
        <form onSubmit={handleSubmit}>
          
          <div className="input-group search-group">
            <label>Название игры</label>
            <div className="oracle-input-wrapper">
              <input 
                type="text" 
                placeholder="Введи название и спроси Oracle..." 
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
              <button 
                type="button" 
                className={`btn-oracle ${isOracleThinking ? 'thinking' : ''}`}
                onClick={askOracle}
                disabled={isOracleThinking || !name.trim()}
              >
                {isOracleThinking ? <Loader2 className="spinner" size={16} /> : <Search size={16} />}
                <span>Oracle Sync</span>
              </button>
            </div>
          </div>

          <div className="input-group">
            <label>Теги (через запятую)</label>
            <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} />
          </div>

          <div className="input-group">
            <label>Ссылка на обложку (API)</label>
            <input type="text" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} />
          </div>

          <div className="input-group">
            <label>Приоритет от ИИ</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="high">Высокий</option>
              <option value="medium">Средний</option>
              <option value="low">Низкий</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn-submit">Встроить в поток</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};