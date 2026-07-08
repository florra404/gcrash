// src/hooks/useGames.ts
import { useState, useEffect } from 'react';
import { type DropResult } from '@hello-pangea/dnd';

const initialQueue = [
  { 
    id: 'game-1', 
    name: 'Dead by Daylight', 
    status: 'PLAYING NOW', 
    progress: '80%', 
    tags: ['Co-op w/ Party', 'Endless'],
    priority: 'high',
    coverUrl: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=800&auto=format&fit=crop'
  }
];

export const useGames = () => {
  const [queue, setQueue] = useState<any[]>(() => {
    const savedGames = localStorage.getItem('gcrash-queue');
    return savedGames ? JSON.parse(savedGames) : initialQueue;
  });

  // Автосохранение
  useEffect(() => {
    localStorage.setItem('gcrash-queue', JSON.stringify(queue));
  }, [queue]);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const newQueue = Array.from(queue);
    const [reorderedItem] = newQueue.splice(result.source.index, 1);
    newQueue.splice(result.destination.index, 0, reorderedItem);
    setQueue(newQueue);
  };

  const addGame = (newGame: any) => {
    setQueue([...queue, newGame]);
  };

  const sortWithAI = () => {
    const weights: Record<string, number> = { high: 3, medium: 2, low: 1 };
    const sortedQueue = [...queue].sort((a, b) => weights[b.priority] - weights[a.priority]);
    setQueue(sortedQueue);
  };

  const performMenuAction = (action: string, gameId: string) => {
    if (action === 'delete') setQueue(queue.filter(g => g.id !== gameId));
    else if (action === 'complete') setQueue(queue.map(g => g.id === gameId ? { ...g, status: 'HALL OF FAME', progress: '100%' } : g));
    else if (action === 'freeze') setQueue(queue.map(g => g.id === gameId ? { ...g, status: 'FROZEN', progress: '⏸️' } : g));
    else if (action === 'drop') setQueue(queue.map(g => g.id === gameId ? { ...g, status: 'GRAVEYARD', progress: '☠️' } : g));
  };

  return { queue, onDragEnd, addGame, sortWithAI, performMenuAction };
};