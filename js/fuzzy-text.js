/* Horizontal scanline effect adapted from the user-supplied React Bits FuzzyText.
 * Accessible HTML is retained as the fallback; touch scrolling stays native.
 */
(() => {
  const hero = document.querySelector('.stage');
  const title = document.querySelector('#hero-title');
  if (!hero || !title) return;
  const options = { baseIntensity: 0.2, hoverIntensity: 0.5, fuzzRange: 30, fps: 30 };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = [];
  let visible = false, covered = false, frame = 0, resizeFrame = 0, lastFrame = 0, disposed = false;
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
    if (layer.element.tagName === 'EM' && hero.dataset.active === '2') {
      const gradient = context.createLinearGradient(0, 0, fontSize * .1, height);
      gradient.addColorStop(.1, '#fff0bc');
      gradient.addColorStop(.48, '#ff9ace');
      gradient.addColorStop(.94, '#cb86ff');
      context.fillStyle = gradient;
    } else {
      context.fillStyle = style.color;
    }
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
    if (!visible || covered || document.hidden || reduceMotion.matches || disposed) return;
    if (time - lastFrame >= 1000 / options.fps - .6) {
      for (const layer of layers) paint(layer, layer.hovering ? options.hoverIntensity : options.baseIntensity);
      lastFrame = time;
    }
    frame = requestAnimationFrame(run);
  }
  function syncAnimation() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (reduceMotion.matches) layers.forEach(layer => paint(layer, 0));
    else if (visible && !covered && !document.hidden && !disposed) frame = requestAnimationFrame(run);
  }
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    syncAnimation();
  });
  function scheduleMeasure() {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => { if (!disposed) layers.forEach(measure); });
  }
  const resize = new ResizeObserver(scheduleMeasure);
  const scene = new MutationObserver(() => {
    // A theme change affects the second line, even if its size hasn't changed.
    const name = layers.find(item => item.element.tagName === 'EM');
    if (name && !disposed) measure(name);
  });
  function syncDialogs() {
    covered = Boolean(document.querySelector('dialog[open]'));
    syncAnimation();
  }
  const overlays = new MutationObserver(syncDialogs);

  async function init() {
    await document.fonts.ready;
    if (disposed) return;
    title.querySelectorAll('.fuzzy-line').forEach(element => {
      const canvas = document.createElement('canvas');
      canvas.className = 'fuzzy-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      const context = canvas.getContext('2d');
      if (!context) return;
      const layer = { element, canvas, context, text: element.querySelector(".fuzzy-source").textContent, hovering: false };
      if (!measure(layer)) return;
      element.append(canvas);
      layers.push(layer);
      element.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') layer.hovering = true; }, events);
      element.addEventListener('pointerleave', () => { layer.hovering = false; }, events);
      element.addEventListener('pointerdown', () => { layer.hovering = true; }, events);
      element.addEventListener('pointerup', event => { layer.hovering = event.pointerType === 'mouse' && element.matches(':hover'); }, events);
      element.addEventListener('pointercancel', () => { layer.hovering = false; }, events);
      resize.observe(element);
    });
    observer.observe(title);
    scene.observe(hero, { attributes: true, attributeFilter: ['data-active'] });
    document.querySelectorAll('dialog').forEach(d => overlays.observe(d, { attributes: true, attributeFilter: ['open'] }));
    syncDialogs();
  }
  reduceMotion.addEventListener('change', syncAnimation, events);
  document.addEventListener('visibilitychange', syncAnimation, events);
  window.addEventListener('resize', scheduleMeasure, events);
  window.addEventListener('pagehide', event => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(resizeFrame);
    if (!event.persisted) {
      disposed = true;
      observer.disconnect();
      resize.disconnect();
      scene.disconnect();
      overlays.disconnect();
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
