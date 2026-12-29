import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { GameEntry } from '../data/games';

export type LayoutMode = 'arc' | 'orbit';

interface Stage3DProps {
  games: GameEntry[];
  activeIndex: number;
  layoutMode: LayoutMode;
  isWarping: boolean;
  isHidden: boolean;
  onSelectIndex: (index: number) => void;
  onLaunchGame: (game: GameEntry) => void;
}

interface MonolithNodes {
  group: THREE.Group;
  frameMat: THREE.MeshStandardMaterial;
  ledMat: THREE.MeshBasicMaterial;
  screenMat: THREE.MeshBasicMaterial;
  glowMat: THREE.MeshBasicMaterial;
  badgeMat: THREE.MeshBasicMaterial;
  baseColor: THREE.Color;
  gameIndex: number;
}

function createIndexBadgeTexture(indexText: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 96);
    ctx.fillStyle = 'rgba(10, 12, 16, 0.85)';
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(6, 6, 244, 84, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(34, 48, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 34px "JetBrains Mono", monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(`// ${indexText}`, 58, 50);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export const Stage3D: React.FC<Stage3DProps> = ({
  games,
  activeIndex,
  layoutMode,
  isWarping,
  isHidden,
  onSelectIndex,
  onLaunchGame,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    activeIndex,
    layoutMode,
    isWarping,
    isHidden,
    games,
    onSelectIndex,
    onLaunchGame,
  });

  stateRef.current = {
    activeIndex,
    layoutMode,
    isWarping,
    isHidden,
    games,
    onSelectIndex,
    onLaunchGame,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#06070a');
    scene.fog = new THREE.FogExp2('#06070a', 0.042);

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      120
    );
    camera.position.set(0, 0.7, 8.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting rig
    const ambientLight = new THREE.AmbientLight('#8fa4c4', 0.48);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.65);
    keyLight.position.set(4, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#38bdf8', 18, 28, 1.5);
    rimLight.position.set(-4.5, 3.2, -3.5);
    scene.add(rimLight);

    const heroSpot = new THREE.PointLight('#f59e0b', 22, 18, 1.6);
    heroSpot.position.set(0, 2.5, 4.5);
    scene.add(heroSpot);

    const underGlow = new THREE.PointLight('#f59e0b', 14, 14, 1.8);
    underGlow.position.set(0, -1.7, 1.5);
    scene.add(underGlow);

    // Custom architectural grid floor shader
    const floorUniforms = {
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color('#f59e0b') },
    };
    const floorGeo = new THREE.PlaneGeometry(110, 110, 1, 1);
    const floorMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: floorUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uAccent;
        varying vec3 vWorldPos;

        void main() {
          vec2 coord = vWorldPos.xz;
          vec2 gridMajor = abs(fract(coord * 0.5 - 0.5) - 0.5) / fwidth(coord * 0.5);
          float lineMajor = 1.0 - min(min(gridMajor.x, gridMajor.y), 1.0);

          vec2 gridMinor = abs(fract(coord * 2.0 - 0.5) - 0.5) / fwidth(coord * 2.0);
          float lineMinor = 1.0 - min(min(gridMinor.x, gridMinor.y), 1.0);

          float dist = length(coord - vec2(0.0, 0.5));
          float fade = exp(-dist * 0.085);
          float spot = exp(-length(coord - vec2(0.0, 0.8)) * 0.36);

          float pulse = 0.85 + 0.15 * sin(uTime * 1.6 - dist * 0.6);
          vec3 baseCol = vec3(0.07, 0.09, 0.13) * lineMinor * 0.45
                       + mix(vec3(0.18, 0.22, 0.30), uAccent, 0.45) * lineMajor * 0.85;
          vec3 glow = uAccent * spot * 0.28 * pulse;
          float alpha = clamp((lineMajor * 0.55 + lineMinor * 0.18 + spot * 0.35) * fade, 0.0, 0.92);
          gl_FragColor = vec4(baseCol + glow, alpha);
        }
      `,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.15;
    scene.add(floor);

    // Subtle background orbital ring monument
    const ringGeo = new THREE.TorusGeometry(11.5, 0.025, 12, 160);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#1e293b',
      transparent: true,
      opacity: 0.5,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.25;
    ring.position.set(0, 0.2, -3.5);
    scene.add(ring);

    // Atmospheric particle field
    const particleCount = 320;
    const pPositions = new Float32Array(particleCount * 3);
    const pSpeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 36;
      pPositions[i * 3 + 1] = (Math.random() - 0.2) * 14 - 1.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 3;
      pSpeeds[i] = 0.2 + Math.random() * 0.6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#cbd5e1',
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Build 3D monolith cartridges for current games
    const textureLoader = new THREE.TextureLoader();
    const monolithsGroup = new THREE.Group();
    scene.add(monolithsGroup);

    const monoliths: MonolithNodes[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    const disposables: { dispose: () => void }[] = [];

    const cardW = 3.84;
    const cardH = 2.16;
    const frameGeo = new THREE.BoxGeometry(cardW + 0.16, cardH + 0.16, 0.14);
    const screenGeo = new THREE.PlaneGeometry(cardW, cardH);
    const ledGeo = new THREE.BoxGeometry(cardW * 0.56, 0.036, 0.16);
    const glowPlaneGeo = new THREE.PlaneGeometry(cardW + 0.55, cardH + 0.55);
    const badgeGeo = new THREE.PlaneGeometry(0.88, 0.33);
    disposables.push(frameGeo, screenGeo, ledGeo, glowPlaneGeo, badgeGeo);

    const rebuildMonoliths = (gameList: GameEntry[]) => {
      while (monolithsGroup.children.length > 0) {
        monolithsGroup.remove(monolithsGroup.children[0]);
      }
      monoliths.length = 0;
      hitMeshes.length = 0;

      gameList.forEach((game, idx) => {
        const group = new THREE.Group();
        const baseColor = new THREE.Color(game.accent);

        const frameMat = new THREE.MeshStandardMaterial({
          color: '#11141b',
          metalness: 0.86,
          roughness: 0.24,
        });

        const frameMesh = new THREE.Mesh(frameGeo, frameMat);
        frameMesh.userData = { gameIndex: idx };
        group.add(frameMesh);
        hitMeshes.push(frameMesh);

        const tex = textureLoader.load(game.cover);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

        const screenMat = new THREE.MeshBasicMaterial({
          map: tex,
          color: '#ffffff',
          transparent: true,
          opacity: 1,
        });
        const screenMesh = new THREE.Mesh(screenGeo, screenMat);
        screenMesh.position.z = 0.075;
        screenMesh.userData = { gameIndex: idx };
        group.add(screenMesh);
        hitMeshes.push(screenMesh);

        // Soft backlight halo
        const glowMat = new THREE.MeshBasicMaterial({
          color: baseColor,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const glowMesh = new THREE.Mesh(glowPlaneGeo, glowMat);
        glowMesh.position.z = -0.09;
        group.add(glowMesh);

        // Bottom LED accent bar
        const ledMat = new THREE.MeshBasicMaterial({
          color: baseColor,
        });
        const ledMesh = new THREE.Mesh(ledGeo, ledMat);
        ledMesh.position.set(0, -cardH / 2 - 0.075, 0.02);
        group.add(ledMesh);

        // Top-left floating index badge
        const badgeTex = createIndexBadgeTexture(game.index, game.accent);
        const badgeMat = new THREE.MeshBasicMaterial({
          map: badgeTex,
          transparent: true,
          opacity: 0.95,
          depthWrite: false,
        });
        const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
        badgeMesh.position.set(-cardW / 2 + 0.42, cardH / 2 + 0.27, 0.06);
        group.add(badgeMesh);

        monolithsGroup.add(group);
        monoliths.push({
          group,
          frameMat,
          ledMat,
          screenMat,
          glowMat,
          badgeMat,
          baseColor,
          gameIndex: idx,
        });
      });
    };

    rebuildMonoliths(stateRef.current.games);

    // Interaction state
    let pointerX = 0;
    let pointerY = 0;
    let hoveredIndex = -1;
    let isDragging = false;
    let dragStartX = 0;
    let dragAccum = 0;
    let smoothScroll = stateRef.current.activeIndex;
    let lastGamesRef = stateRef.current.games;
    const currentAccent = new THREE.Color(
      stateRef.current.games[stateRef.current.activeIndex]?.accent ?? '#f59e0b'
    );

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerX = ndc.x;
      pointerY = ndc.y;
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointer(e);
      isDragging = true;
      dragStartX = e.clientX;
      dragAccum = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        dragStartX = e.clientX;
        dragAccum += Math.abs(dx);
        if (Math.abs(dx) > 42) {
          const step = dx > 0 ? -1 : 1;
          const total = stateRef.current.games.length;
          if (total > 0) {
            const next =
              (stateRef.current.activeIndex + step + total) % total;
            stateRef.current.onSelectIndex(next);
          }
          dragStartX = e.clientX;
        }
      }

      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        hoveredIndex = hits[0].object.userData.gameIndex as number;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredIndex = -1;
        renderer.domElement.style.cursor = isDragging ? 'grabbing' : 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = dragAccum < 8;
      isDragging = false;
      renderer.domElement.style.cursor = hoveredIndex >= 0 ? 'pointer' : 'grab';
      if (!wasClick) return;

      updatePointer(e);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.gameIndex as number;
        if (idx === stateRef.current.activeIndex) {
          const g = stateRef.current.games[idx];
          if (g) stateRef.current.onLaunchGame(g);
        } else {
          stateRef.current.onSelectIndex(idx);
        }
      }
    };

    let wheelCooldown = 0;
    const onWheel = (e: WheelEvent) => {
      if (stateRef.current.isHidden) return;
      const now = performance.now();
      if (now - wheelCooldown < 170) return;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 12) return;
      wheelCooldown = now;
      const total = stateRef.current.games.length;
      if (total === 0) return;
      const dir = delta > 0 ? 1 : -1;
      const next = (stateRef.current.activeIndex + dir + total) % total;
      stateRef.current.onSelectIndex(next);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (stateRef.current.isHidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      floorUniforms.uTime.value = elapsed;

      if (stateRef.current.games !== lastGamesRef) {
        lastGamesRef = stateRef.current.games;
        rebuildMonoliths(lastGamesRef);
        smoothScroll = stateRef.current.activeIndex;
      }

      const total = monoliths.length;
      const targetIdx = stateRef.current.activeIndex;

      // Shortest circular interpolation for smooth continuous feel
      if (total > 0) {
        let diff = targetIdx - smoothScroll;
        if (Math.abs(diff) > total / 2) {
          diff -= Math.sign(diff) * total;
        }
        smoothScroll += diff * Math.min(1, dt * 7.5);
        if (smoothScroll < 0) smoothScroll += total;
        if (smoothScroll >= total) smoothScroll -= total;
      }

      const activeGame = stateRef.current.games[targetIdx];
      if (activeGame) {
        const targetColor = new THREE.Color(activeGame.accent);
        currentAccent.lerp(targetColor, Math.min(1, dt * 5));
        heroSpot.color.copy(currentAccent);
        underGlow.color.copy(currentAccent);
        rimLight.color.copy(currentAccent);
        floorUniforms.uAccent.value.copy(currentAccent);
      }

      // Position monoliths in either Arc or 360 Orbit mode
      const isOrbit = stateRef.current.layoutMode === 'orbit';
      monoliths.forEach((m, idx) => {
        let offset = idx - smoothScroll;
        if (total > 1) {
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
        }

        const absOff = Math.abs(offset);
        const isHero = absOff < 0.45;
        const isHovered = hoveredIndex === idx;

        let targetX = 0;
        let targetY = 0;
        let targetZ = 0;
        let targetRotY = 0;

        if (isOrbit) {
          const angleStep = (Math.PI * 2) / Math.max(1, total);
          const theta = offset * angleStep;
          const radius = Math.max(5.6, total * 0.85);
          targetX = Math.sin(theta) * radius;
          targetZ = Math.cos(theta) * radius - radius + 1.25;
          targetY = Math.sin(elapsed * 1.15 + idx * 0.9) * 0.08 - absOff * 0.05;
          targetRotY = theta * 0.85;
        } else {
          // Dramatic sweeping curved gallery arc shifted right so left editorial HUD breathes cleanly
          targetX = offset * 4.35 + 1.15;
          targetZ = -Math.pow(absOff, 1.45) * 1.45 + (isHero ? 1.35 : 0);
          targetY =
            Math.sin(elapsed * 1.2 + idx * 1.1) * 0.08 -
            Math.min(absOff, 3) * 0.08;
          targetRotY = -offset * 0.32 - 0.14;
        }

        const warpPush =
          stateRef.current.isWarping && idx === targetIdx ? 2.6 : 0;

        m.group.position.x = THREE.MathUtils.lerp(
          m.group.position.x,
          targetX,
          dt * 8
        );
        m.group.position.y = THREE.MathUtils.lerp(
          m.group.position.y,
          targetY,
          dt * 8
        );
        m.group.position.z = THREE.MathUtils.lerp(
          m.group.position.z,
          targetZ + warpPush,
          dt * 8
        );

        const hoverTiltX = isHovered ? -pointerY * 0.09 : 0;
        const hoverTiltY = isHovered ? pointerX * 0.11 : 0;

        m.group.rotation.y = THREE.MathUtils.lerp(
          m.group.rotation.y,
          targetRotY + hoverTiltY,
          dt * 8
        );
        m.group.rotation.x = THREE.MathUtils.lerp(
          m.group.rotation.x,
          hoverTiltX,
          dt * 8
        );

        const baseScale = isHero ? 1.09 : Math.max(0.72, 0.94 - absOff * 0.08);
        const hoverBoost = isHovered ? 1.04 : 1.0;
        const s = baseScale * hoverBoost;
        m.group.scale.setScalar(
          THREE.MathUtils.lerp(m.group.scale.x, s, dt * 8)
        );

        const targetOpacity = isOrbit
          ? THREE.MathUtils.clamp(1.15 - absOff * 0.18, 0.35, 1)
          : THREE.MathUtils.clamp(1.15 - absOff * 0.24, 0.2, 1);

        m.screenMat.opacity = targetOpacity;
        m.badgeMat.opacity = isHero ? 1 : targetOpacity * 0.55;
        m.glowMat.opacity = isHero ? 0.28 : isHovered ? 0.18 : 0.04;
      });

      // Camera parallax & warp dive
      const camTargetZ = stateRef.current.isWarping ? 3.2 : 8.95;
      const camTargetX = stateRef.current.isWarping ? 1.15 : pointerX * 0.45;
      const camTargetY = stateRef.current.isWarping ? 0.05 : 0.42 + pointerY * 0.24;

      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        camTargetX,
        dt * (stateRef.current.isWarping ? 9 : 4)
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        camTargetY,
        dt * (stateRef.current.isWarping ? 9 : 4)
      );
      camera.position.z = THREE.MathUtils.lerp(
        camera.position.z,
        camTargetZ,
        dt * (stateRef.current.isWarping ? 10 : 5)
      );
      camera.lookAt(0.15, -0.05, 0);

      // Drift ambient particles
      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + dt * pSpeeds[i] * 0.22;
        if (y > 8) y = -2.2;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      ring.rotation.z = elapsed * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      disposables.forEach((d) => d.dispose());
      floorGeo.dispose();
      floorMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return <div ref={mountRef} className="stage-3d-canvas" />;
};
