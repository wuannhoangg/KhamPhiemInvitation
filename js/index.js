(() => {
  "use strict";

  const noButton = document.getElementById("noButton");
  const yesButton = document.getElementById("yesButton");

  if (!noButton || !yesButton) return;

  noButton.addEventListener("click", () => {
    const currentFontSize = Number.parseFloat(getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentFontSize + 10}px`;
  });
})();
