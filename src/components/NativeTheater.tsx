import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Gamepad2,
  Maximize2,
  Minimize2,
  Pin,
  PinOff,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { GameEntry } from '../data/games';
import { SilverlineLogo } from './SilverlineLogo';

interface NativeTheaterProps {
  game: GameEntry;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const NativeTheater: React.FC<NativeTheaterProps> = ({
  game,
  onClose,
  onPrev,
  onNext,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isLoading, setIsLoading] = useState(game.embeddable);
  const [reloadSeed, setReloadSeed] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dockPinned, setDockPinned] = useState(true);
  const [dockVisible, setDockVisible] = useState(true);

  useEffect(() => {
    setIsLoading(game.embeddable);
    setReloadSeed(0);
    setShowControls(false);
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [game.id, game.embeddable]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (dockPinned) {
      setDockVisible(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setDockVisible(false);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [dockPinned, game.id]);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted frames
    }
  };

  const handleRestart = () => {
    setIsLoading(true);
    setReloadSeed((s) => s + 1);
    window.setTimeout(() => setIsLoading(false), 2600);
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
    try {
      iframeRef.current?.focus();
    } catch {
      // Ignore cross-origin focus restrictions
    }
  };

  return (
    <div
      ref={containerRef}
      className="theater-root"
      style={{ '--accent': game.accent, '--accent-rgb': game.accentRgb } as React.CSSProperties}
      onMouseMove={(e) => {
        if (!dockPinned && e.clientY < 68) {
          setDockVisible(true);
        }
      }}
    >
      {/* Top hover trigger strip when dock is auto-hidden */}
      {!dockPinned && !dockVisible && (
        <button
          type="button"
          className="theater-peek-pill"
          onClick={() => setDockVisible(true)}
          title="Mostrar barra de control"
        >
          <span className="status-dot" />
          <span>{game.title}</span>
          <span className="peek-hint">CONTROLES</span>
        </button>
      )}

      {/* Slim top tactical dock */}
      <header className={`theater-dock ${dockVisible ? 'is-visible' : 'is-hidden'}`}>
        <div className="dock-left">
          <SilverlineLogo compact />

          <button
            type="button"
            className="dock-btn dock-btn-primary"
            onClick={onClose}
            title="Volver a la Escena 3D (Esc)"
          >
            <ArrowLeft size={15} />
            <span>GALERÍA 3D</span>
          </button>

          <div className="dock-switcher">
            <button
              type="button"
              className="dock-icon-btn"
              onClick={onPrev}
              title="Juego anterior"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="dock-index">{game.index}</span>
            <button
              type="button"
              className="dock-icon-btn"
              onClick={onNext}
              title="Siguiente juego"
            >
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="dock-title-wrap">
            <span className="status-dot" />
            <span className="dock-title">{game.title}</span>
            <span className="dock-badge">
              {game.embeddable ? '100% NATIVO' : 'POLÍTICA ORIGEN'}
            </span>
          </div>
        </div>

        <div className="dock-right">
          <button
            type="button"
            className={`dock-btn ${showControls ? 'is-active' : ''}`}
            onClick={() => setShowControls((v) => !v)}
          >
            <Gamepad2 size={15} />
            <span>CONTROLES</span>
          </button>

          {game.embeddable && (
            <button
              type="button"
              className="dock-btn"
              onClick={handleRestart}
              title="Reiniciar juego"
            >
              <RotateCcw size={15} />
              <span className="hide-sm">REINICIAR</span>
            </button>
          )}

          <button
            type="button"
            className="dock-icon-btn"
            onClick={() => setDockPinned((v) => !v)}
            title={dockPinned ? 'Auto-ocultar barra' : 'Fijar barra'}
          >
            {dockPinned ? <Pin size={14} /> : <PinOff size={14} />}
          </button>

          <button
            type="button"
            className="dock-icon-btn"
            onClick={toggleFullscreen}
            title="Pantalla completa"
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        </div>
      </header>

      {/* Main 100% native game viewport */}
      <div className="theater-stage">
        {game.embeddable ? (
          <>
            <iframe
              key={`${game.id}-${reloadSeed}`}
              ref={iframeRef}
              src={game.directUrl}
              title={game.title}
              className="theater-iframe"
              onLoad={handleIframeLoad}
              allow="autoplay; fullscreen; gamepad; pointer-lock; accelerometer; gyroscope; clipboard-write; web-share"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {isLoading && (
              <div className="theater-boot">
                <div className="boot-ring" />
                <div className="boot-meta">
                  <span className="boot-kicker">CARGANDO ENTORNO NATIVO // {game.engine}</span>
                  <h3>{game.title}</h3>
                  <p>Haz clic dentro de la pantalla cuando cargue para capturar teclado y ratón.</p>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="theater-blocked">
            <div className="blocked-media">
              {game.trailerVideo ? (
                <video
                  src={game.trailerVideo}
                  poster={game.cover}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="blocked-video"
                />
              ) : (
                <img src={game.cover} alt={game.title} className="blocked-video" />
              )}
            </div>

            <div className="blocked-panel">
              <div className="blocked-badge">
                <ShieldAlert size={16} />
                <span>RESTRICCIÓN DE CABECERA DEL SERVIDOR</span>
              </div>
              <h2>{game.title}</h2>
              <p className="blocked-desc">{game.description}</p>
              <div className="blocked-notice">
                {game.embedNote}
              </div>
              <div className="blocked-actions">
                <button
                  type="button"
                  className="cta-primary"
                  onClick={() =>
                    window.open(
                      game.directUrl,
                      'quarantine_window',
                      'popup=yes,width=1360,height=820,noopener,noreferrer'
                    )
                  }
                >
                  <ExternalLink size={16} />
                  <span>ABRIR EN VENTANA DEDICADA</span>
                </button>
                <button type="button" className="cta-secondary" onClick={onClose}>
                  <ArrowLeft size={16} />
                  <span>VOLVER A LA GALERÍA 3D</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Slide-over controls & info panel */}
        {showControls && (
          <aside className="theater-controls-drawer">
            <div className="drawer-head">
              <span>MANUAL TÁCTICO</span>
              <span className="drawer-engine">{game.engine}</span>
            </div>
            <h4>{game.title}</h4>
            <p className="drawer-desc">{game.description}</p>

            <div className="drawer-keys">
              {game.controls.map((c) => (
                <div key={c.keys} className="key-row">
                  <kbd>{c.keys}</kbd>
                  <span>{c.action}</span>
                </div>
              ))}
            </div>

            <div className="drawer-tip">
              Si las teclas no responden dentro del juego, haz un clic sobre el lienzo del juego para enfocar el entorno WebGL.
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
