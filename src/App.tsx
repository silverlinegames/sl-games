import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Eye,
  LayoutGrid,
  Orbit,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  GAME_CATEGORIES,
  GAMES,
  type GameCategory,
  type GameEntry,
} from './data/games';
import { Stage3D, type LayoutMode } from './components/Stage3D';
import { NativeTheater } from './components/NativeTheater';
import { InspectModal } from './components/InspectModal';
import { CatalogGrid3D } from './components/CatalogGrid3D';
import { SilverlineLogo } from './components/SilverlineLogo';
import { soundEngine } from './audio/soundEngine';

type ViewMode = 'stage3d' | 'catalog';

export const App: React.FC = () => {
  const [category, setCategory] = useState<GameCategory>('Todos');
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('stage3d');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('arc');
  const [playingGame, setPlayingGame] = useState<GameEntry | null>(null);
  const [inspectGame, setInspectGame] = useState<GameEntry | null>(null);
  const [isWarping, setIsWarping] = useState(false);
  const [audioOn, setAudioOn] = useState(false);

  const filteredGames = useMemo(() => {
    if (category === 'Todos') return GAMES;
    return GAMES.filter((g) => g.category === category);
  }, [category]);

  useEffect(() => {
    if (activeIndex >= filteredGames.length) {
      setActiveIndex(0);
    }
  }, [filteredGames.length, activeIndex]);

  const activeGame = filteredGames[activeIndex] ?? GAMES[0];

  const selectIndex = useCallback(
    (idx: number) => {
      if (idx === activeIndex) return;
      soundEngine.playTick();
      setActiveIndex(idx);
    },
    [activeIndex]
  );

  const stepGame = useCallback(
    (delta: number) => {
      const total = filteredGames.length;
      if (total === 0) return;
      const next = (activeIndex + delta + total) % total;
      selectIndex(next);
    },
    [activeIndex, filteredGames.length, selectIndex]
  );

  const launchGame = useCallback((game: GameEntry) => {
    setInspectGame(null);
    soundEngine.playLaunch();
    setIsWarping(true);
    window.setTimeout(() => {
      setPlayingGame(game);
      setIsWarping(false);
    }, 340);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (playingGame) {
        if (e.key === 'Escape') {
          setPlayingGame(null);
        }
        return;
      }
      if (inspectGame) {
        if (e.key === 'Escape') {
          setInspectGame(null);
        }
        return;
      }
      if (viewMode !== 'stage3d') return;

      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        stepGame(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        stepGame(-1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (activeGame) launchGame(activeGame);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGame, inspectGame, launchGame, playingGame, stepGame, viewMode]);

  const handleToggleAudio = () => {
    const next = soundEngine.toggle();
    setAudioOn(next);
  };

  const theaterSwitch = (delta: number) => {
    if (!playingGame) return;
    const idx = GAMES.findIndex((g) => g.id === playingGame.id);
    const next = (idx + delta + GAMES.length) % GAMES.length;
    setPlayingGame(GAMES[next]);
  };

  return (
    <div
      className="app-shell"
      style={
        {
          '--accent': activeGame.accent,
          '--accent-rgb': activeGame.accentRgb,
        } as React.CSSProperties
      }
    >
      {/* Full-viewport interactive 3D WebGL stage */}
      {viewMode === 'stage3d' && (
        <Stage3D
          games={filteredGames}
          activeIndex={activeIndex}
          layoutMode={layoutMode}
          isWarping={isWarping}
          isHidden={Boolean(playingGame)}
          onSelectIndex={selectIndex}
          onLaunchGame={launchGame}
        />
      )}

      {/* Architectural top navigation bar */}
      <header className="top-bar">
        <div className="brand-cluster">
          <SilverlineLogo />
          <span className="telemetry-pill">
            WEBGL 2.0 · {filteredGames.length} TÍTULOS
          </span>
        </div>

        <nav className="category-strip" aria-label="Filtrar por categoría">
          {GAME_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-pill ${category === cat ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.playTick();
                setCategory(cat);
                setActiveIndex(0);
              }}
            >
              {cat}
            </button>
          ))}
        </nav>

        <div className="mode-cluster">
          {viewMode === 'stage3d' && (
            <div className="segmented-control" title="Geometría espacial 3D">
              <button
                type="button"
                className={layoutMode === 'arc' ? 'is-active' : ''}
                onClick={() => {
                  soundEngine.playTick();
                  setLayoutMode('arc');
                }}
              >
                <Box size={14} />
                <span>ARCO</span>
              </button>
              <button
                type="button"
                className={layoutMode === 'orbit' ? 'is-active' : ''}
                onClick={() => {
                  soundEngine.playTick();
                  setLayoutMode('orbit');
                }}
              >
                <Orbit size={14} />
                <span>ÓRBITA</span>
              </button>
            </div>
          )}

          <div className="segmented-control">
            <button
              type="button"
              className={viewMode === 'stage3d' ? 'is-active' : ''}
              onClick={() => {
                soundEngine.playTick();
                setViewMode('stage3d');
              }}
            >
              <CircleDot size={14} />
              <span>ESCENA 3D</span>
            </button>
            <button
              type="button"
              className={viewMode === 'catalog' ? 'is-active' : ''}
              onClick={() => {
                soundEngine.playTick();
                setViewMode('catalog');
              }}
            >
              <LayoutGrid size={14} />
              <span>CATÁLOGO</span>
            </button>
          </div>

          <button
            type="button"
            className={`audio-btn ${audioOn ? 'is-active' : ''}`}
            onClick={handleToggleAudio}
            title={audioOn ? 'Silenciar sintetizador espacial' : 'Activar audio espacial'}
          >
            {audioOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </header>

      {/* Editorial 3D HUD overlay */}
      {viewMode === 'stage3d' && !playingGame && (
        <>
          <main className="stage-hud-left">
            <div className="hud-kicker">
              <span className="hud-index">{activeGame.index}</span>
              <span className="hud-divider">/</span>
              <span className="hud-cat">{activeGame.category.toUpperCase()}</span>
              <span className="hud-engine">{activeGame.engine}</span>
            </div>

            <h1 className="hud-title">{activeGame.title}</h1>
            <p className="hud-tagline">{activeGame.tagline}</p>
            <p className="hud-desc">{activeGame.description}</p>

            <div className="hud-keycaps">
              {activeGame.controls.slice(0, 3).map((ctrl) => (
                <div key={ctrl.keys} className="keycap-chip">
                  <kbd>{ctrl.keys}</kbd>
                  <span>{ctrl.action}</span>
                </div>
              ))}
            </div>

            <div className="hud-actions">
              <button
                type="button"
                className="cta-primary"
                onClick={() => launchGame(activeGame)}
              >
                <Play size={16} fill="currentColor" />
                <span>
                  {activeGame.embeddable
                    ? 'JUGAR EN PANTALLA NATIVA'
                    : 'ABRIR FICHA Y TRAILER'}
                </span>
              </button>
              <button
                type="button"
                className="cta-secondary"
                onClick={() => setInspectGame(activeGame)}
              >
                <Eye size={16} />
                <span>TRÁILER &amp; CONTROLES</span>
              </button>
            </div>
          </main>

          {/* Bottom kinetic filmstrip scrubber */}
          <footer className="bottom-scrubber">
            <button
              type="button"
              className="step-arrow"
              onClick={() => stepGame(-1)}
              aria-label="Juego anterior"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="scrubber-track">
              {filteredGames.map((g, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={g.id}
                    type="button"
                    className={`scrubber-slot ${isActive ? 'is-active' : ''}`}
                    onClick={() => selectIndex(idx)}
                    style={{ '--slot-accent': g.accent } as React.CSSProperties}
                    title={`${g.index} · ${g.title}`}
                  >
                    <img src={g.cover} alt={g.title} />
                    <span className="slot-idx">{g.index}</span>
                    <span className="slot-label">{g.title}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="step-arrow"
              onClick={() => stepGame(1)}
              aria-label="Siguiente juego"
            >
              <ChevronRight size={18} />
            </button>

            <div className="scrubber-hints">
              <span>← → NAVEGAR</span>
              <span>ARRASTRA EN 3D</span>
              <span>ENTER JUGAR</span>
            </div>
          </footer>
        </>
      )}

      {/* Alternative 3D-tilted catalog view */}
      {viewMode === 'catalog' && !playingGame && (
        <CatalogGrid3D
          games={filteredGames}
          onLaunch={launchGame}
          onInspect={setInspectGame}
        />
      )}

      {/* Inspection modal */}
      {inspectGame && !playingGame && (
        <InspectModal
          game={inspectGame}
          onClose={() => setInspectGame(null)}
          onLaunch={launchGame}
        />
      )}

      {/* 100% Native In-Page Game Theater */}
      {playingGame && (
        <NativeTheater
          game={playingGame}
          onClose={() => setPlayingGame(null)}
          onPrev={() => theaterSwitch(-1)}
          onNext={() => theaterSwitch(1)}
        />
      )}
    </div>
  );
};

export default App;
