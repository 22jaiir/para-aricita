// main.js - Animaciones y lógica sutil para Ari
window.addEventListener("DOMContentLoaded", () => {
  document.body.style.backgroundPosition = "center";
  setTimeout(() => {
    const card = document.querySelector(".card");
    if (card) card.style.boxShadow = "0 12px 36px 0 rgba(120, 80, 160, 0.13)";
  }, 600);

  // Animación de burbujas flotantes
  document.querySelectorAll(".bubble").forEach((bubble, i) => {
    bubble.animate(
      [
        { transform: "translateY(0) scale(1)" },
        { transform: `translateY(-${12 + i * 8}px) scale(${1.04 + i * 0.02})` },
      ],
      {
        duration: 8000 + i * 1200,
        direction: "alternate",
        iterations: Infinity,
        easing: "ease-in-out",
        delay: i * 900,
      },
    );
  });

  // Permitir pausar/reproducir tocando la tarjeta
  const card = document.querySelector(".card");
  const audio = document.getElementById("audio");
  if (card && audio) {
    card.addEventListener("click", (e) => {
      if (
        e.target.tagName.toLowerCase() === "audio" ||
        e.target.closest("audio")
      )
        return;
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
    });
  }
});
