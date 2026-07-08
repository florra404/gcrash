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
  searchQuery: string;
  isCompact: boolean; // Получаем состояние вида
};

export const ProgressionFlow = ({ games, onCardRightClick, searchQuery, isCompact }: Props) => {
  return (
    <div className={`flow-container ${isCompact ? 'compact' : ''}`}>
      <div className="flow-track"></div>

      {/* Меняем направление Drag&Drop в зависимости от режима */}
      <Droppable droppableId="queue-flow" direction={isCompact ? "vertical" : "horizontal"}>
        {(provided) => (
          <div 
            className={`flow-items ${isCompact ? 'compact' : ''}`} 
            {...provided.droppableProps} 
            ref={provided.innerRef}
          >
            {games.map((game, index) => {
              
              // Логика поиска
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
                      style={{ 
                        ...provided.draggableProps.style, 
                        // Меньше отступов в компактном виде
                        padding: isCompact ? '0 10px' : '0 20px',
                        marginBottom: isCompact ? '8px' : '0' 
                      }}
                    >
                      <div 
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

                        {/* Прячем якорь привязки в компактном режиме */}
                        {!isCompact && <div className="anchor-point"></div>}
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