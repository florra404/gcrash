// src/components/WishlistSwarm.tsx
import { motion } from 'framer-motion';
import '../styles/WishlistSwarm.scss';

// Моковые данные (потом будем тянуть их из базы или API)
const wishlistGames = [
  { id: 1, name: 'Dead by Daylight', radius: 200, duration: 25 },
  { id: 2, name: 'Cyberpunk 2077', radius: 260, duration: 35 },
  { id: 3, name: 'Alan Wake 2', radius: 320, duration: 45 },
  { id: 4, name: 'Hollow Knight', radius: 380, duration: 55 },
];

export const WishlistSwarm = () => {
  return (
    <div className="swarm-center">
      {wishlistGames.map((game) => (
        <motion.div
          key={game.id}
          className="orbit-ring"
          style={{ 
            width: game.radius * 2, 
            height: game.radius * 2,
            marginLeft: -game.radius,
            marginTop: -game.radius
          }}
          // Вращаем саму орбиту бесконечно
          animate={{ rotate: 360 }}
          transition={{ duration: game.duration, repeat: Infinity, ease: "linear" }}
        >
          {/* Сама точка игры на орбите */}
          <div className="game-node">
            <div className="node-glow"></div>
            <span className="node-label">{game.name}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};