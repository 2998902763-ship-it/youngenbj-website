document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  const form = document.querySelector("#contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const recipient = "ADD_OFFICIAL_EMAIL";
      const subject = encodeURIComponent("Youngen website inquiry: " + data.get("type"));
      const body = encodeURIComponent(
        "Name: " + data.get("name") + "\n" +
        "Institution: " + data.get("organization") + "\n" +
        "Email: " + data.get("email") + "\n" +
        "Inquiry type: " + data.get("type") + "\n\n" +
        "Message:\n" + data.get("message")
      );
      const status = form.querySelector(".form-status");
      if (recipient === "ADD_OFFICIAL_EMAIL") {
        status.textContent = "Please replace ADD_OFFICIAL_EMAIL in contact.html and main.js with the company's verified email address before using this form.";
        return;
      }
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
});