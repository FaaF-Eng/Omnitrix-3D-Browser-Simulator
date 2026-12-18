/*
 * Omnitrix — Interactive 3D Simulator
 * Background Animation Demo
 * Developed by Fabio Teixeira
 *
 * A simplified demonstration of the particle network animation
 * used in the simulator's background.
 *
 * Built with vanilla JavaScript and the HTML5 Canvas API.
 *
 * Adapted from WebTopic's Particle Network Background.
 * https://www.webtopic.com/backgrounds/particle-network-background/
 */

// ===============================
// PARTICLE NETWORK
// ===============================

function initParticleNetwork(root) {

  const canvas = root.querySelector(
    ".wt-particle-network-background__canvas"
  );

  const ctx = canvas?.getContext("2d");

  if (!ctx) return;

  const styles = getComputedStyle(root);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const particles = [];

  let width = 0;
  let height = 0;
  let animationFrame = null;
  let pointer = null;

  // ===============================
  // CONFIGURATION
  // ===============================

  const getProperty = name =>
    parseFloat(styles.getPropertyValue(name)) || 0;

  const config = {
    radius: 1.6,
    opacity: 0.9,
    lineOpacity: 0.5,
    density: 250000,
    maxPixelRatio: 2
  };

  // ===============================
  // CANVAS RESOLUTION
  // ===============================

  function resizeCanvas() {

    const ratio = Math.min(
      window.devicePixelRatio || 1,
      config.maxPixelRatio
    );

    width = root.clientWidth;
    height = root.clientHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  }

  // ===============================
  // PARTICLE GENERATION
  // ===============================

  function createParticle() {

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.random() - 0.5,
      vy: Math.random() - 0.5
    };

  }

  function updateParticleCount() {

    const count = Math.max(
      0,
      Math.round(
        getProperty("--wt-count") *
        width *
        height /
        config.density
      )
    );

    while (particles.length < count) {
      particles.push(createParticle());
    }

    particles.length = count;

  }

  // ===============================
  // PARTICLE MOVEMENT
  // ===============================

  function updateParticle(particle, speed) {

    particle.x = (
      particle.x + particle.vx * speed + width
    ) % width;

    particle.y = (
      particle.y + particle.vy * speed + height
    ) % height;

  }

  // ===============================
  // PARTICLE RENDERING
  // ===============================

  function drawParticle(particle) {

    ctx.globalAlpha = config.opacity;

    ctx.beginPath();

    ctx.arc(
      particle.x,
      particle.y,
      config.radius,
      0,
      Math.PI * 2
    );

    ctx.fill();

  }

  // ===============================
  // PARTICLE CONNECTIONS
  // ===============================

  function drawConnections(distance) {

    if (distance <= 0) return;

    const points = pointer
      ? [...particles, pointer]
      : particles;

    const maxDistance = distance * distance;

    for (let i = 0; i < points.length; i++) {

      for (let j = i + 1; j < points.length; j++) {

        const a = points[i];
        const b = points[j];

        const dx = a.x - b.x;
        const dy = a.y - b.y;

        const squaredDistance = dx * dx + dy * dy;

        if (squaredDistance > maxDistance) continue;

        const opacity = 1 - Math.sqrt(squaredDistance) / distance;

        ctx.globalAlpha = opacity * config.lineOpacity;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

      }

    }

  }

  // ===============================
  // ANIMATION LOOP
  // ===============================

  function render() {

    const speed = getProperty("--wt-speed");
    const distance = getProperty("--wt-distance");

    updateParticleCount();

    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = styles.color;
    ctx.strokeStyle = styles.color;

    for (const particle of particles) {

      if (!reducedMotion.matches) {
        updateParticle(particle, speed);
      }

      drawParticle(particle);

    }

    drawConnections(distance);

    if (!reducedMotion.matches) {
      animationFrame = requestAnimationFrame(render);
    }

  }

  // ===============================
  // POINTER INTERACTION
  // ===============================

  function handlePointerMove(event) {

    const rect = root.getBoundingClientRect();

    pointer = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };

  }

  function handlePointerLeave() {
    pointer = null;
  }

  // ===============================
  // EVENT LISTENERS
  // ===============================

  function refresh() {

    cancelAnimationFrame(animationFrame);

    resizeCanvas();
    render();

  }

  const observer = new ResizeObserver(refresh);

  observer.observe(root);

  window.addEventListener("pointermove", handlePointerMove);
  document.addEventListener("pointerleave", handlePointerLeave);

  reducedMotion.addEventListener("change", refresh);

  // ===============================
  // INITIALIZATION
  // ===============================

  refresh();

  // ===============================
  // CLEANUP
  // ===============================

  return () => {

    cancelAnimationFrame(animationFrame);

    observer.disconnect();

    window.removeEventListener("pointermove", handlePointerMove);
    document.removeEventListener("pointerleave", handlePointerLeave);

    reducedMotion.removeEventListener("change", refresh);

  };

}

// ===============================
// BACKGROUND INITIALIZATION
// ===============================

document
  .querySelectorAll(".wt-particle-network-background")
  .forEach(initParticleNetwork);
