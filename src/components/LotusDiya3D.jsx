import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import LotusDiyaFallback from './LotusDiyaFallback.jsx';

function createPetalGeometry(length = 1.15, width = 0.48, curl = 0.45) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width, length * 0.28, width * 0.85, length * 0.78, 0, length);
  shape.bezierCurveTo(-width * 0.85, length * 0.78, -width, length * 0.28, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = Math.min(Math.max(y / length, 0), 1);
    // Cup inward across width and curl gracefully outward along length
    const zCup = (x * x) * 0.65 - Math.sin(t * Math.PI * 0.88) * curl;
    pos.setZ(i, zCup);
  }
  geo.computeVertexNormals();
  return geo;
}

function createGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 245, 200, 0.95)');
  grad.addColorStop(0.28, 'rgba(255, 196, 80, 0.55)');
  grad.addColorStop(0.6, 'rgba(217, 122, 30, 0.16)');
  grad.addColorStop(1, 'rgba(217, 122, 30, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function LotusDiya3D({ pulseKey = 0, onReady }) {
  const containerRef = useRef(null);
  const pulseBoostRef = useRef(0);
  const onReadyRef = useRef(onReady);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    if (pulseKey > 0) {
      pulseBoostRef.current = 1.0;
    }
  }, [pulseKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!hasWebGL()) {
      setSupported(false);
      onReadyRef.current?.();
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setSupported(false);
      onReadyRef.current?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 2.75, 6.4);
    camera.lookAt(0, 0.25, 0);

    // Lighting — warm temple illumination (tuned for fast-compiling Phong shaders)
    const ambient = new THREE.AmbientLight(0xffe9c4, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1cc, 1.35);
    keyLight.position.set(3.2, 5.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 0.9);
    rimLight.position.set(-4, 2.5, -3);
    scene.add(rimLight);

    const flameLight = new THREE.PointLight(0xffa93a, 2.8, 7.5, 1.5);
    flameLight.position.set(0, 1.15, 0);
    scene.add(flameLight);

    // Root interactive group
    const root = new THREE.Group();
    root.position.y = -0.15;
    scene.add(root);

    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };

    // Brass pedestal saucer (MeshPhongMaterial compiles ~5x faster than PBR on mobile GPUs)
    const brassMat = track(
      new THREE.MeshPhongMaterial({
        color: 0xd4af37,
        specular: 0xfff0b8,
        shininess: 85,
        emissive: 0x2a1b04,
        emissiveIntensity: 0.25,
      })
    );
    const deepBrassMat = track(
      new THREE.MeshPhongMaterial({
        color: 0x8d6319,
        specular: 0xf2d480,
        shininess: 55,
        emissive: 0x1e1202,
        emissiveIntensity: 0.22,
      })
    );

    const baseGeo = track(new THREE.CylinderGeometry(1.55, 1.18, 0.24, 28));
    const base = new THREE.Mesh(baseGeo, deepBrassMat);
    base.position.y = -0.12;
    root.add(base);

    const rimGeo = track(new THREE.TorusGeometry(1.52, 0.055, 10, 36));
    const rim = new THREE.Mesh(rimGeo, brassMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.01;
    root.add(rim);

    // Inner oil bowl
    const bowlGeo = track(new THREE.CylinderGeometry(0.58, 0.36, 0.3, 22));
    const bowl = new THREE.Mesh(bowlGeo, brassMat);
    bowl.position.y = 0.16;
    root.add(bowl);

    const oilGeo = track(new THREE.CylinderGeometry(0.5, 0.5, 0.02, 20));
    const oilMat = track(
      new THREE.MeshPhongMaterial({
        color: 0xc26e12,
        emissive: 0x5c2604,
        emissiveIntensity: 0.5,
        specular: 0xffd27a,
        shininess: 95,
      })
    );
    const oil = new THREE.Mesh(oilGeo, oilMat);
    oil.position.y = 0.31;
    root.add(oil);

    // 3 concentric procedural Lotus Petal rings
    const outerMat = track(
      new THREE.MeshPhongMaterial({
        color: 0xa63c50,
        emissive: 0x2d070e,
        emissiveIntensity: 0.24,
        specular: 0xf4a8b6,
        shininess: 22,
        side: THREE.DoubleSide,
      })
    );
    const midMat = track(
      new THREE.MeshPhongMaterial({
        color: 0xd07080,
        emissive: 0x3b0f18,
        emissiveIntensity: 0.22,
        specular: 0xffc8d1,
        shininess: 28,
        side: THREE.DoubleSide,
      })
    );
    const innerMat = track(
      new THREE.MeshPhongMaterial({
        color: 0xe6be56,
        emissive: 0x593a06,
        emissiveIntensity: 0.3,
        specular: 0xfff3c4,
        shininess: 72,
        side: THREE.DoubleSide,
      })
    );

    const outerGeo = track(createPetalGeometry(1.18, 0.46, 0.42));
    const midGeo = track(createPetalGeometry(0.96, 0.38, 0.34));
    const innerGeo = track(createPetalGeometry(0.7, 0.28, 0.22));

    const addPetalRing = (count, geo, mat, radius, tiltX, y, angleOffset = 0) => {
      const group = new THREE.Group();
      for (let i = 0; i < count; i += 1) {
        const theta = (i / count) * Math.PI * 2 + angleOffset;
        const pivot = new THREE.Group();
        pivot.rotation.y = theta;

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(0, y, radius);
        mesh.rotation.x = tiltX;
        pivot.add(mesh);
        group.add(pivot);
      }
      root.add(group);
      return group;
    };

    const outerRing = addPetalRing(10, outerGeo, outerMat, 0.46, 1.24, 0.04, 0);
    const midRing = addPetalRing(8, midGeo, midMat, 0.44, 0.92, 0.11, Math.PI / 8);
    const innerRing = addPetalRing(8, innerGeo, innerMat, 0.38, 0.52, 0.17, Math.PI / 16);

    // Sculpted Flame (outer amber + inner white-gold core)
    const flamePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.14, 0.12),
      new THREE.Vector2(0.16, 0.28),
      new THREE.Vector2(0.1, 0.48),
      new THREE.Vector2(0.03, 0.68),
      new THREE.Vector2(0.0, 0.78),
    ];
    const flameGeo = track(new THREE.LatheGeometry(flamePoints, 16));
    const flameMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xffa62b,
        transparent: true,
        opacity: 0.92,
      })
    );
    const flameOuter = new THREE.Mesh(flameGeo, flameMat);
    flameOuter.position.y = 0.34;
    root.add(flameOuter);

    const coreGeo = track(new THREE.LatheGeometry(flamePoints, 12));
    const coreMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xfff6cf,
      })
    );
    const flameCore = new THREE.Mesh(coreGeo, coreMat);
    flameCore.scale.set(0.55, 0.62, 0.55);
    flameCore.position.y = 0.36;
    root.add(flameCore);

    // Soft additive halo sprite behind flame
    const glowTex = track(createGlowTexture());
    const glowMat = track(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.78,
      })
    );
    const glowSprite = new THREE.Sprite(glowMat);
    glowSprite.scale.set(2.3, 2.3, 1);
    glowSprite.position.set(0, 0.78, 0);
    root.add(glowSprite);

    // Floating golden pollen / akshata sparkles
    const particleCount = 46;
    const positions = new Float32Array(particleCount * 3);
    const seeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i += 1) {
      const r = 0.75 + Math.random() * 1.4;
      const a = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = 0.1 + Math.random() * 1.8;
      positions[i * 3 + 2] = Math.sin(a) * r;
      seeds[i] = Math.random() * Math.PI * 2;
    }
    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = track(
      new THREE.PointsMaterial({
        color: 0xf6df93,
        size: 0.065,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    root.add(particles);

    // Lightweight pointer drag-to-orbit state
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let targetPitch = 0.08;
    let currentPitch = 0.08;

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      root.rotation.y += dx * 0.01;
      velX = dx * 0.002;
      targetPitch = Math.min(Math.max(targetPitch + dy * 0.006, -0.18), 0.38);
    };

    const onPointerUp = (e) => {
      isDragging = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'pan-y';
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);

    // Resize observer for crisp layout
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Paint one warm-up frame on the next animation frame so mounting never stalls the current paint
    root.rotation.x = currentPitch;
    const warmFrame = window.requestAnimationFrame(() => {
      renderer.render(scene, camera);
      onReadyRef.current?.();
    });

    // Pause animation loop when scrolled off-screen to save battery & GPU
    let inView = false;
    let intersectionObserver;
    if ('IntersectionObserver' in window) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(container);
    } else {
      inView = true;
    }

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (!inView) return;

      const t = clock.getElapsedTime();

      if (!isDragging) {
        if (!prefersReduced) {
          root.rotation.y += 0.0038 + velX;
        } else {
          root.rotation.y += velX;
        }
        velX *= 0.94;
      }

      currentPitch += (targetPitch - currentPitch) * 0.08;
      root.rotation.x = currentPitch;

      // Gentle breathing lotus motion
      if (!prefersReduced) {
        outerRing.rotation.y = Math.sin(t * 0.35) * 0.04;
        midRing.rotation.y = Math.cos(t * 0.42) * 0.05;
        innerRing.rotation.y = Math.sin(t * 0.55) * 0.06;
      }

      // Decay Pushpa Vrishti golden glow pulse
      pulseBoostRef.current = Math.max(0, pulseBoostRef.current * 0.94);
      const boost = pulseBoostRef.current;

      // Flame flicker
      const flicker = prefersReduced
        ? 1
        : 1 + Math.sin(t * 8.5) * 0.06 + Math.sin(t * 14.3) * 0.04;
      flameOuter.scale.set(
        1 + Math.sin(t * 9) * 0.04 + boost * 0.22,
        flicker + boost * 0.32,
        1 + Math.cos(t * 8) * 0.04 + boost * 0.22
      );
      flameOuter.rotation.z = prefersReduced ? 0 : Math.sin(t * 6.2) * 0.06;
      flameCore.scale.set(
        0.55 + boost * 0.14,
        0.62 * flicker + boost * 0.18,
        0.55 + boost * 0.14
      );
      flameLight.intensity = 3.1 + Math.sin(t * 10) * 0.45 + boost * 2.4;
      glowSprite.scale.set(
        2.25 + Math.sin(t * 3.5) * 0.16 + boost * 1.15,
        2.25 + Math.sin(t * 3.5) * 0.16 + boost * 1.15,
        1
      );
      glowMat.opacity = Math.min(0.98, 0.72 + Math.sin(t * 3.5) * 0.08 + boost * 0.28);

      // Gentle rising sparkles
      if (!prefersReduced) {
        const attr = particleGeo.attributes.position;
        for (let i = 0; i < particleCount; i += 1) {
          let y = attr.getY(i) + 0.004 + boost * 0.015;
          if (y > 2.2) y = 0.08;
          const xShift = Math.sin(t * 0.7 + seeds[i]) * 0.002;
          attr.setY(i, y);
          attr.setX(i, attr.getX(i) + xShift);
        }
        attr.needsUpdate = true;
        particles.rotation.y = t * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(warmFrame);
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerUp);
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
    };
  }, []);

  if (!supported) {
    return (
      <LotusDiyaFallback
        pulse={pulseKey > 0}
        message="Showing crisp 2D lotus (WebGL unavailable on this device)"
      />
    );
  }

  return <div ref={containerRef} className="w-full h-full" aria-label="Interactive 3D Golden Lotus and Diya" />;
}
