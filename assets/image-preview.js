(() => {
  "use strict";
  const dialog = document.querySelector("#screenshot-preview");
  if (!dialog) return;
  const image = dialog.querySelector(".preview-image");
  const caption = dialog.querySelector(".preview-caption");
  let trigger;

  document.querySelectorAll("[data-image-preview]").forEach(button => {
    button.addEventListener("click", () => {
      const thumbnail = button.querySelector("img");
      if (!thumbnail) return;
      trigger = button;
      image.src = thumbnail.currentSrc || thumbnail.src;
      image.alt = thumbnail.alt;
      caption.textContent = thumbnail.alt;
      dialog.showModal();
      document.body.classList.add("preview-open");
    });
  });

  dialog.querySelector(".preview-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("preview-open");
    trigger?.focus();
  });
})();
