import React, { useState } from 'react';
import { Eye, Play } from 'lucide-react';
import type { GameEntry } from '../data/games';

interface CatalogGrid3DProps {
  games: GameEntry[];
  onLaunch: (game: GameEntry) => void;
  onInspect: (game: GameEntry) => void;
}

const TiltCard: React.FC<{
  game: GameEntry;
  onLaunch: (game: GameEntry) => void;
  onInspect: (game: GameEntry) => void;
}> = ({ game, onLaunch, onInspect }) => {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  return (
    <article
      className="vault-card"
      style={
        {
          '--accent': game.accent,
          '--accent-rgb': game.accentRgb,
          transform: hovered
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        } as React.CSSProperties
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
      }}
      onMouseMove={handleMove}
    >
      <div className="vault-card-media" onClick={() => onLaunch(game)}>
        <img src={game.cover} alt={game.title} loading="lazy" />
        {hovered && (game.clipVideo || game.trailerVideo) && (
          <video
            src={game.clipVideo || game.trailerVideo}
            autoPlay
            loop
            muted
            playsInline
            className="vault-card-video"
          />
        )}
        <div className="vault-card-index">
          <span>{game.index}</span>
        </div>
        <div className="vault-card-engine">{game.engine}</div>
        <div className="vault-card-play">
          <Play size={20} fill="currentColor" />
          <span>JUGAR NATIVO</span>
        </div>
      </div>

      <div className="vault-card-body">
        <div className="vault-card-cat">{game.category}</div>
        <h3>{game.title}</h3>
        <p>{game.subtitle}</p>
        <div className="vault-card-actions">
          <button
            type="button"
            className="vault-btn-play"
            onClick={() => onLaunch(game)}
          >
            <Play size={14} fill="currentColor" />
            <span>INICIAR</span>
          </button>
          <button
            type="button"
            className="vault-btn-info"
            onClick={() => onInspect(game)}
            title="Ver tráiler y controles"
          >
            <Eye size={14} />
            <span>FICHA</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const CatalogGrid3D: React.FC<CatalogGrid3DProps> = ({
  games,
  onLaunch,
  onInspect,
}) => {
  return (
    <section className="vault-grid-shell">
      <div className="vault-grid">
        {games.map((g) => (
          <TiltCard
            key={g.id}
            game={g}
            onLaunch={onLaunch}
            onInspect={onInspect}
          />
        ))}
      </div>
    </section>
  );
};
