// FAQ: one open answer at a time.
(() => {
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    const items = [...accordion.querySelectorAll("[data-faq-item]")];

    accordion.addEventListener("click", (event) => {
      const button = event.target.closest("[aria-expanded]");
      if (!button) return;
      const target = button.closest("[data-faq-item]");
      const open = !target.classList.contains("is-open");

      items.forEach((item) => {
        const active = item === target && open;
        item.classList.toggle("is-open", active);
        item.querySelector("[aria-expanded]").setAttribute("aria-expanded", String(active));
      });
    });
  });
})();
