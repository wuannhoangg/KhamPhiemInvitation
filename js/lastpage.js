(() => {
  "use strict";

  const garden = document.getElementById("garden");
  const stars = document.getElementById("stars");
  const petals = document.getElementById("petals");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const flowerBlueprints = [
    { x: 9, height: 34, scale: 0.72, delay: 0.55, sway: 3.4, a: "#7e57c2", b: "#d1c4e9", center: "#fff59d" },
    { x: 20, height: 47, scale: 0.95, delay: 0.12, sway: 2.7, a: "#42a5f5", b: "#e3f2fd", center: "#ffe082" },
    { x: 32, height: 38, scale: 0.8, delay: 0.72, sway: 3.8, a: "#ab47bc", b: "#f3e5f5", center: "#fff59d" },
    { x: 46, height: 53, scale: 1.08, delay: 0.24, sway: 2.1, a: "#29b6f6", b: "#e1f5fe", center: "#fff176" },
    { x: 59, height: 42, scale: 0.86, delay: 0.84, sway: 3.2, a: "#ec407a", b: "#fce4ec", center: "#ffe082" },
    { x: 72, height: 50, scale: 1.0, delay: 0.42, sway: 2.5, a: "#5c6bc0", b: "#e8eaf6", center: "#fff59d" },
    { x: 84, height: 36, scale: 0.76, delay: 0.95, sway: 4.0, a: "#26c6da", b: "#e0f7fa", center: "#ffe082" },
    { x: 94, height: 44, scale: 0.84, delay: 0.62, sway: 3.1, a: "#7e57c2", b: "#ede7f6", center: "#fff59d" },
  ];

  function makeFlower(config) {
    const flower = document.createElement("div");
    flower.className = "flower-art";
    flower.style.setProperty("--x", `${config.x}%`);
    flower.style.setProperty("--stem-height", `${config.height}vh`);
    flower.style.setProperty("--flower-scale", config.scale);
    flower.style.setProperty("--bloom-delay", `${config.delay}s`);
    flower.style.setProperty("--sway", `${config.sway}deg`);
    flower.style.setProperty("--petal-a", config.a);
    flower.style.setProperty("--petal-b", config.b);
    flower.style.setProperty("--center", config.center);

    const stem = document.createElement("div");
    stem.className = "flower-art__stem";
    stem.innerHTML = `
      <span class="flower-art__leaf flower-art__leaf--left"></span>
      <span class="flower-art__leaf flower-art__leaf--right"></span>
    `;

    const blossom = document.createElement("div");
    blossom.className = "flower-art__blossom";

    for (let index = 0; index < 8; index += 1) {
      const petal = document.createElement("span");
      petal.className = "flower-art__petal";
      petal.style.setProperty("--angle", `${index * 45}deg`);
      blossom.appendChild(petal);
    }

    blossom.insertAdjacentHTML(
      "beforeend",
      '<span class="flower-art__halo"></span><span class="flower-art__center"></span>'
    );

    flower.append(stem, blossom);
    return flower;
  }

  function seedGarden() {
    const fragment = document.createDocumentFragment();
    flowerBlueprints.forEach((config) => fragment.appendChild(makeFlower(config)));
    garden.appendChild(fragment);
  }

  function seedStars() {
    const starCount = window.innerWidth < 700 ? 34 : 52;
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < starCount; index += 1) {
      const star = document.createElement("span");
      star.className = `star${Math.random() > 0.82 ? " star--glow" : ""}`;
      star.style.left = `${4 + Math.random() * 92}%`;
      star.style.top = `${4 + Math.random() * 64}%`;
      star.style.setProperty("--star-size", `${1 + Math.random() * 2.4}px`);
      star.style.setProperty("--duration", `${2.3 + Math.random() * 4.4}s`);
      star.style.setProperty("--delay", `${Math.random() * 4}s`);
      fragment.appendChild(star);
    }

    stars.appendChild(fragment);
  }

  function releasePetal() {
    if (reducedMotion || document.hidden || petals.childElementCount > 18) return;

    const petal = document.createElement("span");
    petal.className = "floating-petal";
    const size = 8 + Math.random() * 9;
    const startX = 8 + Math.random() * 84;
    const drift = -90 + Math.random() * 180;
    const duration = 6500 + Math.random() * 5000;

    petal.style.left = `${startX}%`;
    petal.style.top = `${-4 - Math.random() * 8}%`;
    petal.style.setProperty("--petal-size", `${size}px`);
    petals.appendChild(petal);

    const animation = petal.animate(
      [
        { transform: "translate3d(0, -10px, 0) rotate(0deg)", opacity: 0 },
        { opacity: 0.82, offset: 0.12 },
        { transform: `translate3d(${drift * 0.35}px, 46vh, 0) rotate(${180 + Math.random() * 160}deg)`, opacity: 0.72, offset: 0.55 },
        { transform: `translate3d(${drift}px, 108vh, 0) rotate(${430 + Math.random() * 260}deg)`, opacity: 0 },
      ],
      {
        duration,
        easing: "cubic-bezier(0.32, 0.02, 0.18, 1)",
        fill: "forwards",
      }
    );

    animation.addEventListener("finish", () => petal.remove(), { once: true });
  }

  function bindPointerParallax() {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    window.addEventListener(
      "pointermove",
      (event) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        document.documentElement.style.setProperty("--pointer-x", x.toFixed(3));
        document.documentElement.style.setProperty("--pointer-y", y.toFixed(3));
      },
      { passive: true }
    );
  }

  seedGarden();
  seedStars();
  bindPointerParallax();

  if (!reducedMotion) {
    for (let index = 0; index < 5; index += 1) {
      window.setTimeout(releasePetal, 900 + index * 680);
    }
    window.setInterval(releasePetal, 1250);
  }
})();
