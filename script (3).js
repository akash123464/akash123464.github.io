// ===== Edit this =====
const WHATSAPP_NUMBER = "919522586183"; // country code + number, no + or spaces
// =====================

document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll(".yr").forEach(n => { n.textContent = new Date().getFullYear(); });
