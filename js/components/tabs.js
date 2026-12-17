// Filters the master cards by the tags listed in data-tags.
(() => {
  const tabs = [...document.querySelectorAll("[data-tab]")];
  const cards = [...document.querySelectorAll("[data-masters] > [data-tags]")];

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.toggle("is-active", item === tab);
        item.setAttribute("aria-pressed", String(item === tab));
      });
      cards.forEach((card) => {
        card.hidden = !card.dataset.tags.split(" ").includes(tab.dataset.tab);
      });
      tab.scrollIntoView({ block: "nearest", inline: "center" });
    });
  });
})();
