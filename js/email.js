(() => {
  "use strict";

  const form = document.getElementById("emailForm");
  const emailInput = document.getElementById("emailReceiver");
  const submitButton = form?.querySelector(".button");
  const emailConfig = window.APP_CONFIG?.emailjs ?? {};

  if (!form || !emailInput || !submitButton) return;

  if (emailConfig.publicKey && window.emailjs) {
    window.emailjs.init({ publicKey: emailConfig.publicKey });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!emailInput.reportValidity()) return;

    const { publicKey, serviceId, templateId } = emailConfig;
    if (!window.emailjs || !publicKey || !serviceId || !templateId) {
      alert("EmailJS chưa được cấu hình. Chuyển APP_MODE=dev để test bỏ qua bước email nhé.");
      return;
    }

    const templateParams = {
      to_email: emailInput.value.trim(),
      date: sessionStorage.getItem("date") || "Chưa chọn",
      food: sessionStorage.getItem("food") || "Gì cũng được",
      dessert: sessionStorage.getItem("dessert") || "Nhịn",
      activities: sessionStorage.getItem("activities") || "Đi dạo",
    };

    const originalLabel = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = "Đang gửi...";

    try {
      await window.emailjs.send(serviceId, templateId, templateParams);
      window.location.href = "lastpage.html";
    } catch (error) {
      console.error("EmailJS send failed:", error);
      alert("Có lỗi rồi :( Mai nhắn tin cho K nha.");
      submitButton.disabled = false;
      submitButton.textContent = "Thử lại";
      return;
    }

    submitButton.textContent = originalLabel;
  });
})();
