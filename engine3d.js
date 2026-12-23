(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const EMERALD_LIGHTS = {
    core: 0x1e8a5e,
    coreEmissive: 0x0b3b27,
    gold: 0xd9b36c,
    lightA: 0xf4d38a,
    lightB: 0x45c48c,
    particle: 0xf0d28b
  };

  // --------------------------------------------------------------------------
  // 1. Scroll Progress Bar & Scroll-Reveal Observer
  // --------------------------------------------------------------------------
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // --------------------------------------------------------------------------
  // 2. Global Pointer Aura, Hero Spotlight & Touch Ripples
  // --------------------------------------------------------------------------
  const pointerAura = document.getElementById('pointerAura');
  const heroSection = document.getElementById('home');
  let auraTargetX = window.innerWidth * 0.65;
  let auraTargetY = window.innerHeight * 0.35;
  let auraX = auraTargetX;
  let auraY = auraTargetY;

  if (!prefersReducedMotion) {
    window.addEventListener('pointermove', (e) => {
      document.body.classList.add('has-pointer');
      auraTargetX = e.clientX;
      auraTargetY = e.clientY;
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
          const px = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
          const py = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
          heroSection.style.setProperty('--hero-mx', `${px.toFixed(1)}%`);
          heroSection.style.setProperty('--hero-my', `${py.toFixed(1)}%`);
        }
      }
    }, { passive: true });

    const animateAura = () => {
      auraX += (auraTargetX - auraX) * 0.12;
      auraY += (auraTargetY - auraY) * 0.12;
      if (pointerAura) {
        pointerAura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animateAura);
    };
    requestAnimationFrame(animateAura);

    window.addEventListener('pointerdown', (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      const ripple = document.createElement('span');
      ripple.className = 'touch-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 3. 3D Tilt & Specular Lighting Glare on Interactive Cards
  // --------------------------------------------------------------------------
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach((card) => {
    if (prefersReducedMotion) return;

    const handleMove = (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const clampedX = Math.max(0, Math.min(1, x));
      const clampedY = Math.max(0, Math.min(1, y));

      card.style.setProperty('--mx', `${(clampedX * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(clampedY * 100).toFixed(1)}%`);

      if (!isCoarsePointer) {
        const rotateY = (clampedX - 0.5) * 9;
        const rotateX = (0.5 - clampedY) * 9;
        card.classList.add('is-tilting');
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      }
    };

    const resetTilt = () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    };

    card.addEventListener('pointermove', handleMove, { passive: true });
    card.addEventListener('pointerleave', resetTilt);
    card.addEventListener('pointercancel', resetTilt);
  });

  // --------------------------------------------------------------------------
  // 4. Interactive 3D Hero Doctor Card + Three.js WebGL / Canvas3D Particles
  // --------------------------------------------------------------------------
  const stage = document.getElementById('hero3dStage');
  const canvas = document.getElementById('ayurveda3dCanvas');
  const stageCard = document.getElementById('stage3dCard');

  if (stage && stageCard && !prefersReducedMotion) {
    let cardRx = 0;
    let cardRy = 0;
    let draggingCard = false;
    let startX = 0;
    let startY = 0;

    stage.addEventListener('pointerdown', (e) => {
      draggingCard = true;
      startX = e.clientX;
      startY = e.clientY;
    });
    window.addEventListener('pointerup', () => {
      draggingCard = false;
      cardRx = 0;
      cardRy = 0;
      stageCard.style.transform = '';
    });
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      stageCard.style.setProperty('--sx', `${(nx * 100).toFixed(1)}%`);
      stageCard.style.setProperty('--sy', `${(ny * 100).toFixed(1)}%`);

      if (draggingCard) {
        cardRy = Math.max(-24, Math.min(24, (e.clientX - startX) * 0.16));
        cardRx = Math.max(-18, Math.min(18, (startY - e.clientY) * 0.16));
      } else {
        cardRy = (nx - 0.5) * 14;
        cardRx = (0.5 - ny) * 12;
      }
      stageCard.style.transform = `rotateX(${cardRx.toFixed(2)}deg) rotateY(${cardRy.toFixed(2)}deg) translateZ(14px)`;
    }, { passive: true });
    stage.addEventListener('pointerleave', () => {
      if (!draggingCard) stageCard.style.transform = '';
    });
  }

  function initThreeScene() {
    if (!stage || !canvas || typeof window.THREE === 'undefined') return false;

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, stage.clientWidth / Math.max(stage.clientHeight, 1), 0.1, 100);
    camera.position.set(0, 0.15, 7.1);

    const resize = () => {
      const w = stage.clientWidth;
      const h = Math.max(stage.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = EMERALD_LIGHTS;

    // Lighting rig
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const lightA = new THREE.PointLight(palette.lightA, 38, 18, 1.5);
    lightA.position.set(3.2, 2.8, 4.2);
    scene.add(lightA);

    const lightB = new THREE.PointLight(palette.lightB, 28, 18, 1.5);
    lightB.position.set(-3.4, -2.1, 3.2);
    scene.add(lightB);

    const rimLight = new THREE.DirectionalLight(0xfff1cf, 1.6);
    rimLight.position.set(0, 4, -4);
    scene.add(rimLight);

    // Root Mandala Group
    const mandala = new THREE.Group();
    scene.add(mandala);

    // Emerald Healing Crystal Core
    const coreMat = new THREE.MeshStandardMaterial({
      color: palette.core,
      emissive: palette.coreEmissive,
      emissiveIntensity: 0.9,
      roughness: 0.18,
      metalness: 0.35
    });
    const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), coreMat);
    mandala.add(coreMesh);

    // Sacred Golden Wireframe Shell
    const cageMat = new THREE.MeshBasicMaterial({
      color: palette.gold,
      wireframe: true,
      transparent: true,
      opacity: 0.52
    });
    const cageMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 0), cageMat);
    mandala.add(cageMesh);

    // Golden Metallic Material for Rings & Petals
    const goldMat = new THREE.MeshStandardMaterial({
      color: palette.gold,
      emissive: 0x3b2a0c,
      emissiveIntensity: 0.35,
      metalness: 0.86,
      roughness: 0.22
    });

    // Concentric Armillary Rings
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.042, 20, 96), goldMat);
    ring1.rotation.x = Math.PI * 0.28;
    mandala.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.28, 0.032, 18, 108), goldMat);
    ring2.rotation.y = Math.PI * 0.34;
    mandala.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.022, 16, 116), goldMat);
    ring3.rotation.x = -Math.PI * 0.22;
    ring3.rotation.y = Math.PI * 0.18;
    mandala.add(ring3);

    // 8 Radial Lotus Petals
    const petalGroup = new THREE.Group();
    const petalGeo = new THREE.ConeGeometry(0.24, 0.82, 5);
    for (let i = 0; i < 8; i += 1) {
      const angle = (i / 8) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeo, goldMat);
      petal.position.set(Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, 0);
      petal.rotation.z = angle - Math.PI / 2;
      petalGroup.add(petal);
    }
    mandala.add(petalGroup);

    // Orbiting Essence Spheres
    const orbGroup = new THREE.Group();
    const orbGeo = new THREE.SphereGeometry(0.11, 18, 18);
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2;
      const orb = new THREE.Mesh(orbGeo, i % 2 === 0 ? goldMat : coreMat);
      orb.position.set(Math.cos(angle) * 2.28, Math.sin(angle) * 1.1, Math.sin(angle) * 1.9);
      orbGroup.add(orb);
    }
    mandala.add(orbGroup);

    // Floating Prana Particles
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6.0;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: palette.particle,
      size: 0.06,
      transparent: true,
      opacity: 0.85
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Pointer / Touch Drag & Energy Burst State
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;
    let energyBoost = 0;

    stage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      energyBoost = 1.0;
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
    });

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerNormY = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      if (isDragging) {
        velY += (e.clientX - lastX) * 0.0085;
        velX += (e.clientY - lastY) * 0.0085;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    }, { passive: true });

    const clock = new THREE.Clock();

    const renderLoop = () => {
      requestAnimationFrame(renderLoop);
      if (document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      energyBoost *= 0.94;
      const speedMult = prefersReducedMotion ? 0 : 1 + energyBoost * 2.2;

      if (!prefersReducedMotion) {
        coreMesh.rotation.y += dt * 0.42 * speedMult;
        coreMesh.rotation.x += dt * 0.2 * speedMult;
        cageMesh.rotation.y -= dt * 0.28 * speedMult;
        petalGroup.rotation.z += dt * 0.16 * speedMult;
        ring1.rotation.z += dt * 0.34 * speedMult;
        ring2.rotation.x += dt * 0.27 * speedMult;
        ring3.rotation.y -= dt * 0.22 * speedMult;
        orbGroup.rotation.y += dt * 0.48 * speedMult;
        particles.rotation.y += dt * 0.05;
        particles.position.y = Math.sin(t * 0.4) * 0.12;
      }

      // Apply drag inertia + pointer parallax
      mandala.rotation.y += velY + (pointerNormX * 0.35 - mandala.rotation.y) * 0.025;
      mandala.rotation.x += velX + (pointerNormY * 0.22 - mandala.rotation.x) * 0.025;
      velX *= 0.92;
      velY *= 0.92;

      // Dynamic interactive light movement
      lightA.position.x = 2.8 + pointerNormX * 2.4 + Math.cos(t * 0.7) * 0.6;
      lightA.position.y = 2.2 + pointerNormY * 2.0 + Math.sin(t * 0.8) * 0.5;
      lightA.intensity = 38 + energyBoost * 24;

      // Scroll-reactive camera depth
      const scrollRatio = Math.min(1, window.scrollY / 700);
      camera.position.y = 0.15 - scrollRatio * 0.45;
      camera.position.z = 7.1 + scrollRatio * 0.65;

      renderer.render(scene, camera);
    };

    renderLoop();
    return true;
  }

  function initFallbackCanvas3D() {
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rotX = 0.35;
    let rotY = 0;
    let velY = 0.008;
    let isDragging = false;
    let lastX = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = stage.clientWidth * dpr;
      canvas.height = Math.max(stage.clientHeight, 1) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    stage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastX = e.clientX;
      velY = 0.05;
    });
    window.addEventListener('pointerup', () => { isDragging = false; });
    stage.addEventListener('pointermove', (e) => {
      if (isDragging) {
        velY = (e.clientX - lastX) * 0.004;
        lastX = e.clientX;
      }
    }, { passive: true });

    const pts = Array.from({ length: 70 }, (_, i) => ({
      a: (i / 70) * Math.PI * 2,
      r: 85 + (i % 4) * 32,
      y: (Math.random() - 0.5) * 180,
      s: 1.5 + (i % 3)
    }));

    const draw = () => {
      requestAnimationFrame(draw);
      if (document.hidden) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2 - 15;
      if (!prefersReducedMotion) {
        rotY += 0.007 + velY;
        velY *= 0.94;
      }

      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 165);
      grad.addColorStop(0, 'rgba(226, 192, 120, 0.36)');
      grad.addColorStop(0.5, 'rgba(30, 138, 94, 0.16)');
      grad.addColorStop(1, 'rgba(6, 29, 21, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 165, 0, Math.PI * 2);
      ctx.fill();

      [145, 112, 78].forEach((radius, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotY * (idx % 2 === 0 ? 0.5 : -0.6));
        ctx.scale(1, 0.45 + idx * 0.14);
        ctx.strokeStyle = idx === 1 ? 'rgba(127, 212, 151, 0.55)' : 'rgba(226, 192, 120, 0.72)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      pts.forEach((p) => {
        const angle = p.a + rotY;
        const x3 = Math.cos(angle) * p.r;
        const z3 = Math.sin(angle) * p.r;
        const scale = 320 / (320 + z3);
        const px = cx + x3 * scale;
        const py = cy + p.y * Math.cos(rotX) * scale;
        ctx.fillStyle = `rgba(240, 210, 139, ${(0.35 + scale * 0.45).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.s * scale, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    draw();
  }

  // Launch Three.js 3D Scene, or fallback automatically if unavailable
  window.addEventListener('DOMContentLoaded', () => {
    const started = initThreeScene();
    if (!started) initFallbackCanvas3D();
  });
})();

