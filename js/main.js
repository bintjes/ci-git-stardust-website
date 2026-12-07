(() => {
  const dlg = document.getElementById("lightbox");
  const big = document.getElementById("lb-img");
  const thumbs = [...document.querySelectorAll("#gallery img")];
  let current = 0;

  const show = (i) => {
    current = (i + thumbs.length) % thumbs.length;
    big.src = thumbs[current].currentSrc || thumbs[current].src;
    big.alt = thumbs[current].alt;
  };

  thumbs.forEach((img, i) =>
    img.closest("button").addEventListener("click", () => {
      show(i);
      dlg.showModal();
    })
  );

  dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
  dlg.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
  dlg.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
  // clic en dehors de l'image = fermeture
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.classList.contains("lightbox__stage")) dlg.close();
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
})();
