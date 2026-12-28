(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("#contact-form");
  const status = document.querySelector(".form-status");
  const submitButton = form?.querySelector('button[type="submit"]');

  if (form && status && submitButton) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      status.textContent = "Sending your message...";
      status.className = "form-status";
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";

      try {
        const response = await fetch("https://formsubmit.co/ajax/danisserna99@gmail.com", {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (!response.ok) throw new Error("The message could not be sent. Please try again.");

        const result = await response.json();
        if (result.success === "false") throw new Error("The message could not be sent. Please try again.");

        form.reset();
        status.textContent = "Thanks! Your message has been sent.";
        status.classList.add("success");
      } catch (error) {
        status.textContent = error.message || "Something went wrong. Please email me directly.";
        status.classList.add("error");
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
      }
    });
  }
})();
