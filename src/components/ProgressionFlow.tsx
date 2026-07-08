// src/components/ProgressionFlow.tsx
import { Droppable, Draggable } from '@hello-pangea/dnd';
import '../styles/ProgressionFlow.scss';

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
  onCardRightClick: (e: React.MouseEvent, gameId: string) => void;
  searchQuery: string; // НОВЫЙ ПРОП
};

export const ProgressionFlow = ({ games, onCardRightClick, searchQuery }: Props) => {
  return (
    <div className="flow-container">
      <div className="flow-track"></div>

      <Droppable droppableId="queue-flow" direction="horizontal">
        {(provided) => (
          <div className="flow-items" {...provided.droppableProps} ref={provided.innerRef}>
            {games.map((game, index) => {
              
              // --- ЛОГИКА ФИЛЬТРАЦИИ ---
              const q = searchQuery.toLowerCase();
              const isMatch = q === '' || 
                              game.name.toLowerCase().includes(q) || 
                              game.tags.some(tag => tag.toLowerCase().includes(q));

              return (
                <Draggable key={game.id} draggableId={game.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{ ...provided.draggableProps.style, padding: '0 20px' }}
                    >
                      <div 
                        // ДОБАВЛЯЕМ КЛАСС 'dimmed', ЕСЛИ ИГРА НЕ ПОДХОДИТ ПОД ПОИСК
                        className={`game-card priority-${game.priority} ${snapshot.isDragging ? 'is-dragging' : ''} ${!isMatch ? 'dimmed' : ''}`}
                        onContextMenu={(e) => onCardRightClick(e, game.id)}
                      >
                        <div className="card-visuals">
                          {game.coverUrl && (
                            <div className="card-bg" style={{ backgroundImage: `url(${game.coverUrl})` }}></div>
                          )}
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

                        <div className="anchor-point"></div>
                      </div>
                    </div>
                  )}
                </Draggable>
              );
            })}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};