const BUSINESS_NUMBER_DISPLAY = "9677171005";
const BUSINESS_NUMBER_INTERNATIONAL = "919677171005";

const toast = document.querySelector(".contact-toast");
const toastAction = document.querySelector(".toast-action");
const toastNumber = document.querySelector(".toast-number");
let toastTimer;

function revealAndRedirect(action, source) {
  const isCall = action === "call";
  const label = isCall ? "Call" : "WhatsApp";
  const target = isCall
    ? `tel:${BUSINESS_NUMBER_DISPLAY}`
    : `https://wa.me/${BUSINESS_NUMBER_INTERNATIONAL}?text=${encodeURIComponent(`Hi Rose Cards, I would like to view wedding card designs. Source: ${source}`)}`;

  toastAction.textContent = label;
  toastNumber.textContent = BUSINESS_NUMBER_DISPLAY;
  toast.setAttribute("aria-hidden", "false");
  toast.classList.add("is-visible");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    window.location.href = target;
  }, 650);
}

document.querySelectorAll(".js-contact").forEach((element) => {
  element.addEventListener("click", () => {
    revealAndRedirect(element.dataset.action || "whatsapp", element.dataset.source || "Website");
  });
});
