const dialog = document.querySelector(".lightbox");

if (dialog && typeof dialog.showModal === "function") {
  const image = dialog.querySelector(".lightbox-image");
  const caption = dialog.querySelector(".lightbox-caption");
  const closeButton = dialog.querySelector(".lightbox-close");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      const thumbnail = item.querySelector("img");
      image.src = item.href;
      image.alt = thumbnail.alt;
      caption.textContent = item.querySelector("strong").textContent;
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
