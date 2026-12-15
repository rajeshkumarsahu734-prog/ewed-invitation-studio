// Change this one number before launch. Use country code + number, digits only.
const WHATSAPP_NUMBER = "919487442291";

const demoWeddingDate = new Date("2027-02-18T17:30:00+05:30");
const countdownCaption = document.querySelector("#countdown-caption");

function updateCountdown() {
  const remaining = demoWeddingDate.getTime() - Date.now();
  if (remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((part) => {
      document.querySelector(`#${part}`).textContent = "00";
    });
    countdownCaption.textContent = "TODAY IS THEIR BIG DAY!";
    return;
  }

  const units = {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1_000) % 60)
  };
  Object.entries(units).forEach(([part, value]) => {
    document.querySelector(`#${part}`).textContent = String(value).padStart(2, "0");
  });
}

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
document.querySelector("#year").textContent = String(new Date().getFullYear());

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isOpen);
});
navLinks.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 680px)").matches) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});

document.querySelectorAll("[data-buy]").forEach((button) => {
  button.addEventListener("click", () => {
    const packageName = button.dataset.buy;
    const price = button.dataset.price;
    openWhatsApp(`Hello E-Wed Invitation Studio! I'm interested in the ${packageName} wedding invitation package (${price}). Please share the next steps and payment details.`);
  });
});

document.querySelector("[data-share-demo]").addEventListener("click", () => {
  openWhatsApp("Hello! Here's a sample digital wedding invitation from E-Wed Invitation Studio: Aarav & Meera, 18 February 2027 at The Gulmohar Palace, Jaipur. (Demo content)");
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const message = String(data.get("message")).trim();
  const lines = [
    "Hello E-Wed Invitation Studio! I'd love to know more about a wedding invitation.",
    `Name: ${name}`,
    email ? `Email: ${email}` : "",
    `Celebration details: ${message}`
  ].filter(Boolean);
  openWhatsApp(lines.join("\n"));
});

const floatingWhatsApp = document.querySelector(".floating-whatsapp");
floatingWhatsApp.addEventListener("click", (event) => {
  event.preventDefault();
  openWhatsApp("Hello E-Wed Invitation Studio! I'd love to know more about your wedding invitations.");
});
