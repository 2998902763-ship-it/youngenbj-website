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

  // Contact form email submission
  const form = document.querySelector("#contactForm");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(form);

      // Official Youngen email address
      const recipient = "youngen.inc@youngenbj.com";

      const subject = encodeURIComponent(
        "Youngen Website Inquiry: " + data.get("type")
      );

      const body = encodeURIComponent(
        "Name: " + data.get("name") + "\n" +
        "Institution / Organization: " + data.get("organization") + "\n" +
        "Work Email: " + data.get("email") + "\n" +
        "Inquiry Type: " + data.get("type") + "\n\n" +
        "Message:\n" + data.get("message")
      );

      const mailtoLink =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

      window.location.href = mailtoLink;
    });
  }
});
