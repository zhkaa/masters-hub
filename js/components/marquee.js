// Hero photos: repeat the set so that the strip can loop without gaps.
(() => {
  const track = document.querySelector("[data-marquee]");
  if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const set = [...track.children];
  for (let copy = 0; copy < 2; copy += 1) {
    track.append(...set.map((item) => item.cloneNode(true)));
  }
  track.classList.add("is-running");
})();
