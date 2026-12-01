(() => {
  const revealPage = () => {
    requestAnimationFrame(() => {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
    });
  };

  const catImage = document.querySelector(".cat-frame__image");

  if (!catImage || catImage.complete) {
    revealPage();
  } else {
    let revealed = false;
    const finish = () => {
      if (revealed) return;
      revealed = true;
      revealPage();
    };

    catImage.addEventListener("load", finish, { once: true });
    catImage.addEventListener("error", finish, { once: true });
    window.setTimeout(finish, 900);
  }

  // Contact Dakshit wire & hypertext interaction
  const contactSection = document.querySelector(".contact-section");
  const hypertextBtn = document.querySelector(".contact-hypertext");
  const wireHit = document.querySelector(".wire-hit");
  const linksPanel = document.getElementById("contact-links-panel");

  if (!contactSection || !linksPanel) return;

  let isOpen = false;

  const setContactOpen = (nextState) => {
    isOpen = nextState;
    contactSection.classList.toggle("is-open", isOpen);

    if (hypertextBtn) {
      hypertextBtn.setAttribute("aria-expanded", String(isOpen));
    }
    if (wireHit) {
      wireHit.setAttribute("aria-expanded", String(isOpen));
    }

    if (isOpen) {
      linksPanel.hidden = false;
      requestAnimationFrame(() => {
        linksPanel.classList.add("is-visible");
        linksPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    } else {
      linksPanel.classList.remove("is-visible");
      window.setTimeout(() => {
        if (!isOpen) {
          linksPanel.hidden = true;
        }
      }, 300);
    }
  };

  const toggleContact = () => setContactOpen(!isOpen);

  if (hypertextBtn) {
    hypertextBtn.addEventListener("click", toggleContact);
  }

  if (wireHit) {
    wireHit.addEventListener("click", toggleContact);
    wireHit.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleContact();
      }
    });
  }
})();
