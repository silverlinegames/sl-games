import React, { useState } from 'react';
import { Gamepad2, Play, X } from 'lucide-react';
import type { GameEntry } from '../data/games';

interface InspectModalProps {
  game: GameEntry;
  onClose: () => void;
  onLaunch: (game: GameEntry) => void;
}

export const InspectModal: React.FC<InspectModalProps> = ({
  game,
  onClose,
  onLaunch,
}) => {
  const [selectedShot, setSelectedShot] = useState<string | null>(null);
  const videoSrc = game.trailerVideo || game.clipVideo;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      style={{ '--accent': game.accent, '--accent-rgb': game.accentRgb } as React.CSSProperties}
    >
      <div className="inspect-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          title="Cerrar ficha"
        >
          <X size={18} />
        </button>

        <div className="inspect-media-col">
          <div className="inspect-viewport">
            {selectedShot ? (
              <img src={selectedShot} alt={game.title} className="inspect-media" />
            ) : videoSrc ? (
              <video
                src={videoSrc}
                poster={game.cover}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="inspect-media"
              />
            ) : (
              <img src={game.cover} alt={game.title} className="inspect-media" />
            )}
          </div>

          {game.screenshots.length > 0 && (
            <div className="inspect-thumbs">
              <button
                type="button"
                className={`thumb-btn ${selectedShot === null ? 'is-active' : ''}`}
                onClick={() => setSelectedShot(null)}
              >
                <img src={game.cover} alt="Tráiler" />
                <span>TRÁILER</span>
              </button>
              {game.screenshots.map((shot, i) => (
                <button
                  key={shot}
                  type="button"
                  className={`thumb-btn ${selectedShot === shot ? 'is-active' : ''}`}
                  onClick={() => setSelectedShot(shot)}
                >
                  <img src={shot} alt={`${game.title} captura ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="inspect-info-col">
          <div className="inspect-meta">
            <span className="meta-chip">{game.index} // {game.category.toUpperCase()}</span>
            <span className="meta-chip">{game.engine}</span>
          </div>

          <h2>{game.title}</h2>
          <p className="inspect-tagline">{game.tagline}</p>
          <p className="inspect-desc">{game.description}</p>

          <div className="inspect-controls-box">
            <div className="controls-label">
              <Gamepad2 size={14} />
              <span>MAPA DE CONTROLES</span>
            </div>
            <div className="controls-grid">
              {game.controls.map((c) => (
                <div key={c.keys} className="key-row">
                  <kbd>{c.keys}</kbd>
                  <span>{c.action}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="inspect-footer">
            <button
              type="button"
              className="cta-primary"
              onClick={() => onLaunch(game)}
            >
              <Play size={16} fill="currentColor" />
              <span>
                {game.embeddable ? 'INICIAR EN PANTALLA NATIVA' : 'ABRIR FICHA DE JUEGO'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
