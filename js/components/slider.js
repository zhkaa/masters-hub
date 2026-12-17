// Horizontal slider: the arrows scroll a native scroll-snap track.
(() => {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const track = slider.querySelector("[data-track]");
    const prev = slider.querySelector("[data-prev]");
    const next = slider.querySelector("[data-next]");

    const setState = (button, enabled) => {
      button.setAttribute("aria-disabled", String(!enabled));
      button.classList.toggle("arrow-button--primary", enabled);
    };

    const update = () => {
      const end = track.scrollWidth - track.clientWidth;
      setState(prev, track.scrollLeft > 2);
      setState(next, track.scrollLeft < end - 2);
    };

    const move = (direction) => {
      const [first, second] = track.children;
      const step = second.offsetLeft - first.offsetLeft;
      track.scrollBy({ left: direction * step, behavior: "smooth" });
    };

    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
})();
