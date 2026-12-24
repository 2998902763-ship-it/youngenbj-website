document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  // Youngen contact form - Formspree
  const form = document.querySelector("#contactForm");

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const status = form.querySelector(".form-status");
      const button = form.querySelector('button[type="submit"]');

      if (!form.reportValidity()) return;

      const originalText = button.textContent;

      button.disabled = true;
      button.textContent = "Sending...";
      status.textContent = "Sending your inquiry. Please wait.";

      try {
        const response = await fetch(
          "https://formspree.io/f/mkjbpabn",
          {
            method: "POST",
            body: new FormData(form),
            headers: {
              "Accept": "application/json"
            }
          }
        );

        const result = await response.json();

        if (response.ok && result.ok !== false) {
          status.textContent =
            "Thank you! Your inquiry has been submitted successfully. We will get back to you soon.";

          form.reset();
        } else {
          const errorMessage = result.errors
            ? result.errors.map(error => error.message).join(", ")
            : "Please try again later.";

          status.textContent =
            "Submission failed: " + errorMessage;
        }

      } catch (error) {
        status.textContent =
          "Unable to submit your inquiry. Please check your internet connection and try again.";
      } finally {
        button.disabled = false;
        button.textContent = originalText;
      }
    });
  }
});
