/** Sur grand écran, la molette fait défiler la bande de photos sur le côté. */
export function defilerDeCote(bande) {
  const grandEcran = matchMedia('(min-width: 601px)');
  bande.addEventListener(
    'wheel',
    (event) => {
      if (!grandEcran.matches || event.ctrlKey) return;
      event.preventDefault();
      bande.scrollLeft += Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    },
    { passive: false },
  );
}
