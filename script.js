(() => {
  const config = window.MY_QR_CONFIG || {};
  const params = new URLSearchParams(window.location.search);

  const recipientName = params.get("name") || config.recipientName || "Получатель";
  const rawPhone = params.get("phone") || config.recipientPhone || "";

  const nameElement = document.querySelector("#recipient-name");
  const phoneElement = document.querySelector("#recipient-phone");

  if (nameElement) {
    nameElement.textContent = recipientName.trim();
  }

  if (phoneElement) {
    phoneElement.textContent = formatPhone(rawPhone);
  }

  function formatPhone(value) {
    const trimmed = value.trim();
    if (!trimmed) return "Номер не указан";

    const digits = trimmed.replace(/\D/g, "");
    if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
      const country = "7";
      const code = digits.slice(1, 4);
      const first = digits.slice(4, 7);
      const second = digits.slice(7, 9);
      const third = digits.slice(9, 11);
      return `+${country} ${code} ${first} ${second} ${third}`;
    }

    return trimmed;
  }
})();
