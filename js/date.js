(() => {
  "use strict";

  const form = document.querySelector(".form-group");
  const dateInput = document.getElementById("dateInput");

  if (!form || !dateInput) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!dateInput.value) {
      alert("Bản chưa chọn ngày kìa!");
      return;
    }

    sessionStorage.setItem("date", dateInput.value);
    window.location.href = "food.html";
  });
})();
