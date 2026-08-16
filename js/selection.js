(() => {
  "use strict";

  const form = document.querySelector(".selection-form");
  if (!form) return;

  const storageKey = form.dataset.storageKey;
  const inputs = Array.from(form.querySelectorAll(".selection-input"));
  const customInput = form.querySelector(".suggestion-input[data-custom-label]");
  const exclusiveInputs = inputs.filter((input) => input.dataset.exclusive === "true");
  const normalInputs = inputs.filter((input) => input.dataset.exclusive !== "true");

  const uncheckExclusive = () => {
    exclusiveInputs.forEach((input) => {
      input.checked = false;
    });
  };

  normalInputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) uncheckExclusive();
    });
  });

  exclusiveInputs.forEach((exclusiveInput) => {
    exclusiveInput.addEventListener("change", () => {
      if (!exclusiveInput.checked) return;

      normalInputs.forEach((input) => {
        input.checked = false;
      });

      exclusiveInputs.forEach((input) => {
        if (input !== exclusiveInput) input.checked = false;
      });

      if (customInput) customInput.value = "";
    });
  });

  if (customInput) {
    customInput.addEventListener("input", () => {
      if (customInput.value.trim()) uncheckExclusive();
    });
  }

  // Restore selections when the user navigates back to this page.
  if (storageKey) {
    try {
      const savedSelections = JSON.parse(sessionStorage.getItem(`${storageKey}__selected`) || "[]");
      if (Array.isArray(savedSelections)) {
        inputs.forEach((input) => {
          input.checked = savedSelections.includes(input.value);
        });
      }
    } catch (error) {
      console.warn("Could not restore saved selections:", error);
    }

    if (customInput) {
      customInput.value = sessionStorage.getItem(`${storageKey}__custom`) || "";
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedValues = inputs.filter((input) => input.checked).map((input) => input.value);
    const customValue = customInput?.value.trim() || "";
    const customLabel = customInput?.dataset.customLabel?.trim() || "Mai gợi ý";

    const valuesToStore = [...selectedValues];
    if (customValue) valuesToStore.push(`${customLabel}: ${customValue}`);

    if (form.dataset.required === "true" && valuesToStore.length === 0) {
      alert(form.dataset.requiredMessage || "Vui lòng chọn ít nhất một mục.");
      return;
    }

    if (!storageKey) {
      console.error("Missing data-storage-key on selection form.");
      return;
    }

    sessionStorage.setItem(storageKey, valuesToStore.join(", "));
    sessionStorage.setItem(`${storageKey}__selected`, JSON.stringify(selectedValues));
    sessionStorage.setItem(`${storageKey}__custom`, customValue);

    const appMode = window.APP_CONFIG?.mode ?? "production";
    const nextPage =
      appMode === "dev" && form.dataset.devNextPage
        ? form.dataset.devNextPage
        : form.dataset.nextPage;

    if (!nextPage) {
      console.error("Missing next page for selection form.");
      return;
    }

    window.location.href = nextPage;
  });
})();
