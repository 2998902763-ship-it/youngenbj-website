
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
  
  // 5. University brochure modal
  const brochureModal = document.querySelector("#brochureModal");
  const brochureTitle = document.querySelector("#brochureModalTitle");
  const brochureGallery = document.querySelector("#brochureModalGallery");
  const brochureOpenButtons = document.querySelectorAll("[data-open-brochure]");
  const brochureCloseButtons = document.querySelectorAll("[data-close-brochure]");

  if (brochureModal && brochureTitle && brochureGallery) {

    const brochureData = {
      bisu: {
        title: "Beijing International Studies University",
        images: [
          "assets/images/universities/bisu-01.jpg",
          "assets/images/universities/bisu-02.jpg",
          "assets/images/universities/bisu-03.jpg",
          "assets/images/universities/bisu-04.jpg",
          "assets/images/universities/bisu-05.jpg",
          "assets/images/universities/bisu-06.jpg",
          "assets/images/universities/bisu-07.jpg",
          "assets/images/universities/bisu-08.jpg",
          "assets/images/universities/bisu-09.jpg"
        ]
      },

      ustb: {
        title: "University of Science and Technology Beijing",
        images: [
          "assets/images/universities/ustb-01.jpg",
          "assets/images/universities/ustb-02.jpg",
          "assets/images/universities/ustb-03.jpg"
        ]
      }
    };

    let lastFocusedElement = null;

    function openBrochure(university) {
      const data = brochureData[university];

      if (!data) return;

      lastFocusedElement = document.activeElement;

      brochureTitle.textContent = data.title;
      brochureGallery.innerHTML = "";

      data.images.forEach((src, index) => {
        const image = document.createElement("img");

        image.src = src;
        image.alt = `${data.title} program brochure page ${index + 1}`;
        image.loading = index < 2 ? "eager" : "lazy";

        brochureGallery.appendChild(image);
      });

      brochureGallery.scrollTop = 0;

      brochureModal.hidden = false;
      brochureModal.setAttribute("aria-hidden", "false");

      document.body.classList.add("brochure-modal-open");

      const closeButton = brochureModal.querySelector(".brochure-modal-close");

      if (closeButton) {
        closeButton.focus();
      }
    }

    function closeBrochure() {
      if (brochureModal.hidden) return;

      brochureModal.hidden = true;
      brochureModal.setAttribute("aria-hidden", "true");

      document.body.classList.remove("brochure-modal-open");

      brochureGallery.innerHTML = "";

      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    }

    brochureOpenButtons.forEach((button) => {
      button.addEventListener("click", () => {
        openBrochure(button.dataset.openBrochure);
      });
    });

    brochureCloseButtons.forEach((button) => {
      button.addEventListener("click", closeBrochure);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !brochureModal.hidden) {
        closeBrochure();
      }
    });
  }
});
