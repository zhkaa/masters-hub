// Portfolio dialog: plays data-video when it is set, otherwise shows the cover.
(() => {
  const dialog = document.querySelector("[data-player]");
  if (!dialog) return;
  const media = dialog.querySelector("[data-player-media]");
  const name = dialog.querySelector("[data-player-name]");

  document.querySelectorAll("[data-play]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".talent");
      const cover = card.querySelector("img");
      const { video } = button.dataset;
      const element = document.createElement(video ? "video" : "img");

      element.src = video || cover.src;
      if (video) {
        Object.assign(element, { controls: true, autoplay: true, poster: cover.src });
      } else {
        element.alt = "";
      }
      media.replaceChildren(element);
      name.textContent = card.querySelector(".talent__name").textContent;
      dialog.showModal();
    });
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-player-close]")) dialog.close();
  });
  dialog.addEventListener("close", () => media.replaceChildren());
})();
