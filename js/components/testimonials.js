// Client reviews: the arrows switch the visible quote in a loop.
(() => {
  document.querySelectorAll("[data-testimonials]").forEach((block) => {
    const slides = [...block.querySelectorAll(".testimonial__slide")];
    let current = 0;

    const show = (index) => {
      slides[current].classList.remove("is-active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("is-active");
    };

    block.querySelector("[data-prev]").addEventListener("click", () => show(current - 1));
    block.querySelector("[data-next]").addEventListener("click", () => show(current + 1));
  });
})();
