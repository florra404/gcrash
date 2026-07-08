// src/components/ZoneGallery.tsx
import { motion } from 'framer-motion';
import '../styles/ZoneGallery.scss';

type Game = {
  id: string;
  name: string;
  status: string;
  progress: string;
  tags: string[];
  priority: string;
  coverUrl?: string;
};

type Props = {
  games: Game[];
  zoneType: 'fame' | 'graveyard';
  searchQuery: string;
};

export const ZoneGallery = ({ games, zoneType, searchQuery }: Props) => {
  return (
    <div className={`zone-gallery-container ${zoneType}`}>
      {games.length === 0 ? (
        <div className="empty-state">
          {zoneType === 'fame' ? 'Зал Славы пока пуст. Пройди свою первую игру.' : 'Здесь покоятся игры, которые не прошли проверку временем.'}
        </div>
      ) : (
        <div className="gallery-grid">
          {games.map((game, index) => {
            const q = searchQuery.toLowerCase();
            const isMatch = q === '' || game.name.toLowerCase().includes(q) || game.tags.some(tag => tag.toLowerCase().includes(q));

            if (!isMatch) return null; // В галерее просто скрываем неподходящие

            return (
              <motion.div 
                key={game.id}
                className="static-game-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="card-visuals">
                  {game.coverUrl && <div className="card-bg" style={{ backgroundImage: `url(${game.coverUrl})` }}></div>}
                  <div className="card-overlay"></div>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <span className="status">{game.status}</span>
                    <span className="progress">{game.progress}</span>
                  </div>
                  <div className="card-body">
                    <h3 className="game-title">{game.name}</h3>
                    <div className="tags">
                      {game.tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};