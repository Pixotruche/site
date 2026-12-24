/** On wide screens, lets the mouse wheel scroll a horizontal strip sideways. */
export function scrollSideways(strip: HTMLElement) {
  const wide = matchMedia('(min-width: 601px)');
  strip.addEventListener(
    'wheel',
    (event) => {
      if (!wide.matches || event.ctrlKey) return;
      event.preventDefault();
      strip.scrollLeft += Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    },
    { passive: false },
  );
}
