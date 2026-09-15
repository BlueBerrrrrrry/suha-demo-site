/* Horizontal scanline effect adapted from the user-supplied React Bits FuzzyText.
 * Accessible HTML is retained as the fallback; touch scrolling stays native.
 */
(() => {
  const hero = document.querySelector('.hero');
  const title = document.querySelector('#hero-title');
  if (!hero || !title) return;
  const options = { baseIntensity: 0.2, hoverIntensity: 0.5, fuzzRange: 30, fps: 30 };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = [];
  let visible = true, frame = 0, resizeFrame = 0, lastFrame = 0, disposed = false;
  const controller = new AbortController();
  const events = { signal: controller.signal };

  function paint(layer, intensity) {
    const { context, source, dpr, width, height, margin } = layer;
    context.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
    if (!intensity) {
      context.drawImage(source, Math.round((margin - 4) * dpr), 0);
      return;
    }
    // Shift each one-CSS-pixel row randomly, as in the supplied FuzzyText.
    for (let row = 0; row < height; row++) {
      const y = Math.round(row * dpr);
      const rowHeight = Math.min(Math.round((row + 1) * dpr) - y, source.height - y);
      if (rowHeight <= 0) continue;
      const dx = Math.floor(intensity * (Math.random() - 0.5) * options.fuzzRange);
      context.drawImage(source, 0, y, width, rowHeight,
        Math.round((margin - 4 + dx) * dpr), y, width, rowHeight);
    }
  }

  function measure(layer) {
    const style = getComputedStyle(layer.element);
    const rect = layer.element.getBoundingClientRect();
    const fontSize = parseFloat(style.fontSize);
    const spacing = parseFloat(style.letterSpacing) || 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const height = Math.ceil(rect.height);
    const margin = options.fuzzRange + 6;
    const source = document.createElement('canvas');
    source.width = Math.ceil((rect.width + 8) * dpr);
    source.height = Math.ceil(height * dpr);
    const context = source.getContext('2d');
    if (!context) return false;
    context.scale(dpr, dpr);
    context.font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
    context.fillStyle = style.color;
    context.textBaseline = 'alphabetic';
    const metrics = context.measureText(layer.text);
    const ascent = metrics.actualBoundingBoxAscent || fontSize * 0.85;
    const descent = metrics.actualBoundingBoxDescent || fontSize * 0.1;
    const baseline = (height - ascent - descent) / 2 + ascent;
    let x = 4;
    for (const character of layer.text) {
      context.fillText(character, x, baseline);
      x += context.measureText(character).width + spacing;
    }
    layer.canvas.width = Math.ceil((rect.width + margin * 2) * dpr);
    layer.canvas.height = Math.ceil(height * dpr);
    layer.canvas.style.width = `${rect.width + margin * 2}px`;
    layer.canvas.style.height = `${height}px`;
    layer.canvas.style.left = `${-margin}px`;
    Object.assign(layer, { source, dpr, width: source.width, height, margin });
    paint(layer, reduceMotion.matches ? 0 : options.baseIntensity);
    layer.element.classList.add('fuzzy-ready');
    return true;
  }

  function run(time) {
    frame = 0;
    if (!visible || document.hidden || reduceMotion.matches || disposed) return;
    if (time - lastFrame >= 1000 / options.fps) {
      for (const layer of layers) paint(layer, layer.hovering ? options.hoverIntensity : options.baseIntensity);
      lastFrame = time;
    }
    frame = requestAnimationFrame(run);
  }
  function syncAnimation() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (reduceMotion.matches) layers.forEach(layer => paint(layer, 0));
    else if (visible && !document.hidden && !disposed) frame = requestAnimationFrame(run);
  }
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    syncAnimation();
  });
  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => { layers.forEach(measure); });
  });

  async function init() {
    await document.fonts.ready;
    if (disposed) return;
    title.querySelectorAll('.fuzzy-line').forEach(element => {
      const canvas = document.createElement('canvas');
      canvas.className = 'fuzzy-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      const context = canvas.getContext('2d');
      if (!context) return;
      const layer = { element, canvas, context, text: element.textContent, hovering: false };
      if (!measure(layer)) return;
      element.append(canvas);
      layers.push(layer);
      element.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') layer.hovering = true; }, events);
      element.addEventListener('pointerleave', () => { layer.hovering = false; }, events);
      element.addEventListener('pointerdown', () => { layer.hovering = true; }, events);
      element.addEventListener('pointerup', () => { layer.hovering = false; }, events);
      element.addEventListener('pointercancel', () => { layer.hovering = false; }, events);
      resize.observe(element);
    });
    observer.observe(hero);
    syncAnimation();
  }
  reduceMotion.addEventListener('change', syncAnimation, events);
  document.addEventListener('visibilitychange', syncAnimation, events);
  window.addEventListener('resize', () => { layers.forEach(measure); }, events);
  window.addEventListener('pagehide', event => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(resizeFrame);
    if (!event.persisted) {
      disposed = true;
      observer.disconnect();
      resize.disconnect();
      controller.abort();
    }
  }, events);
  window.addEventListener('pageshow', syncAnimation, events);
  init().catch(() => {
    disposed = true;
    cancelAnimationFrame(frame);
    layers.forEach(layer => layer.element.classList.remove('fuzzy-ready'));
  });
})();
