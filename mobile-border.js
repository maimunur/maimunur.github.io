/* Light up the card border while the card is near the middle of the screen. */
(() => {
  if (!window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const cards = document.querySelectorAll('.motion-card');
  if (!('IntersectionObserver' in window)) { cards.forEach(c => c.classList.add('rim-live')); return; }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('rim-live', e.isIntersecting));
  }, { rootMargin: '-30% -8% -30% -8%' });
  cards.forEach(c => observer.observe(c));
})();
