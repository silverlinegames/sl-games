export type GameCategory =
  | 'Todos'
  | 'Conducción'
  | 'Acción & Vuelo'
  | 'Deportes'
  | 'Exploración';

export interface GameControl {
  keys: string;
  action: string;
}

export interface GameEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<GameCategory, 'Todos'>;
  directUrl: string;
  sourceUrl: string;
  embeddable: boolean;
  embedNote?: string;
  cover: string;
  trailerVideo?: string;
  clipVideo?: string;
  screenshots: string[];
  accent: string;
  accentRgb: string;
  tagline: string;
  description: string;
  engine: string;
  controls: GameControl[];
}

export const GAME_CATEGORIES: GameCategory[] = [
  'Todos',
  'Conducción',
  'Acción & Vuelo',
  'Deportes',
  'Exploración',
];

export const GAMES: GameEntry[] = [
  {
    id: 'strada-passo-sera',
    index: '01',
    title: 'STRADA — Passo Sera',
    subtitle: '24 km de ruta alpina hasta la costa italiana',
    category: 'Conducción',
    directUrl: 'https://strada-passo-sera.lexn8.chatgpt.site/',
    sourceUrl: 'https://vibegamer.io/es/game/strada-passo-sera',
    embeddable: true,
    cover: './covers/strada-passo-sera.webp',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/e5efaeb1-7e21-4058-967b-cbfaceda44e9-strada-passo-sera-trailer.mp4',
    clipVideo: 'https://cdn.vibegamer.io/clips/strada-passo-sera-8s.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/908f841b-34d3-4384-b516-7293c09e5542-strada-passo-sera-shot-1.webp',
      'https://cdn.vibegamer.io/submissions/f1f0b7d8-7e41-4dc9-869a-7728e1afb248-strada-passo-sera-shot-2.webp',
      'https://cdn.vibegamer.io/submissions/92b35b9e-9b2a-4262-8d21-af8203dde751-strada-passo-sera-shot-3.webp',
    ],
    accent: '#f59e0b',
    accentRgb: '245, 158, 11',
    tagline: 'Lago di Sera → Bosco Verde · Turismo Alpino 3D',
    description:
      'Sal de Lago di Sera y recorre 24 km de puertos alpinos, bosques y curvas cerradas hasta la costa italiana. Controla la trazada y el freno antes de cada horquilla mientras alternas cámaras en tiempo real.',
    engine: 'WEBGL 3D',
    controls: [
      { keys: 'W / ↑', action: 'Acelerar' },
      { keys: 'S / ↓', action: 'Frenar / Marcha atrás' },
      { keys: 'A / D', action: 'Girar dirección' },
      { keys: 'C', action: 'Cambiar cámara' },
    ],
  },
  {
    id: 'meridian-drive',
    index: '02',
    title: 'Meridian Drive',
    subtitle: 'Cupé azul por las carreteras de Kitano y Kasumi',
    category: 'Conducción',
    directUrl: 'https://meridian-drive.basicdough1.chatgpt.site/',
    sourceUrl: 'https://vibegamer.io/es/game/meridian-drive',
    embeddable: true,
    cover: './covers/meridian-drive.webp',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/a61565fc-328b-4e10-b534-05501259b6b7-meridian-drive-trailer.mp4',
    clipVideo: 'https://cdn.vibegamer.io/clips/meridian-drive-8s.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/6e4fcffa-6232-432f-b630-3b1dfbdb6c1f-meridian-drive-shot-1.webp',
      'https://cdn.vibegamer.io/submissions/f931cea7-62b3-4e72-8ae4-1be822b26a11-meridian-drive-shot-2.webp',
      'https://cdn.vibegamer.io/submissions/301baea4-e685-4cb7-8759-aef4ff794d6f-meridian-drive-shot-3.webp',
    ],
    accent: '#38bdf8',
    accentRgb: '56, 189, 248',
    tagline: 'Kitano → Valle de Kasumi · Conducción Libre',
    description:
      'Rodea tu BMW M8 azul, súbete al volante y explora siete zonas conectadas desde las calles del pueblo de Kitano hasta las carreteras panorámicas del valle de Kasumi con vista interior de salpicadero.',
    engine: 'THREE.JS',
    controls: [
      { keys: 'W A S D', action: 'Conducir y dirigir' },
      { keys: 'E', action: 'Entrar / Salir del vehículo' },
      { keys: 'C', action: 'Alternar vista cabina / exterior' },
      { keys: 'ESPACIO', action: 'Freno de mano' },
    ],
  },
  {
    id: 'minus-34',
    index: '03',
    title: '−34°',
    subtitle: 'Rally invernal nocturno en primera persona',
    category: 'Conducción',
    directUrl: 'https://imperatoranton.github.io/severny-les/minus-34.html',
    sourceUrl: 'https://vibegamer.io/es/game/minus-34',
    embeddable: true,
    cover: './covers/minus-34.webp',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/559f67c6-8df9-4a13-81fb-733d5893038b-minus-34-trailer.mp4',
    clipVideo: 'https://cdn.vibegamer.io/clips/minus-34-8s.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/09eea1ba-aead-4cfb-a101-5eec2f809394-minus-34-shot-1.webp',
      'https://cdn.vibegamer.io/submissions/f31d4684-8803-4ede-959f-cf355fe074be-minus-34-shot-2.webp',
      'https://cdn.vibegamer.io/submissions/5d997bdb-87a2-4073-a4d9-a8dc68a2ecea-minus-34-shot-3.webp',
    ],
    accent: '#22d3ee',
    accentRgb: '34, 211, 238',
    tagline: 'Severny Les · Rally Nocturno Bajo Cero',
    description:
      'Ponte al volante de un cupé clásico de los 90 atravesando un bosque de pinos nevado a −34 °C. Incluye modo Rally sin fin procedural, Sprint contrarreloj de 2,5 km y equipo estéreo Pioneer con acústica de cabina.',
    engine: 'WEBGL 3D',
    controls: [
      { keys: 'W A S D / ↑↓←→', action: 'Acelerar, frenar y contravolante' },
      { keys: 'H', action: 'Ocultar / mostrar HUD' },
      { keys: 'V', action: 'Grabar pasada' },
      { keys: 'R', action: 'Reiniciar tramo al instante' },
    ],
  },
  {
    id: 'browser-gp',
    index: '04',
    title: 'Browser GP',
    subtitle: 'Fórmula de alta velocidad en circuito de seis coches',
    category: 'Conducción',
    directUrl: 'https://f1.honkpop.com/',
    sourceUrl: 'https://vibegamer.io/es/game/browser-gp',
    embeddable: true,
    cover: './covers/browser-gp.jpg',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/1a1b7a09-89b0-4d5d-b673-10adf3d08ea6-browser-gp-trailer.mp4',
    clipVideo: 'https://cdn.vibegamer.io/clips/browser-gp-8s.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/385e9325-842b-4484-8053-91007e164783-browser-gp-shot-1.jpg',
      'https://cdn.vibegamer.io/submissions/84a5a90f-da26-4784-b81d-7907ce49b717-browser-gp-shot-2.jpg',
      'https://cdn.vibegamer.io/submissions/09e642c1-d05b-4ccd-8dd0-8c7ab6c8dd70-browser-gp-shot-3.jpg',
    ],
    accent: '#ef4444',
    accentRgb: '239, 68, 68',
    tagline: 'Gran Premio 3D · 6 Monoplazas en Pista',
    description:
      'Gestiona la transferencia de pesos, suelta el acelerador al atacar los pianos y vuelve a dar gas a la salida en duelos rueda a rueda contra otros cinco monoplazas con ayudas configurables.',
    engine: 'THREE.JS',
    controls: [
      { keys: 'W / ↑', action: 'Acelerador' },
      { keys: 'S / ↓', action: 'Freno' },
      { keys: 'A / D / ← →', action: 'Dirección de precisión' },
      { keys: 'R', action: 'Volver a pista' },
    ],
  },
  {
    id: 'viper-11',
    index: '05',
    title: 'VIPER 11',
    subtitle: 'Simulador de combate aéreo supersónico en red',
    category: 'Acción & Vuelo',
    directUrl: 'https://viperoneone.com/',
    sourceUrl: 'https://vibegamer.io/es/game/viper-11',
    embeddable: true,
    cover: './covers/viper-11.jpg',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/0ec1440d-55c0-4a38-a4ea-355159d3c462-viper-11-trailer.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/5f62bb1f-4ef9-411b-9c89-47cb8217deb6-viper-11-shot-1.jpg',
      'https://cdn.vibegamer.io/submissions/9037920e-2f90-416d-b394-d99900b59ac4-viper-11-shot-2.jpg',
      'https://cdn.vibegamer.io/submissions/5a50fef1-124a-4bf4-91b9-9031da5ea278-viper-11-shot-3.jpg',
    ],
    accent: '#60a5fa',
    accentRgb: '96, 165, 250',
    tagline: 'F-16 · F-35C · Super Hornet · Dogfight Online',
    description:
      'Toma los mandos de un F-16, F-35C o F/A-18 Super Hornet directamente en el navegador y participa en combates aéreos en tiempo real contra pilotos de todo el mundo en un mismo cielo compartido.',
    engine: 'WEBGL FLIGHT',
    controls: [
      { keys: 'RATÓN / W S A D', action: 'Cabeceo, alabeo y guiñada' },
      { keys: 'SHIFT / CTRL', action: 'Postcombustión / Aerofreno' },
      { keys: 'CLIC IZQ / ESPACIO', action: 'Cañón / Lanzar misil' },
      { keys: 'F / C', action: 'Bengalas / Vista cabina' },
    ],
  },
  {
    id: 'quarantine',
    index: '06',
    title: 'Quarantine',
    subtitle: 'Supervivencia táctica con cámara corporal',
    category: 'Acción & Vuelo',
    directUrl: 'https://patch.gg/play/blendi/quarantine',
    sourceUrl: 'https://vibegamer.io/es/game/quarantine',
    embeddable: false,
    embedNote:
      'El servidor patch.gg aplica la política de seguridad "Content-Security-Policy: frame-ancestors \'self\'", por lo que los navegadores bloquean su incrustación en iframe de terceros.',
    cover: './covers/quarantine.webp',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/507f0592-2bce-4d56-98ad-deee992d7bc4-quarantine-trailer.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/00094229-ef1f-4bc4-ba16-43ca9203a055-quarantine-shot-1.jpg',
      'https://cdn.vibegamer.io/submissions/052c285a-904b-435c-bee2-218319b99afc-quarantine-shot-2.jpg',
      'https://cdn.vibegamer.io/submissions/c78c0f95-5e58-436b-b08f-e5adc20e1357-quarantine-shot-3.jpg',
    ],
    accent: '#4ade80',
    accentRgb: '74, 222, 128',
    tagline: 'Bodycam Horror · Cooperativo 1–4 Jugadores',
    description:
      'Explora un edificio sellado a oscuras a través de tu cámara corporal. Solo el haz de tu linterna ilumina pasillos infestados de zombis mientras gestionas munición, energía y puertas en solitario o en escuadrón.',
    engine: 'BODYCAM 3D',
    controls: [
      { keys: 'W A S D', action: 'Movimiento táctico' },
      { keys: 'RATÓN', action: 'Apuntar y disparar' },
      { keys: 'F / R', action: 'Linterna / Recargar' },
      { keys: 'E', action: 'Interactuar / Abrir puertas' },
    ],
  },
  {
    id: 'openw',
    index: '07',
    title: 'Terra Viva',
    subtitle: 'Exploración 3D de mundo abierto con físicas Rapier',
    category: 'Exploración',
    directUrl: 'https://silverlinegames.github.io/openw/',
    sourceUrl: 'https://silverlinegames.github.io/openw/',
    embeddable: true,
    cover: './covers/terra-viva.jpg',
    screenshots: [],
    accent: '#10b981',
    accentRgb: '16, 185, 129',
    tagline: 'Valle del Eco · Mundo Abierto & Físicas Rapier3D',
    description:
      'Explora un valle tridimensional vivo generado con cielo atmosférico dinámico, cascadas, agua reflectante, hierba procedural movida por el viento y físicas Rapier3D con catálogo modular.',
    engine: 'RAPIER 3D',
    controls: [
      { keys: 'W A S D', action: 'Explorar el terreno' },
      { keys: 'RATÓN', action: 'Rotar cámara libre' },
      { keys: 'ESPACIO / SHIFT', action: 'Saltar / Esprintar' },
      { keys: 'CLIC', action: 'Interactuar con el entorno' },
    ],
  },
  {
    id: 'radgoll-soccer',
    index: '08',
    title: 'Ragdoll Soccer 3D',
    subtitle: 'Estadio 8 vs 8 con físicas ragdoll y controles FIFA',
    category: 'Deportes',
    directUrl: 'https://silverlinegames.github.io/radgoll-soccer/',
    sourceUrl: 'https://silverlinegames.github.io/radgoll-soccer/',
    embeddable: true,
    cover: './covers/ragdoll-soccer.jpg',
    screenshots: [],
    accent: '#84cc16',
    accentRgb: '132, 204, 22',
    tagline: 'FC Edition · 8v8 Online P2P & Modo Carrera',
    description:
      'Partidos de fútbol 8 contra 8 con físicas ragdoll impredecibles, animaciones 3D completas, bots IA, modo Carrera & Club, vestuario con cartas Ultimate y soporte para mando de consola.',
    engine: 'WEBGL SPORTS',
    controls: [
      { keys: 'W A S D / ←→↑↓', action: 'Desplazar jugador' },
      { keys: 'ESPACIO / A', action: 'Pase / Seleccionar' },
      { keys: 'D / X', action: 'Disparo potente' },
      { keys: 'SHIFT / Q', action: 'Esprintar / Cambio de jugador' },
    ],
  },
  {
    id: 'rocket-ball',
    index: '09',
    title: 'Rocket Ball',
    subtitle: 'Fútbol acrobático con bólidos propulsados por cohete',
    category: 'Deportes',
    directUrl: 'https://axcgamestudios.github.io/ra1/',
    sourceUrl: 'https://axcgamestudios.github.io/ra1/',
    embeddable: true,
    cover: './covers/rocket-ball.jpg',
    screenshots: [],
    accent: '#fb923c',
    accentRgb: '251, 146, 60',
    tagline: 'Drive Hard. Fly High. Own the Field.',
    description:
      'Conduce a toda velocidad, activa el turbo aéreo y realiza acrobacias en el estadio para encajar un balón gigante en la portería rival con motor físico en tiempo real y comentarista.',
    engine: 'ARENA PHYSICS',
    controls: [
      { keys: 'W A S D / ↑↓←→', action: 'Conducir y rotar en el aire' },
      { keys: 'SHIFT / CLIC IZQ', action: 'Turbo propulsor' },
      { keys: 'ESPACIO / CLIC DER', action: 'Salto / Esquiva aérea' },
      { keys: 'C', action: 'Cámara al balón' },
    ],
  },
  {
    id: 'blind-crest',
    index: '10',
    title: 'Blind Crest',
    subtitle: 'Superbike en primera persona contra el rival n.º 27',
    category: 'Conducción',
    directUrl: 'https://blind-crest.zavrenn.workers.dev/',
    sourceUrl: 'https://vibegamer.io/es/game/blind-crest',
    embeddable: true,
    cover: './covers/blind-crest.webp',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/b7771c3b-d560-4403-9014-81e71fa43c44-blind-crest-trailer.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/e99c7cfe-4390-4ae5-9554-8ab46cc9a414-blind-crest-shot-1.webp',
      'https://cdn.vibegamer.io/submissions/1c421364-0b61-497d-b611-6fe56ed55aad-blind-crest-shot-2.webp',
      'https://cdn.vibegamer.io/submissions/daddf9bb-f8c6-4222-8d15-4ddede2ae47c-blind-crest-shot-3.webp',
    ],
    accent: '#3b82f6',
    accentRgb: '59, 130, 246',
    tagline: 'Superbike Onboard · 1,87 km a más de 250 km/h',
    description:
      'Ponte detrás de la cúpula de una superbike azul eléctrico en una carrera de carretera de 1,87 km por calles de piedra y acantilados costeros. Simulación física a 180 Hz con inclinación, hundimiento en frenada y duelo directo contra el rival n.º 27.',
    engine: 'THREE.JS R188',
    controls: [
      { keys: 'W / ↑', action: 'Dar gas a fondo' },
      { keys: 'S / ↓', action: 'Frenar antes de curva' },
      { keys: 'A / D / ← →', action: 'Inclinar y trazar vértice' },
      { keys: 'R', action: 'Reiniciar al instante' },
    ],
  },
  {
    id: 'fjord-flight',
    index: '11',
    title: 'Fjord Flight',
    subtitle: 'Vuelo sin fin en hidroavión sobre los fiordos de Noruega',
    category: 'Acción & Vuelo',
    directUrl: 'https://starknightt.github.io/fjord-flight/',
    sourceUrl: 'https://vibegamer.io/es/game/fjord-flight',
    embeddable: true,
    cover: './covers/fjord-flight.jpg',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/ae60f4d0-581a-4f19-a100-7c0c31f603a7-fjord-flight-trailer.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/3f41787e-4857-46e7-8b79-ce74113be4bb-fjord-flight-shot-1.jpg',
      'https://cdn.vibegamer.io/submissions/b0454eba-5060-4046-871d-dadcdbc7ab48-fjord-flight-shot-2.jpg',
      'https://cdn.vibegamer.io/submissions/bf6ee164-c34d-432a-9952-9e4cc4fb136c-fjord-flight-shot-5.jpg',
    ],
    accent: '#fbbf24',
    accentRgb: '251, 191, 36',
    tagline: 'Noruega al Amanecer · Hidroavión Infinito',
    description:
      'Vuela sin fin en hidroavión entre acantilados monumentales, cascadas y aguas reflectantes como un espejo mientras el sol asciende sobre los fiordos noruegos.',
    engine: 'WEBGL FLIGHT',
    controls: [
      { keys: 'W S A D / ↑↓←→', action: 'Cabeceo y alabeo del hidroavión' },
      { keys: 'SHIFT / ESPACIO', action: 'Potencia / Estabilizar' },
      { keys: 'RATÓN', action: 'Control de vuelo y cámara' },
    ],
  },
  {
    id: 'rem-blong',
    index: '12',
    title: 'Rem Blong',
    subtitle: 'Descenso MTB sin frenos por cuatro montañas de Indonesia',
    category: 'Deportes',
    directUrl: 'https://sepeda.wesharingapp.com/',
    sourceUrl: 'https://vibegamer.io/es/game/rem-blong',
    embeddable: true,
    cover: './covers/rem-blong.jpg',
    trailerVideo:
      'https://cdn.vibegamer.io/submissions/0effba8a-139d-44d2-a8c4-2cc11569d106-rem-blong-trailer.mp4',
    screenshots: [
      'https://cdn.vibegamer.io/submissions/57f3c92d-b8da-470d-a10c-b276c75c2154-rem-blong-shot-1.jpg',
      'https://cdn.vibegamer.io/submissions/c2c7cc87-048f-479f-a203-f198cfa4db8a-rem-blong-shot-2.jpg',
      'https://cdn.vibegamer.io/submissions/d96e836e-dee7-44a8-967a-83e5aa288321-rem-blong-shot-3.jpg',
    ],
    accent: '#f97316',
    accentRgb: '249, 115, 22',
    tagline: '4 Montañas Reales · Downhill MTB Contrarreloj',
    description:
      'Su nombre significa «se acabaron los frenos» en indonesio. Elige una de cuatro montañas reales de Indonesia, personaliza bicicleta y casco, y lánzate cuesta abajo hasta la base controlando saltos, velocidad y altitud.',
    engine: 'THREE.JS',
    controls: [
      { keys: 'W / S', action: 'Pedalear / Frenar (si te atreves)' },
      { keys: 'A / D', action: 'Girar manillar' },
      { keys: 'ESPACIO / SHIFT', action: 'Saltar / Agacharse' },
      { keys: 'C / R', action: 'Cambiar cámara / Reiniciar' },
    ],
  },
];
