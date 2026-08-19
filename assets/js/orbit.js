/* ==========================================================================
   FORASCOM - TECHNOLOGIES ORBIT CINEMATIC ENGINE
   Scoped strictly to #tech-orbit-section
   ========================================================================== */

(function () {
  'use strict';

  const techOrbitData = [
    {
      id: "ai-rag",
      name: "AI / RAG",
      tag: "ARTIFICIAL INTELLIGENCE",
      ring: "inner",
      baseAngle: 280,
      desc: "نحوّل البيانات والمعرفة إلى حلول ذكية باستخدام الذكاء الاصطناعي وRAG وAI-powered applications.",
      keywords: ["AI", "RAG", "LLMs", "Vector Database"],
      icon: `<svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
      bigIcon: `<svg class="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`
    },
    {
      id: "power-platform",
      name: "Power Platform",
      tag: "MICROSOFT AUTOMATION",
      ring: "middle",
      baseAngle: 160,
      desc: "نبني حلول أعمال ذكية باستخدام Power Apps وPower Automate لرقمنة العمليات وتسريع الإنجاز.",
      keywords: ["Power Apps", "Power Automate", "Microsoft", "Dataverse"],
      icon: `<svg class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
      bigIcon: `<svg class="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`
    },
    {
      id: "n8n",
      name: "n8n",
      tag: "WORKFLOW AUTOMATION",
      ring: "outer",
      baseAngle: 30,
      desc: "أتمتة ذكية تربط الأدوات والعمليات معًا لبناء workflows أسرع وأكثر كفاءة.",
      keywords: ["Automation", "Workflows", "Integration", "Webhooks"],
      icon: `<svg class="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`,
      bigIcon: `<svg class="w-7 h-7 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`
    },
    {
      id: "fullstack-web",
      name: "Full-Stack Web",
      tag: "WEB DEVELOPMENT",
      ring: "outer",
      baseAngle: 150,
      desc: "نبني تجارب ويب حديثة وقابلة للتوسع تجمع بين الأداء العالي وتجربة المستخدم المتميزة.",
      keywords: ["React", "Frontend", "Backend", "Next.js"],
      icon: `<svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`,
      bigIcon: `<svg class="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`
    },
    {
      id: "cloud-apis",
      name: "Cloud & APIs",
      tag: "INFRASTRUCTURE & CLOUD",
      ring: "outer",
      baseAngle: 270,
      desc: "نربط الأنظمة والخدمات عبر APIs وحلول Cloud مرنة وقابلة للتوسع.",
      keywords: ["APIs", "Cloud", "Integration", "FastAPI"],
      icon: `<svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`,
      bigIcon: `<svg class="w-7 h-7 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`
    }
  ];

  let activeIndex = 0;
  let scrollRotation = 0;
  let idleRotation = 0;
  let isLocked = false;
  let lastTimestamp = 0;
  let autoCycleTimer = null;
  let animFrameId = null;

  function isReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getHubDimensions() {
    const hub = document.getElementById('tech-orbit-hub');
    if (!hub) return { size: 540, cx: 270, cy: 270, rInner: 105, rMiddle: 165, rOuter: 235 };

    const width = hub.offsetWidth || 540;
    const cx = width / 2;
    const cy = width / 2;

    if (width < 400) {
      // Mobile
      return { size: width, cx, cy, rInner: width * 0.20, rMiddle: width * 0.31, rOuter: width * 0.43 };
    } else if (width < 520) {
      // Tablet
      return { size: width, cx, cy, rInner: width * 0.20, rMiddle: width * 0.31, rOuter: width * 0.44 };
    }
    // Desktop
    return { size: width, cx, cy, rInner: 105, rMiddle: 165, rOuter: 235 };
  }

  /* Create and inject interactive technology nodes */
  function buildOrbitNodes() {
    const hub = document.getElementById('tech-orbit-hub');
    if (!hub) return;

    // Clean existing nodes
    const existingNodes = hub.querySelectorAll('.tech-orbit-node');
    existingNodes.forEach(n => n.remove());

    techOrbitData.forEach((tech, index) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = `tech-orbit-node ${index === 0 ? 'is-active' : ''}`;
      node.setAttribute('data-tech-id', tech.id);
      node.setAttribute('data-index', index);
      node.setAttribute('aria-label', `تقنية ${tech.name} - ${tech.tag}`);
      node.tabIndex = 0;

      node.innerHTML = `
        <span class="tech-orbit-node-icon">${tech.icon}</span>
        <span class="font-bold text-xs sm:text-sm text-slate-100">${tech.name}</span>
      `;

      // Hover, click, and keyboard listeners
      node.addEventListener('mouseenter', () => {
        selectTech(index, false);
      });

      node.addEventListener('click', () => {
        isLocked = true;
        selectTech(index, true);
      });

      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          isLocked = true;
          selectTech(index, true);
        }
      });

      hub.appendChild(node);
    });

    selectTech(0, false);
  }

  /* Update 2D positions of nodes based on total rotation */
  function renderOrbitPositions() {
    const hub = document.getElementById('tech-orbit-hub');
    if (!hub) return;

    const { cx, cy, rInner, rMiddle, rOuter } = getHubDimensions();
    const totalRotation = scrollRotation + idleRotation;

    const nodes = hub.querySelectorAll('.tech-orbit-node');
    nodes.forEach((node) => {
      const index = parseInt(node.getAttribute('data-index'), 10);
      const tech = techOrbitData[index];
      if (!tech) return;

      let r = rOuter;
      if (tech.ring === 'inner') r = rInner;
      else if (tech.ring === 'middle') r = rMiddle;

      const currentAngleDeg = (tech.baseAngle + totalRotation) % 360;
      const angleRad = (currentAngleDeg * Math.PI) / 180;

      const x = cx + r * Math.cos(angleRad);
      const y = cy + r * Math.sin(angleRad);

      // Depth scaling: nodes in lower half feel slightly closer
      const depthFactor = (Math.sin(angleRad) + 1) / 2; // 0 to 1
      const scale = node.classList.contains('is-active') ? 1.08 : (0.94 + depthFactor * 0.1);
      const opacity = node.classList.contains('is-active') ? 1 : (0.75 + depthFactor * 0.25);

      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
      node.style.opacity = opacity.toFixed(2);
    });
  }

  /* Smooth transition of the Left Dynamic Technology Detail Card */
  function selectTech(index, manualLock = false) {
    activeIndex = index;
    const tech = techOrbitData[index];
    if (!tech) return;

    // Update active node styling
    const allNodes = document.querySelectorAll('.tech-orbit-node');
    allNodes.forEach((n, idx) => {
      if (idx === index) {
        n.classList.add('is-active');
      } else {
        n.classList.remove('is-active');
      }
    });

    // Animate details card with smooth slide + fade
    const cardContent = document.getElementById('tech-orbit-card-content');
    const tagEl = document.getElementById('tech-orbit-tag');
    const bigIconEl = document.getElementById('tech-orbit-big-icon');
    const titleEl = document.getElementById('tech-orbit-title');
    const descEl = document.getElementById('tech-orbit-desc');
    const keywordsEl = document.getElementById('tech-orbit-keywords');

    if (!cardContent) return;

    if (typeof gsap !== 'undefined' && !isReducedMotion()) {
      gsap.to(cardContent, {
        opacity: 0,
        x: -12,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: () => {
          if (tagEl) tagEl.textContent = tech.tag;
          if (bigIconEl) bigIconEl.innerHTML = tech.bigIcon;
          if (titleEl) titleEl.textContent = tech.name;
          if (descEl) descEl.textContent = tech.desc;
          if (keywordsEl) {
            keywordsEl.innerHTML = tech.keywords
              .map(kw => `<span class="tech-orbit-keyword-pill">${kw}</span>`)
              .join('');
          }

          gsap.fromTo(cardContent, 
            { opacity: 0, x: 12 },
            { opacity: 1, x: 0, duration: 0.32, ease: 'power2.out' }
          );
        }
      });
    } else {
      if (tagEl) tagEl.textContent = tech.tag;
      if (bigIconEl) bigIconEl.innerHTML = tech.bigIcon;
      if (titleEl) titleEl.textContent = tech.name;
      if (descEl) descEl.textContent = tech.desc;
      if (keywordsEl) {
        keywordsEl.innerHTML = tech.keywords
          .map(kw => `<span class="tech-orbit-keyword-pill">${kw}</span>`)
          .join('');
      }
    }

    if (manualLock) {
      if (autoCycleTimer) clearInterval(autoCycleTimer);
    }
  }

  /* Continuous Animation Loop for Idle Rotation */
  function animationLoop(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    if (!isReducedMotion()) {
      // Rotate ~360 deg every 40 seconds (0.009 deg per ms)
      idleRotation = (idleRotation + delta * 0.009) % 360;
    }

    renderOrbitPositions();
    animFrameId = requestAnimationFrame(animationLoop);
  }

  /* Scroll-Driven Orbit Synchronization with GSAP ScrollTrigger */
  function initScrollDrivenOrbit() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    if (isReducedMotion()) return;

    const section = document.getElementById('tech-orbit-section');
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.2,
      onUpdate: (self) => {
        // Scroll rotates the entire orbit smoothly
        scrollRotation = self.progress * 240;
      }
    });
  }

  /* Animate subtle Traveling Particles along Concentric Rings */
  function initTravelingParticles() {
    if (isReducedMotion() || typeof gsap === 'undefined') return;

    const rings = [
      { id: 'tech-orbit-particle-outer', r: 'rOuter', speed: 6 },
      { id: 'tech-orbit-particle-middle', r: 'rMiddle', speed: 8 },
      { id: 'tech-orbit-particle-inner', r: 'rInner', speed: 5 }
    ];

    rings.forEach((item, idx) => {
      const particle = document.getElementById(item.id);
      if (!particle) return;

      const tracker = { angle: idx * 120 };

      gsap.to(tracker, {
        angle: tracker.angle + 360,
        duration: item.speed + idx * 2,
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          const dims = getHubDimensions();
          let r = dims.rOuter;
          if (item.r === 'rMiddle') r = dims.rMiddle;
          if (item.r === 'rInner') r = dims.rInner;

          const rad = (tracker.angle * Math.PI) / 180;
          const px = dims.cx + r * Math.cos(rad);
          const py = dims.cy + r * Math.sin(rad);

          particle.setAttribute('cx', px.toFixed(1));
          particle.setAttribute('cy', py.toFixed(1));
          particle.setAttribute('opacity', '0.75');
        }
      });
    });
  }

  /* Mouse Parallax on Desktop */
  function initMouseParallax() {
    if (window.innerWidth < 1024 || isReducedMotion() || typeof gsap === 'undefined') return;

    const section = document.getElementById('tech-orbit-section');
    const hub = document.getElementById('tech-orbit-hub');
    const glow = section ? section.querySelector('.tech-orbit-bg-glow') : null;

    if (!section || !hub) return;

    section.addEventListener('mousemove', (e) => {
      const rect = section.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(hub, {
        x: normX * 14,
        y: normY * 14,
        duration: 0.6,
        ease: 'power1.out'
      });

      if (glow) {
        gsap.to(glow, {
          x: normX * -18,
          y: normY * -18,
          duration: 0.8,
          ease: 'power1.out'
        });
      }
    });

    section.addEventListener('mouseleave', () => {
      gsap.to(hub, { x: 0, y: 0, duration: 0.8, ease: 'power2.out' });
      if (glow) gsap.to(glow, { x: 0, y: 0, duration: 0.8, ease: 'power2.out' });
    });
  }

  /* Auto Cycle timer if not locked by user */
  function startAutoCycle() {
    if (autoCycleTimer) clearInterval(autoCycleTimer);
    autoCycleTimer = setInterval(() => {
      if (document.hidden || isLocked) return;
      const nextIndex = (activeIndex + 1) % techOrbitData.length;
      selectTech(nextIndex, false);
    }, 4500);
  }

  /* Resize listener */
  let resizeTimer = null;
  function handleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildOrbitNodes();
      renderOrbitPositions();
    }, 150);
  }

  /* Initialization */
  function initTechOrbit() {
    buildOrbitNodes();
    initScrollDrivenOrbit();
    initTravelingParticles();
    initMouseParallax();
    startAutoCycle();

    if (animFrameId) cancelAnimationFrame(animFrameId);
    animFrameId = requestAnimationFrame(animationLoop);

    window.addEventListener('resize', handleResize, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTechOrbit);
  } else {
    initTechOrbit();
  }
})();
