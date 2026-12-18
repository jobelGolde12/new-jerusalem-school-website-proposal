// Motion (formerly Framer Motion), vanilla browser build. Content stays visible if this fails.
(() => {
  if (!window.Motion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { animate, inView, stagger } = window.Motion;
  const ease = [0.22, 1, 0.36, 1];

  // One entrance on load: fade and rise, nothing else.
  animate('[data-enter]', { opacity: [0, 1], y: [12, 0] }, { duration: 0.5, delay: stagger(0.06), ease });

  // The path to the school entrance draws once.
  animate('#pathReveal', { pathLength: [0, 1] }, { duration: 1.1, delay: 0.45, ease });

  // Sections below the fold fade in as they arrive.
  const below = [...document.querySelectorAll('[data-reveal]')]
    .filter((node) => node.getBoundingClientRect().top > window.innerHeight);
  below.forEach((node) => { node.style.opacity = '0'; });
  below.forEach((node) => {
    const stop = inView(node, () => {
      animate(node, { opacity: [0, 1], y: [12, 0] }, { duration: 0.45, ease });
      stop();
    }, { amount: 0.08 });
  });

  // The enrollment bars grow from the shared baseline when the chart arrives.
  const bars = [...document.querySelectorAll('.bar-fill')];
  bars.forEach((bar) => { bar.style.transform = 'scaleX(0)'; });
  const chart = document.querySelector('.chart-card');
  if (chart) {
    const stopBars = inView(chart, () => {
      animate(bars, { transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: 0.65, delay: stagger(0.04), ease });
      stopBars();
    }, { amount: 0.3 });
  }

  window.addEventListener('beforeprint', () => {
    below.forEach((node) => { node.style.opacity = '1'; node.style.transform = 'none'; });
    bars.forEach((bar) => { bar.style.transform = 'none'; });
  });
})();
