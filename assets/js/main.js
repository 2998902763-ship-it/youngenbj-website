
document.addEventListener("DOMContentLoaded", () => {

  // 1. Footer year
  const year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // 2. Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  // 3. Youngen contact form - Formspree
  const form = document.querySelector("#contactForm");

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const status = form.querySelector(".form-status");
      const button = form.querySelector('button[type="submit"]');

      if (!form.reportValidity()) return;

      const originalText = button.textContent;

      // Sending state
      button.disabled = true;
      button.textContent = "Sending...";
      status.className = "form-status";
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

          // Success state
          status.className = "form-status success";
          status.textContent =
            "Thank you! Your inquiry has been submitted successfully. We will get back to you soon.";

          form.reset();

        } else {

          // Error state
          const errorMessage = result.errors
            ? result.errors.map(error => error.message).join(", ")
            : "Please try again later.";

          status.className = "form-status error";
          status.textContent =
            "Submission failed: " + errorMessage;
        }

      } catch (error) {

        // Network error
        status.className = "form-status error";
        status.textContent =
          "Unable to submit your inquiry. Please check your internet connection and try again.";

      } finally {

        button.disabled = false;
        button.textContent = originalText;

      }
    });
  }
  // 4. Outbound program image carousels
  const carousels = document.querySelectorAll(".program-carousel");

  carousels.forEach((carousel) => {
    const images = carousel.querySelectorAll("img");
    const prevButton = carousel.querySelector(".carousel-prev");
    const nextButton = carousel.querySelector(".carousel-next");
    const dotsContainer = carousel.querySelector(".carousel-dots");

    if (!images.length) return;

    let currentIndex = 0;

    // Create navigation dots
    if (dotsContainer) {
      dotsContainer.innerHTML = "";

      images.forEach((image, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Go to image ${index + 1}`);

        dot.addEventListener("click", () => {
          showImage(index);
        });

        dotsContainer.appendChild(dot);
      });
    }

    const dots = dotsContainer
      ? dotsContainer.querySelectorAll("button")
      : [];

    function showImage(index) {
      currentIndex = (index + images.length) % images.length;

      images.forEach((image, i) => {
        image.classList.toggle("active", i === currentIndex);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
      });
    }

    if (prevButton) {
      prevButton.addEventListener("click", () => {
        showImage(currentIndex - 1);
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", () => {
        showImage(currentIndex + 1);
      });
    }

    showImage(0);
  });
});
